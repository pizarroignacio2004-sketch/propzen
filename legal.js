// Páginas legales (privacidad, cookies, términos): menú móvil, sombra del encabezado y año del pie,
// con el mismo comportamiento que script.js. Aquí no se carga script.js: sus módulos son de la portada
// (la intro ocultaría el contenido y el resto busca secciones que en estas páginas no existen).
document.addEventListener('DOMContentLoaded', () => {
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const nav = document.querySelector('.nav');
  const onScroll = () => nav.classList.toggle('is-scrolled', window.scrollY > 8);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Menú móvil
  const toggle = document.querySelector('.nav__toggle');
  const menu = document.getElementById('menu');
  const setMenu = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('is-open', open);
  };
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  menu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  // Lista de servicios del encabezado: se abre con la flecha (o al pasar el mouse, por CSS) y se cierra al elegir, al hacer clic fuera o con Escape
  const group = document.querySelector('.nav__group');
  const more = group.querySelector('.nav__more');
  const setSub = (open) => { group.classList.toggle('is-open', open); more.setAttribute('aria-expanded', String(open)); };
  more.addEventListener('click', () => setSub(!group.classList.contains('is-open')));
  group.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
    setSub(false);
    group.classList.add('is-done');   // evita que quede abierta con el mouse encima
  }));
  group.addEventListener('mouseleave', () => group.classList.remove('is-done'));
  document.addEventListener('click', (e) => { if (!group.contains(e.target)) setSub(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !group.classList.contains('is-open')) return;
    setSub(false);
    more.focus();
  });
});
