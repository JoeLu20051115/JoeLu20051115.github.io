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
const headingPerches = Array.from(document.querySelectorAll('main h2, .paper-text h3'));
let landingHeading = headingPerches[0];
let previousLandingX;
let previousDirection = 0;
let previousScroll = window.scrollY;
let queued = false;
let stopHop;
let landingRequested = false;
collie.querySelector('img').addEventListener('animationiteration', event => {
  if (event.animationName === 'collie-hop' && landingRequested) {
    collie.classList.remove('is-hopping');
    landingRequested = false;
  }
});
function updateCollie() {
  const scroll = window.scrollY;
  const headroom = 61 + collie.offsetHeight;
  const visibleHeading = headingPerches.find(heading => {
    const top = heading.getBoundingClientRect().top;
    return top >= headroom && top < window.innerHeight - 12;
  });
  const changedPerch = visibleHeading && visibleHeading !== landingHeading;
  if (visibleHeading) landingHeading = visibleHeading;
  const textRange = document.createRange();
  textRange.selectNodeContents(landingHeading);
  const title = textRange.getClientRects()[0] || landingHeading.getBoundingClientRect();
  const x = Math.max(12, Math.min(window.innerWidth - collie.offsetWidth - 12,
    title.left + Math.max(0, title.width * .65 - collie.offsetWidth / 2)));
  const y = title.top + scroll - collie.offsetHeight + 7;
  const direction = Math.sign(scroll - previousScroll);
  if (changedPerch && previousLandingX !== undefined && Math.abs(x - previousLandingX) > 2) {
    collie.classList.toggle('faces-right', x > previousLandingX);
  } else if (direction && direction !== previousDirection) {
    collie.classList.toggle('faces-right', direction > 0);
  }
  if (direction) previousDirection = direction;
  previousLandingX = x;
  collie.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px)`;
  if (Math.abs(scroll - previousScroll) > 1 && !reducedMotion.matches) {
    collie.classList.toggle('is-up', scroll < previousScroll);
    collie.classList.add('is-hopping');
    landingRequested = false;
    clearTimeout(stopHop);
    stopHop = setTimeout(() => { landingRequested = true; }, 250);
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
