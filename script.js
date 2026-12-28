const root = document.documentElement;
const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav');

if (burger) {
  const toggle = (open) => {
    document.body.classList.toggle('menu-open', open);
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Меню');
  };
  burger.addEventListener('click', () => toggle(!document.body.classList.contains('menu-open')));
  nav.addEventListener('click', (e) => e.target.closest('a') && toggle(false));
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && document.body.classList.contains('menu-open')) { toggle(false); burger.focus(); }
  });
  matchMedia('(min-width: 901px)').addEventListener('change', () => toggle(false));
}

// блоки мягко появляются при прокрутке
const items = document.querySelectorAll('.rise');
if ('IntersectionObserver' in window) {
  root.classList.add('js');
  const io = new IntersectionObserver((list) => {
    for (const e of list) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }, { rootMargin: '0px 0px -8% 0px' });
  items.forEach((el) => io.observe(el));
}
