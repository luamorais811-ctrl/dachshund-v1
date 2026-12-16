"""Local preview server, real-time Gemini portrait studio proxy, and public showcase gallery API."""
from __future__ import annotations

import argparse
import base64
import binascii
import hashlib
import hmac
import json
import os
import re
import secrets
import sqlite3
import threading
import time
import urllib.error
import urllib.request
from datetime import datetime
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from typing import Any
from zoneinfo import ZoneInfo

ROOT = Path(__file__).resolve().parent

def env_value(name: str, default: str = "") -> str:
    """Read an environment value, treating an empty value as the documented default."""
    return (os.getenv(name) or "").strip() or default


PUBLIC_DIR = ROOT / "public"
DATA_DIR = Path(env_value("STUDIO_DATA_DIR", str(ROOT / "data")))
GALLERY_DB = DATA_DIR / "public_gallery.db"
GALLERY_UPLOADS_DIR = DATA_DIR / "gallery_uploads"
MAX_IMAGE_BYTES = 5 * 1024 * 1024
MAX_REQUEST_BYTES = 8 * 1024 * 1024
MAX_GALLERY_ITEMS = 60
MAX_PET_NAME_CHARS = 36
MAX_CAPTION_CHARS = 160
MAX_LEAD_NAME_CHARS = 64
MAX_LEAD_CONTACT_CHARS = 40
MAX_LEAD_CITY_CHARS = 64
MAX_LEAD_MESSAGE_CHARS = 420
RATE_LIMIT = int(env_value("STUDIO_RATE_LIMIT", "12"))
GALLERY_POST_LIMIT = int(env_value("GALLERY_POST_LIMIT", "20"))
LEAD_POST_LIMIT = int(env_value("LEAD_POST_LIMIT", "25"))
RATE_WINDOW_SECONDS = 60 * 60
TIME_ZONE = ZoneInfo("America/Sao_Paulo")

STYLE_PROMPTS = {
    "urban": (
        "Original urban open-world action-game cover art: bold expressive caricature, crisp hand-inked contours, "
        "dynamic hero framing, dramatic golden-hour sunset sky, coastal city palm silhouettes and architectural depth, "
        "rich editorial colors and glossy highlights."
    ),
    "comic": (
        "Original contemporary graphic-novel pop-art illustration: lively caricature, sharp hand-inked outlines, "
        "subtle halftone shading, vibrant emerald, terracotta, and warm gold palette, joyful expressive energy."
    ),
    "storybook": (
        "Original cinematic painterly storybook illustration: affectionate caricature, luminous golden rim lighting, "
        "refined brushwork, deep forest-green and amber tones, warm editorial polish and sense of adventure."
    ),
    "neon": (
        "Original high-tech twilight boulevard caricature illustration: sleek dark obsidian and emerald atmosphere, "
        "warm amber, coral, and subtle cyan architectural rim lights, crisp stylized ink work, modern luxury cinema finish."
    ),
}

BASE_PROMPT = (
    "Transform the provided photo into a stunning, polished caricature illustration. "
    "Preserve every real person and dachshund shown in the photo — whether it is a person with their dachshund "
    "or the dachshund alone — keeping recognizable facial likeness, the dachshund's exact coat color, markings, "
    "ear shape, body proportions, and affectionate expression. Keep the exact same number of people and animals "
    "shown; do not invent or remove subjects. Keep anatomy believable and expressions joyful and dignified. "
    "Create an original, museum-grade cinematic composition with clear faces and strong visual contrast. "
    "Do not include text, words, logos, brand marks, recognizable characters, or exact artwork from any existing "
    "game or franchise. No weapons or violence. Output one portrait-oriented illustration with no artificial border "
    "or watermark."
)

HOLIDAY_PROMPT = (
    " Add a joyful, luminous Christmas atmosphere around the subjects: warm golden bokeh lights in the distant "
    "background, tasteful festive pine greenery, soft champagne sparkle, and delicate falling snow. Keep faces "
    "completely clear and unaltered."
)

MIME_TO_EXT = {
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/webp": "webp",
}
EXT_TO_MIME = {ext: mime for mime, ext in MIME_TO_EXT.items()}

