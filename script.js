const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

const glow = document.querySelector('.cursor-glow');
window.addEventListener('pointermove', (event) => {
  glow.style.left = `${event.clientX}px`;
  glow.style.top = `${event.clientY}px`;
});

document.querySelectorAll('.magnetic').forEach((button) => {
  button.addEventListener('pointermove', (event) => {
    const bounds = button.getBoundingClientRect();
    const x = (event.clientX - bounds.left - bounds.width / 2) * 0.12;
    const y = (event.clientY - bounds.top - bounds.height / 2) * 0.12;
    button.style.transform = `translate(${x}px, ${y}px)`;
  });
  button.addEventListener('pointerleave', () => {
    button.style.transform = '';
  });
});

const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.desktop-nav');
const siteHeader = document.querySelector('.site-header');
menuToggle.addEventListener('click', () => {
  const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!isOpen));
  nav.classList.toggle('mobile-open', !isOpen);
  if (!isOpen) {
    siteHeader.classList.remove('header-hidden');
  }
});

let previousScrollY = window.scrollY;
let previousScrollDirection = 0;
let accumulatedScroll = 0;
window.addEventListener('scroll', () => {
  const currentScrollY = window.scrollY;
  const scrollDelta = currentScrollY - previousScrollY;
  previousScrollY = currentScrollY;

  if (currentScrollY <= 24) {
    siteHeader.classList.remove('header-hidden');
    previousScrollDirection = 0;
    accumulatedScroll = 0;
    return;
  }

  const scrollDirection = Math.sign(scrollDelta);
  if (scrollDirection === 0) {
    return;
  }
  if (scrollDirection !== previousScrollDirection) {
    previousScrollDirection = scrollDirection;
    accumulatedScroll = 0;
  }
  accumulatedScroll += Math.abs(scrollDelta);

  if (accumulatedScroll < 8) {
    return;
  }

  if (scrollDirection < 0 || menuToggle.getAttribute('aria-expanded') === 'true') {
    siteHeader.classList.remove('header-hidden');
  } else {
    siteHeader.classList.add('header-hidden');
  }
  accumulatedScroll = 0;
}, { passive: true });


// Language Switcher (EN / EL)
const langBtns = document.querySelectorAll('.lang-btn');
function setLanguage(lang) {
  document.documentElement.setAttribute('lang', lang);
  document.body.setAttribute('data-lang', lang);
  langBtns.forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
  try {
    localStorage.setItem('site_lang', lang);
  } catch (e) {}
}
langBtns.forEach((btn) => {
  btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
});
const initialLang = new URLSearchParams(window.location.search).get('lang') || document.documentElement.lang || 'en';
setLanguage(initialLang);