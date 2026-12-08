'use strict';
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

// Header style on scroll
const header = $('#header');
const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 24);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

// Mobile menu
const menuBtn = $('#menuBtn'), navLinks = $('#navLinks');
const setMenu = open => {
  menuBtn.setAttribute('aria-expanded', open);
  navLinks.classList.toggle('open', open);
};
menuBtn.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
$$('a', navLinks).forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

// Active link highlighting
const links = $$('.nav-links a:not(.nav-cta)');
const spy = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
$$('main section[id]').forEach(s => spy.observe(s));

// Reveal main blocks once
const reveal = new IntersectionObserver((entries, obs) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target); } });
}, { threshold: 0.15 });
$$('.section .container > *, .card, .panel').forEach(el => { el.classList.add('reveal'); reveal.observe(el); });

// Toast helper
const toast = $('#toast');
let timer;
const showToast = msg => {
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(timer);
  timer = setTimeout(() => toast.classList.remove('show'), 2800);
};

// Placeholder links: remind to replace them instead of jumping to the top
$$('[data-placeholder]').forEach(a => a.addEventListener('click', e => {
  if (a.getAttribute('href') === '#') {
    e.preventDefault();
    showToast(`${a.dataset.placeholder} is a placeholder. Add your URL in index.html.`);
  }
}));

// Copy email
$('#copyBtn').addEventListener('click', async () => {
  const email = $('#emailLink').getAttribute('href').replace('mailto:', '');
  try { await navigator.clipboard.writeText(email); showToast('Email copied to clipboard'); }
  catch { showToast('Copy failed. Select the email manually.'); }
});

$('#year').textContent = new Date().getFullYear();