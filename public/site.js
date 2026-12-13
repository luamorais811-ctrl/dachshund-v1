const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
menuButton?.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  nav.classList.toggle('open', open);
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
  menuButton?.setAttribute('aria-label', 'Abrir menu');
}));

const cards = [...document.querySelectorAll('.article-card')];
const filters = [...document.querySelectorAll('.filter-button')];
const search = document.querySelector('#article-search');
let activeFilter = 'todos';
function updateArticles() {
  const query = (search?.value || '').trim().toLocaleLowerCase('pt-BR');
  let visible = 0;
  cards.forEach(card => {
    const categoryMatches = activeFilter === 'todos' || card.dataset.category === activeFilter;
    const textMatches = !query || `${card.dataset.title} ${card.textContent}`.toLocaleLowerCase('pt-BR').includes(query);
    const show = categoryMatches && textMatches;
    card.hidden = !show;
    if (show) visible++;
  });
  document.querySelector('.no-results').hidden = visible !== 0;
}
filters.forEach(button => button.addEventListener('click', () => {
  filters.forEach(filter => filter.classList.remove('active'));
  button.classList.add('active');
  activeFilter = button.dataset.filter;
  updateArticles();
}));
search?.addEventListener('input', updateArticles);

document.querySelector('#newsletter-form')?.addEventListener('submit', event => {
  event.preventDefault();
  const email = document.querySelector('#email');
  const message = document.querySelector('#form-message');
  if (!email.reportValidity()) return;
  message.textContent = 'Obrigada! Sua inscrição foi registrada nesta demonstração.';
  message.setAttribute('role', 'status');
  email.value = '';
});

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
  }), { threshold: 0.12 });
  document.querySelectorAll('.intro, .variety-feature, .story-inner, .care, .health-cards, .puppy, .article-card').forEach(el => {
    el.classList.add('reveal'); observer.observe(el);
  });
}