try:
    from dotenv import load_dotenv
    load_dotenv(ROOT / ".env")
except ImportError:
    pass

_rate_lock = threading.Lock()
_rate_history: dict[str, list[float]] = {}
_gallery_rate_history: dict[str, list[float]] = {}
_lead_rate_history: dict[str, list[float]] = {}
_db_lock = threading.Lock()


class StudioInputError(ValueError):
    """A safe, user-correctable photo, caption, or option validation error."""


def seasonal_window(now: datetime | None = None) -> bool:
    """Return whether seasonal styling is allowed in America/Sao_Paulo."""
    current = now.astimezone(TIME_ZONE) if now else datetime.now(TIME_ZONE)
    return current.month == 12 and 3 <= current.day <= 26


def build_prompt(style: str, holiday_opt_in: bool, now: datetime | None = None) -> str:
    if style not in STYLE_PROMPTS:
        raise StudioInputError("invalid_style")
    prompt = f"{BASE_PROMPT} {STYLE_PROMPTS[style]}"
    if holiday_opt_in and seasonal_window(now):
        prompt += HOLIDAY_PROMPT
    return prompt


def sanitize_text(value: object, max_chars: int) -> str:
    if value is None:
        return ""
    if not isinstance(value, str):
        raise StudioInputError("invalid_text")
    cleaned = re.sub(r"[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]+", "", value)
    cleaned = re.sub(r"\s+", " ", cleaned).strip()
    return cleaned[:max_chars]


def decode_photo_data_url(value: object) -> tuple[str, bytes]:
    if not isinstance(value, str) or len(value) > MAX_REQUEST_BYTES:
        raise StudioInputError("invalid_photo")
    match = re.fullmatch(r"data:(image/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)", value)
    if not match:
        raise StudioInputError("invalid_photo")
    mime_type, encoded = match.groups()
    try:
        raw = base64.b64decode(encoded, validate=True)
    except (binascii.Error, ValueError) as exc:
        raise StudioInputError("invalid_photo") from exc
    if not raw or len(raw) > MAX_IMAGE_BYTES:
        raise StudioInputError("invalid_photo_size")
    return mime_type, raw


def _allow_bucket(
    bucket: dict[str, list[float]],
    client_id: str,
    limit: int,
    now: float | None = None,
) -> bool:
    current = time.time() if now is None else now
    cutoff = current - RATE_WINDOW_SECONDS
    with _rate_lock:
        recent = [stamp for stamp in bucket.get(client_id, []) if stamp > cutoff]
        if len(recent) >= limit:
            bucket[client_id] = recent
            return False
        recent.append(current)
        bucket[client_id] = recent
        return True


def allow_request(client_id: str, now: float | None = None) -> bool:
    return _allow_bucket(_rate_history, client_id, RATE_LIMIT, now)


def allow_gallery_post(client_id: str, now: float | None = None) -> bool:
    return _allow_bucket(_gallery_rate_history, client_id, GALLERY_POST_LIMIT, now)


def allow_lead_post(client_id: str, now: float | None = None) -> bool:
    return _allow_bucket(_lead_rate_history, client_id, LEAD_POST_LIMIT, now)


def _manus_image_configured() -> bool:
    return bool(env_value("MANUS_API_URL") and env_value("MANUS_API_KEY"))


def _gemini_direct_configured() -> bool:
    return bool(env_value("GEMINI_API_KEY"))


def image_generation_available() -> bool:
    return _manus_image_configured() or _gemini_direct_configured()


