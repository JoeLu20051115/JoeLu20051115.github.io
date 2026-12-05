const menuButton = document.querySelector('.nav-toggle');
const menu = document.querySelector('.more-navigation');
function closeMenu() {
  menu.classList.remove('is-open');
  menuButton.setAttribute('aria-expanded', 'false');
}
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open));
  menu.classList.toggle('is-open', open);
});
menu.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menuButton.focus();
  }
});
document.addEventListener('click', event => {
  if (!event.target.closest('.navigation')) closeMenu();
});
const collie = document.querySelector('.scroll-collie');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const navLinks = document.querySelectorAll('.navigation a[href^="#"]');
const sections = Array.from(document.querySelectorAll('main > section'));
let previousScroll = window.scrollY;
let queued = false;
let stopHop;
function updateCollie() {
  const scroll = window.scrollY;
  const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const progress = Math.max(0, Math.min(1, scroll / maxScroll));
  const travel = Math.max(0, window.innerHeight - collie.offsetTop - collie.offsetHeight - 24);
  collie.style.transform = `translateY(${Math.round(progress * travel)}px)`;
  if (Math.abs(scroll - previousScroll) > 1 && !reducedMotion.matches) {
    collie.classList.toggle('is-up', scroll < previousScroll);
    collie.classList.add('is-hopping');
    clearTimeout(stopHop);
    stopHop = setTimeout(() => collie.classList.remove('is-hopping'), 500);
  }
  previousScroll = scroll;
  const active = sections.filter(section => section.getBoundingClientRect().top <= 150).pop() || sections[0];
  navLinks.forEach(link => {
    if (link.getAttribute('href') === `#${active.id}`) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
  queued = false;
}
function scheduleCollie() {
  if (!queued) {
    queued = true;
    requestAnimationFrame(updateCollie);
  }
}
window.addEventListener('scroll', scheduleCollie, { passive: true });
window.addEventListener('resize', scheduleCollie);
window.addEventListener('load', updateCollie);
updateCollie();
