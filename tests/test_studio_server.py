import base64
import tempfile
import unittest
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

import server


class StudioServerTests(unittest.TestCase):
    def setUp(self):
        server._rate_history.clear()
        server._gallery_rate_history.clear()
        server._lead_rate_history.clear()

    def test_accepts_valid_jpeg_data_url(self):
        sample = b"small image bytes"
        url = "data:image/jpeg;base64," + base64.b64encode(sample).decode("ascii")
        mime, raw = server.decode_photo_data_url(url)
        self.assertEqual(mime, "image/jpeg")
        self.assertEqual(raw, sample)

    def test_rejects_unsupported_type_and_malformed_data(self):
        with self.assertRaises(server.StudioInputError):
            server.decode_photo_data_url("data:image/gif;base64,YQ==")
        with self.assertRaises(server.StudioInputError):
            server.decode_photo_data_url("data:image/jpeg;base64,%%%")

    def test_rejects_upload_larger_than_limit(self):
        payload = base64.b64encode(b"x" * (server.MAX_IMAGE_BYTES + 1)).decode("ascii")
        with self.assertRaisesRegex(server.StudioInputError, "invalid_photo_size"):
            server.decode_photo_data_url("data:image/png;base64," + payload)

    def test_christmas_window_uses_sao_paulo_calendar_boundaries(self):
        zone = ZoneInfo("America/Sao_Paulo")
        self.assertFalse(server.seasonal_window(datetime(2026, 12, 2, 23, 59, tzinfo=zone)))
        self.assertTrue(server.seasonal_window(datetime(2026, 12, 3, 0, 0, tzinfo=zone)))
        self.assertTrue(server.seasonal_window(datetime(2026, 12, 26, 23, 59, tzinfo=zone)))
        self.assertFalse(server.seasonal_window(datetime(2026, 12, 27, 0, 0, tzinfo=zone)))

    def test_holiday_prompt_requires_opt_in_and_date_window(self):
        zone = ZoneInfo("America/Sao_Paulo")
        december = datetime(2026, 12, 15, 12, 0, tzinfo=zone)
        june = datetime(2026, 6, 15, 12, 0, tzinfo=zone)
        self.assertIn("Christmas", server.build_prompt("urban", True, december))
        self.assertNotIn("Christmas", server.build_prompt("urban", False, december))
        self.assertNotIn("Christmas", server.build_prompt("urban", True, june))

    def test_prompt_supports_pet_with_owner_or_pet_alone_without_franchise_assets(self):
        prompt = server.build_prompt("urban", False)
        self.assertIn("Original urban open-world action-game cover art", prompt)
        self.assertIn("or exact artwork from any existing game or franchise", prompt)
        self.assertIn("or the dachshund alone", prompt)
        self.assertIn("neon", server.STYLE_PROMPTS)

    def test_rate_limit_blocks_after_configured_limit(self):
        start = 10_000.0
        results = [server.allow_request("test-client", start + index) for index in range(server.RATE_LIMIT + 1)]
        self.assertEqual(results[:-1], [True] * server.RATE_LIMIT)
        self.assertFalse(results[-1])
        self.assertTrue(server.allow_request("test-client", start + server.RATE_WINDOW_SECONDS + 2))

    def test_public_gallery_requires_consent_saves_sanitized_caption_and_deletes_with_token(self):
        sample = b"\xff\xd8\xff\xe0demo-jpeg-bytes"
        data_url = "data:image/jpeg;base64," + base64.b64encode(sample).decode("ascii")
        with tempfile.TemporaryDirectory() as tmp:
            data_dir = Path(tmp)
            with self.assertRaisesRegex(server.StudioInputError, "public_consent_required"):
                server.save_public_portrait(data_url, "Amora", "Passeio no parque", "urban", False, False, data_dir=data_dir)

            item, token = server.save_public_portrait(
                data_url,
                "  Amora \x00  ",
                "  Passeio no pôr do sol\ncom meu salsicha!  ",
                "urban",
                False,
                True,
                data_dir=data_dir,
            )
            self.assertEqual(item["petName"], "Amora")
            self.assertEqual(item["caption"], "Passeio no pôr do sol com meu salsicha!")
            self.assertTrue(item["imageUrl"].startswith("/api/gallery/image/"))

            listed = server.list_public_gallery(data_dir=data_dir)
            self.assertEqual(len(listed), 1)
            self.assertEqual(listed[0]["id"], item["id"])

            file_name = item["imageUrl"].removeprefix("/api/gallery/image/")
            resolved = server.resolve_gallery_image(file_name, data_dir=data_dir)
            self.assertIsNotNone(resolved)
            assert resolved is not None
            self.assertEqual(resolved[0].read_bytes(), sample)
            self.assertIsNone(server.resolve_gallery_image("../secret.jpg", data_dir=data_dir))

            with self.assertRaises(PermissionError):
                server.delete_public_portrait(item["id"], "wrong-token", data_dir=data_dir)

            self.assertTrue(server.delete_public_portrait(item["id"], token, data_dir=data_dir))
            self.assertEqual(server.list_public_gallery(data_dir=data_dir), [])

    def test_puppy_inquiry_validates_fields_and_generates_protocol(self):
        with tempfile.TemporaryDirectory() as tmp:
            data_dir = Path(tmp)
            with self.assertRaisesRegex(server.StudioInputError, "invalid_tutor_name"):
                server.save_puppy_inquiry("A", "(11) 99999-8888", "São Paulo", "smooth", "Piebald", "miniature", "female", "", data_dir=data_dir)

            with self.assertRaisesRegex(server.StudioInputError, "invalid_whatsapp"):
                server.save_puppy_inquiry("Marina Silva", "1234", "Campinas", "smooth", "Piebald", "miniature", "female", "", data_dir=data_dir)

            record = server.save_puppy_inquiry(
                "  Marina Silva \x00 ",
                "(11) 98888-7766",
                "Campinas - SP",
                "smooth",
                "Branco Pelo Curto · Olhos Azuis",
                "miniature",
                "female",
                "Temos quintal telado e rampa no sofá.",
                locale="pt",
                data_dir=data_dir,
            )
            self.assertEqual(record["tutorName"], "Marina Silva")
            self.assertTrue(record["protocol"].startswith("FV-"))
            self.assertEqual(record["coatType"], "smooth")
            self.assertEqual(server.count_puppy_inquiries(data_dir=data_dir), 1)


if __name__ == "__main__":
    unittest.main()