def _generate_via_manus_image_service(
    image_b64: str,
    mime_type: str,
    prompt: str,
) -> dict[str, str]:
    api_url = env_value("MANUS_API_URL").rstrip("/")
    api_key = env_value("MANUS_API_KEY")
    model_enum = env_value("GEMINI_MANUS_MODEL", "MODEL_GEMINI_NANO_BANANA_3")
    payload: dict[str, object] = {
        "prompt": prompt,
        "originalImages": [{"b64Json": image_b64, "mimeType": mime_type}],
    }
    if model_enum:
        payload["model"] = model_enum
    req = urllib.request.Request(
        f"{api_url}/images.v1.ImageService/GenerateImage",
        data=json.dumps(payload).encode("utf-8"),
        headers={
            "Authorization": f"Bearer {api_key}",
            "Content-Type": "application/json",
            "connect-protocol-version": "1",
        },
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=110) as response:
        data = json.loads(response.read().decode("utf-8"))
    if isinstance(data.get("error"), dict):
        raise RuntimeError("generation_failed")
    image = data.get("image") or {}
    encoded = image.get("b64Json")
    output_mime = image.get("mimeType") or "image/jpeg"
    if not encoded and image.get("url"):
        with urllib.request.urlopen(image["url"], timeout=45) as img_resp:
            raw = img_resp.read()
            encoded = base64.b64encode(raw).decode("ascii")
            output_mime = img_resp.headers.get_content_type() or output_mime
    if not encoded:
        raise RuntimeError("empty_image_response")
    if output_mime not in MIME_TO_EXT:
        output_mime = "image/jpeg"
    return {
        "dataUrl": f"data:{output_mime};base64,{encoded}",
        "mimeType": output_mime,
        "model": "gemini-nano-banana-3",
        "provider": "gemini-live",
    }


def _generate_via_google_gemini(
    image_bytes: bytes,
    mime_type: str,
    prompt: str,
) -> dict[str, str]:
    api_key = env_value("GEMINI_API_KEY")
    if not api_key:
        raise RuntimeError("gemini_not_configured")
    model = env_value("GEMINI_IMAGE_MODEL", "gemini-nano-banana-3")

    from google import genai
    from google.genai import types

    client = genai.Client(api_key=api_key)
    try:
        response = client.models.generate_content(
            model=model,
            contents=[
                types.Part.from_bytes(data=image_bytes, mime_type=mime_type),
                prompt,
            ],
            config=types.GenerateContentConfig(response_modalities=["IMAGE"]),
        )
        candidates = getattr(response, "candidates", None) or []
        parts = candidates[0].content.parts if candidates and candidates[0].content else []
        for part in parts:
            inline = getattr(part, "inline_data", None)
            if inline and getattr(inline, "data", None):
                raw = inline.data
                encoded = base64.b64encode(raw).decode("ascii") if isinstance(raw, bytes) else str(raw)
                output_mime = getattr(inline, "mime_type", None) or "image/jpeg"
                if output_mime not in MIME_TO_EXT:
                    output_mime = "image/jpeg"
                return {
                    "dataUrl": f"data:{output_mime};base64,{encoded}",
                    "mimeType": output_mime,
                    "model": model,
                    "provider": "gemini-direct",
                }
    except Exception:
        if not hasattr(client, "interactions"):
            raise
        image_b64 = base64.b64encode(image_bytes).decode("ascii")
        interaction_input: list[Any] = [
            {"type": "image", "data": image_b64, "mime_type": mime_type},
            {"type": "text", "text": prompt},
        ]
        interaction = client.interactions.create(
            model=model,
            input=interaction_input,
            response_modalities=["image"],
        )
        image = getattr(interaction, "output_image", None)
        if image is not None and getattr(image, "data", None):
            data = image.data
            encoded = base64.b64encode(data).decode("ascii") if isinstance(data, bytes) else str(data)
            output_mime = getattr(image, "mime_type", None) or "image/jpeg"
            if output_mime not in MIME_TO_EXT:
                output_mime = "image/jpeg"
            return {
                "dataUrl": f"data:{output_mime};base64,{encoded}",
                "mimeType": output_mime,
                "model": model,
                "provider": "gemini-direct",
            }
        raise
    raise RuntimeError("empty_image_response")


def generate_image(photo_data_url: object, style: str, holiday_opt_in: bool) -> dict[str, str]:
    if not image_generation_available():
        raise RuntimeError("gemini_not_configured")
    mime_type, image_bytes = decode_photo_data_url(photo_data_url)
    image_b64 = base64.b64encode(image_bytes).decode("ascii")
    prompt = build_prompt(style, holiday_opt_in)

    # Prefer managed runtime ImageService in Cloud Preview/Deploy; fall back to direct Gemini SDK locally.
    if _manus_image_configured():
        try:
            return _generate_via_manus_image_service(image_b64, mime_type, prompt)
        except Exception as exc:
            if not _gemini_direct_configured():
                raise
            print(f"Primary runtime image service unavailable ({type(exc).__name__}); falling back to direct Gemini.", flush=True)
    return _generate_via_google_gemini(image_bytes, mime_type, prompt)


