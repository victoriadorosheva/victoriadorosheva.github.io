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

// полосы браузера (под часами и под адресной строкой) в цвет блока, а в конце страницы в цвет травы
const tones = [['.hero, .case-top', '#13439b'], ['.about, .case-body', '#eaf2ff'], ['.exp', '#1c50ae'], ['.skills', '#f4f8ff'], ['.projects', '#ffe4ef'], ['.contacts', '#13439b'], ['.after', '#3b78d2']]
  .flatMap(([sel, color]) => [...document.querySelectorAll(sel)].map((el) => ({ el, color })));
const meta = document.querySelector('meta[name="theme-color"]');
const grass = '#2f4c17';
let queued = false;
const paint = () => {
  queued = false;
  let top = tones[0];
  for (const t of tones) if (t.el.getBoundingClientRect().top <= 2) top = t;
  const atEnd = scrollY > 0 && innerHeight + scrollY >= root.scrollHeight - 80;
  document.body.style.backgroundColor = atEnd ? grass : top.color;
  document.body.classList.toggle('at-end', atEnd);
  document.body.classList.toggle('on-sky', top.el.matches('.contacts'));
  if (meta) meta.content = top.color;
};
const queue = () => { if (!queued) { queued = true; requestAnimationFrame(paint); } };
addEventListener('scroll', queue, { passive: true });
addEventListener('resize', queue);
paint();