def _ensure_gallery_storage(data_dir: Path | None = None) -> tuple[Path, Path]:
    base = data_dir or DATA_DIR
    db_path = base / "public_gallery.db"
    uploads_dir = base / "gallery_uploads"
    uploads_dir.mkdir(parents=True, exist_ok=True)
    with sqlite3.connect(db_path) as conn:
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS public_portraits (
                id TEXT PRIMARY KEY,
                pet_name TEXT NOT NULL,
                caption TEXT NOT NULL,
                style TEXT NOT NULL,
                season TEXT NOT NULL,
                mime_type TEXT NOT NULL,
                file_name TEXT NOT NULL,
                delete_token_hash TEXT NOT NULL,
                created_at INTEGER NOT NULL
            )
            """
        )
        conn.execute(
            """
            CREATE TABLE IF NOT EXISTS puppy_inquiries (
                id TEXT PRIMARY KEY,
                protocol TEXT NOT NULL,
                tutor_name TEXT NOT NULL,
                whatsapp TEXT NOT NULL,
                city TEXT NOT NULL,
                coat_type TEXT NOT NULL,
                color_pref TEXT NOT NULL,
                size_pref TEXT NOT NULL,
                sex_pref TEXT NOT NULL,
                message TEXT NOT NULL,
                locale TEXT NOT NULL,
                created_at INTEGER NOT NULL
            )
            """
        )
        conn.commit()
    return db_path, uploads_dir


def _hash_token(token: str) -> str:
    return hashlib.sha256(token.encode("utf-8")).hexdigest()


def _row_to_gallery_item(row: tuple[Any, ...]) -> dict[str, Any]:
    item_id, pet_name, caption, style, season, _mime, file_name, created_at = row
    return {
        "id": item_id,
        "petName": pet_name,
        "caption": caption,
        "style": style,
        "season": season,
        "imageUrl": f"/api/gallery/image/{file_name}",
        "createdAt": created_at,
        "isShowcase": False,
    }


def list_public_gallery(limit: int = MAX_GALLERY_ITEMS, data_dir: Path | None = None) -> list[dict[str, Any]]:
    with _db_lock:
        db_path, _ = _ensure_gallery_storage(data_dir)
        with sqlite3.connect(db_path) as conn:
            rows = conn.execute(
                """
                SELECT id, pet_name, caption, style, season, mime_type, file_name, created_at
                FROM public_portraits
                ORDER BY created_at DESC
                LIMIT ?
                """,
                (max(1, min(limit, MAX_GALLERY_ITEMS)),),
            ).fetchall()
    return [_row_to_gallery_item(row) for row in rows]


def save_public_portrait(
    image_data_url: object,
    pet_name: object,
    caption: object,
    style: object,
    holiday_opt_in: bool,
    public_consent: object,
    data_dir: Path | None = None,
    now: datetime | None = None,
) -> tuple[dict[str, Any], str]:
    if public_consent is not True:
        raise StudioInputError("public_consent_required")
    if style not in STYLE_PROMPTS:
        raise StudioInputError("invalid_style")
    mime_type, raw_bytes = decode_photo_data_url(image_data_url)
    clean_name = sanitize_text(pet_name, MAX_PET_NAME_CHARS)
    clean_caption = sanitize_text(caption, MAX_CAPTION_CHARS)
    season = "holiday" if (holiday_opt_in and seasonal_window(now)) else "classic"
    item_id = secrets.token_hex(12)
    ext = MIME_TO_EXT[mime_type]
    file_name = f"{item_id}.{ext}"
    delete_token = secrets.token_urlsafe(24)
    token_hash = _hash_token(delete_token)
    created_at = int(time.time() * 1000)

    with _db_lock:
        db_path, uploads_dir = _ensure_gallery_storage(data_dir)
        file_path = uploads_dir / file_name
        file_path.write_bytes(raw_bytes)
        with sqlite3.connect(db_path) as conn:
            conn.execute(
                """
                INSERT INTO public_portraits
                    (id, pet_name, caption, style, season, mime_type, file_name, delete_token_hash, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (item_id, clean_name, clean_caption, style, season, mime_type, file_name, token_hash, created_at),
            )
            overflow = conn.execute(
                """
                SELECT id, file_name FROM public_portraits
                ORDER BY created_at DESC
                LIMIT -1 OFFSET ?
                """,
                (MAX_GALLERY_ITEMS,),
            ).fetchall()
            for old_id, old_file in overflow:
                conn.execute("DELETE FROM public_portraits WHERE id = ?", (old_id,))
                try:
                    (uploads_dir / old_file).unlink(missing_ok=True)
                except OSError:
                    pass
            conn.commit()

    item = {
        "id": item_id,
        "petName": clean_name,
        "caption": clean_caption,
        "style": style,
        "season": season,
        "imageUrl": f"/api/gallery/image/{file_name}",
        "createdAt": created_at,
        "isShowcase": False,
    }
    return item, delete_token


def delete_public_portrait(item_id: str, delete_token: str, data_dir: Path | None = None) -> bool:
    if not re.fullmatch(r"[0-9a-f]{24}", item_id) or not delete_token:
        return False
    provided_hash = _hash_token(delete_token)
    with _db_lock:
        db_path, uploads_dir = _ensure_gallery_storage(data_dir)
        with sqlite3.connect(db_path) as conn:
            row = conn.execute(
                "SELECT file_name, delete_token_hash FROM public_portraits WHERE id = ?",
                (item_id,),
            ).fetchone()
            if not row:
                return False
            file_name, expected_hash = row
            if not hmac.compare_digest(provided_hash, expected_hash):
                raise PermissionError("forbidden")
            conn.execute("DELETE FROM public_portraits WHERE id = ?", (item_id,))
            conn.commit()
        try:
            (uploads_dir / file_name).unlink(missing_ok=True)
        except OSError:
            pass
    return True


def resolve_gallery_image(file_name: str, data_dir: Path | None = None) -> tuple[Path, str] | None:
    match = re.fullmatch(r"([0-9a-f]{24})\.(jpg|png|webp)", file_name)
    if not match:
        return None
    _, uploads_dir = _ensure_gallery_storage(data_dir)
    target = (uploads_dir / file_name).resolve()
    if uploads_dir.resolve() not in target.parents or not target.is_file():
        return None
    return target, EXT_TO_MIME[match.group(2)]


ALLOWED_COAT_TYPES = {"smooth", "long", "wire", "any"}
ALLOWED_SIZES = {"standard", "miniature", "kaninchen", "any"}
ALLOWED_SEXES = {"male", "female", "any"}


def save_puppy_inquiry(
    tutor_name: object,
    whatsapp: object,
    city: object,
    coat_type: object,
    color_pref: object,
    size_pref: object,
    sex_pref: object,
    message: object,
    locale: object = "pt",
    data_dir: Path | None = None,
) -> dict[str, Any]:
    clean_name = sanitize_text(tutor_name, MAX_LEAD_NAME_CHARS)
    clean_whatsapp = sanitize_text(whatsapp, MAX_LEAD_CONTACT_CHARS)
    clean_city = sanitize_text(city, MAX_LEAD_CITY_CHARS)
    clean_color = sanitize_text(color_pref, 80) or "any"
    clean_message = sanitize_text(message, MAX_LEAD_MESSAGE_CHARS)
    clean_coat = coat_type if isinstance(coat_type, str) and coat_type in ALLOWED_COAT_TYPES else "any"
    clean_size = size_pref if isinstance(size_pref, str) and size_pref in ALLOWED_SIZES else "any"
    clean_sex = sex_pref if isinstance(sex_pref, str) and sex_pref in ALLOWED_SEXES else "any"
    clean_locale = locale if isinstance(locale, str) and locale in {"pt", "en", "es"} else "pt"

    if len(clean_name) < 2:
        raise StudioInputError("invalid_tutor_name")
    digits = re.sub(r"\D+", "", clean_whatsapp)
    if len(digits) < 8:
        raise StudioInputError("invalid_whatsapp")

    inquiry_id = secrets.token_hex(12)
    year = datetime.now(TIME_ZONE).year
    protocol = f"FV-{year}-{secrets.randbelow(9000) + 1000}"
    created_at = int(time.time() * 1000)

    with _db_lock:
        db_path, _ = _ensure_gallery_storage(data_dir)
        with sqlite3.connect(db_path) as conn:
            conn.execute(
                """
                INSERT INTO puppy_inquiries
                    (id, protocol, tutor_name, whatsapp, city, coat_type, color_pref, size_pref, sex_pref, message, locale, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                """,
                (
                    inquiry_id,
                    protocol,
                    clean_name,
                    clean_whatsapp,
                    clean_city,
                    clean_coat,
                    clean_color,
                    clean_size,
                    clean_sex,
                    clean_message,
                    clean_locale,
                    created_at,
                ),
            )
            conn.commit()

    return {
        "id": inquiry_id,
        "protocol": protocol,
        "tutorName": clean_name,
        "coatType": clean_coat,
        "colorPref": clean_color,
        "sizePref": clean_size,
        "sexPref": clean_sex,
        "createdAt": created_at,
    }


def count_puppy_inquiries(data_dir: Path | None = None) -> int:
    with _db_lock:
        db_path, _ = _ensure_gallery_storage(data_dir)
        with sqlite3.connect(db_path) as conn:
            row = conn.execute("SELECT COUNT(*) FROM puppy_inquiries").fetchone()
            return int(row[0]) if row else 0


class DachshundHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(PUBLIC_DIR), **kwargs)

    def end_headers(self):
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Referrer-Policy", "strict-origin-when-cross-origin")
        super().end_headers()

    def _json(self, status: int, value: dict):
        payload = json.dumps(value, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(payload)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(payload)

    def _read_json_body(self) -> dict:
        try:
            length = int(self.headers.get("Content-Length", "0"))
        except ValueError as exc:
            raise StudioInputError("invalid_request") from exc
        if length < 2 or length > MAX_REQUEST_BYTES:
            raise StudioInputError("invalid_photo_size")
        raw = self.rfile.read(length)
        try:
            body = json.loads(raw)
        except (json.JSONDecodeError, UnicodeDecodeError) as exc:
            raise StudioInputError("invalid_request") from exc
        if not isinstance(body, dict):
            raise StudioInputError("invalid_request")
        return body

    def do_GET(self):
        route = self.path.split("?", 1)[0]
        if route == "/api/health":
            items = list_public_gallery()
            self._json(
                200,
                {
                    "ready": True,
                    "imageGenerationAvailable": image_generation_available(),
                    "engine": env_value("GEMINI_IMAGE_MODEL", "gemini-nano-banana-3"),
                    "publicGalleryEnabled": True,
                    "publicGalleryCount": len(items),
                    "conciergeEnabled": True,
                    "inquiryCount": count_puppy_inquiries(),
                },
            )
            return
        if route == "/api/gallery":
            items = list_public_gallery()
            self._json(200, {"items": items, "total": len(items)})
            return
        if route.startswith("/api/gallery/image/"):
            file_name = route.removeprefix("/api/gallery/image/")
            resolved = resolve_gallery_image(file_name)
            if not resolved:
                self._json(404, {"error": "not_found"})
                return
            path, mime_type = resolved
            data = path.read_bytes()
            self.send_response(200)
            self.send_header("Content-Type", mime_type)
            self.send_header("Content-Length", str(len(data)))
            self.send_header("Cache-Control", "public, max-age=86400")
            self.end_headers()
            self.wfile.write(data)
            return
        if route.startswith("/api/"):
            self._json(404, {"error": "not_found"})
            return
        if route == "/":
            self.path = "/index.html"
        super().do_GET()

    def do_POST(self):
        route = self.path.split("?", 1)[0]
        if route == "/api/generate":
            self._handle_generate()
            return
        if route == "/api/gallery":
            self._handle_gallery_publish()
            return
        if route == "/api/leads":
            self._handle_lead_submit()
            return
        self._json(404, {"error": "not_found"})

    def do_DELETE(self):
        route = self.path.split("?", 1)[0]
        if not route.startswith("/api/gallery/"):
            self._json(404, {"error": "not_found"})
            return
        item_id = route.removeprefix("/api/gallery/").strip()
        token = self.headers.get("X-Delete-Token", "").strip()
        try:
            removed = delete_public_portrait(item_id, token)
        except PermissionError:
            self._json(403, {"error": "forbidden"})
            return
        if not removed:
            self._json(404, {"error": "not_found"})
            return
        self._json(200, {"deleted": True, "id": item_id})

    def _handle_generate(self):
        if not allow_request(self.client_address[0]):
            self._json(429, {"error": "rate_limited"})
            return
        try:
            body = self._read_json_body()
            photo_data_url = body.get("photoDataUrl")
            decode_photo_data_url(photo_data_url)
            style = body.get("style", "urban")
            holiday_opt_in = bool(body.get("holidayOptIn", False))
            build_prompt(style, holiday_opt_in)
        except StudioInputError as exc:
            code = str(exc)
            status = 413 if code == "invalid_photo_size" else 400
            self._json(status, {"error": code})
            return
        except Exception:
            self._json(400, {"error": "invalid_request"})
            return
        try:
            result = generate_image(photo_data_url, style, holiday_opt_in)
            self._json(200, result)
        except RuntimeError as exc:
            code = str(exc)
            status = 503 if code == "gemini_not_configured" else 502
            self._json(status, {"error": code if code == "gemini_not_configured" else "generation_failed"})
        except Exception as exc:
            print(f"Gemini generation failed ({type(exc).__name__}).", flush=True)
            self._json(502, {"error": "generation_failed"})

    def _handle_gallery_publish(self):
        if not allow_gallery_post(self.client_address[0]):
            self._json(429, {"error": "rate_limited"})
            return
        try:
            body = self._read_json_body()
            item, delete_token = save_public_portrait(
                image_data_url=body.get("imageDataUrl"),
                pet_name=body.get("petName", ""),
                caption=body.get("caption", ""),
                style=body.get("style", "urban"),
                holiday_opt_in=bool(body.get("holidayOptIn", False)),
                public_consent=body.get("publicConsent"),
            )
            self._json(201, {"item": item, "deleteToken": delete_token})
        except StudioInputError as exc:
            code = str(exc)
            status = 413 if code == "invalid_photo_size" else 400
            self._json(status, {"error": code})
        except Exception as exc:
            print(f"Gallery publish failed ({type(exc).__name__}).", flush=True)
            self._json(500, {"error": "publish_failed"})

    def _handle_lead_submit(self):
        if not allow_lead_post(self.client_address[0]):
            self._json(429, {"error": "rate_limited"})
            return
        try:
            body = self._read_json_body()
            record = save_puppy_inquiry(
                tutor_name=body.get("tutorName", ""),
                whatsapp=body.get("whatsapp", ""),
                city=body.get("city", ""),
                coat_type=body.get("coatType", "any"),
                color_pref=body.get("colorPref", "any"),
                size_pref=body.get("sizePref", "any"),
                sex_pref=body.get("sexPref", "any"),
                message=body.get("message", ""),
                locale=body.get("locale", "pt"),
            )
            self._json(201, {"inquiry": record})
        except StudioInputError as exc:
            self._json(400, {"error": str(exc)})
        except Exception as exc:
            print(f"Lead submission failed ({type(exc).__name__}).", flush=True)
            self._json(500, {"error": "lead_failed"})

    def log_message(self, format: str, *args):
        # Request logs contain paths and status only; never log bodies, prompts, or tokens.
        super().log_message(format, *args)


def main():
    parser = argparse.ArgumentParser(description="Dachshund site, Gemini portrait server, and public showcase gallery")
    parser.add_argument("--host", default=env_value("HOST", "0.0.0.0"))
    parser.add_argument("--port", type=int, default=int(env_value("PORT", "3000")))
    args = parser.parse_args()
    _ensure_gallery_storage()
    server = ThreadingHTTPServer((args.host, args.port), DachshundHandler)
    print(f"Dachshund preview running at http://{args.host}:{args.port}", flush=True)
    server.serve_forever()


if __name__ == "__main__":
    main()
