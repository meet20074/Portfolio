/* script.js
   Handles:
   - Mobile nav toggle
   - Smooth scroll
   - Active section highlighting (IntersectionObserver)
   - Contact form validation
   - Small UI niceties (current year)
*/

/* DOM helpers */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

document.addEventListener('DOMContentLoaded', () => {
  /* Mobile menu toggle */
  const toggle = $('#mobile-toggle');
  const nav = $('#main-nav');
  toggle.addEventListener('click', () => {
    nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', nav.classList.contains('open'));
  });

  /* Smooth scroll for nav links */
  const navLinks = $$('.nav-link');
  navLinks.forEach(a => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const id = a.getAttribute('href').slice(1);
      const el = document.getElementById(id);
      if (el) {
        nav.classList.remove('open'); // close mobile nav
        el.scrollIntoView({behavior:'smooth', block:'start'});
      }
    });
  });

  /* Active section highlighting using IntersectionObserver */
  const sections = $$('.section');
  const options = { root: null, rootMargin: '0px', threshold: 0.45 };
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const id = entry.target.id;
      const link = document.querySelector(`.nav-link[href="#${id}"]`);
      if (entry.isIntersecting) {
        // remove active from all
        navLinks.forEach(n => n.classList.remove('active'));
        if (link) link.classList.add('active');
      }
    });
  }, options);
  sections.forEach(s => observer.observe(s));

  /* Contact form validation */
  const form = $('#contact-form');
  const nameField = $('#name');
  const emailField = $('#email');
  const msgField = $('#message');
  const errName = $('#err-name');
  const errEmail = $('#err-email');
  const errMsg = $('#err-message');
  const successBox = $('#form-success');

  function validateEmail(email) {
    // basic email regex
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let ok = true;
    errName.textContent = ''; errEmail.textContent = ''; errMsg.textContent = ''; successBox.textContent = '';

    if (!nameField.value.trim()) {
      errName.textContent = 'Please enter your name.';
      ok = false;
    }
    if (!validateEmail(emailField.value.trim())) {
      errEmail.textContent = 'Please enter a valid email.';
      ok = false;
    }
    if (!msgField.value.trim() || msgField.value.trim().length < 10) {
      errMsg.textContent = 'Please write a message (at least 10 characters).';
      ok = false;
    }

    if (!ok) return;

    // Since there's no backend, we'll just show a success message and clear the form.
    successBox.textContent = 'Thanks! Your message was captured locally (demo). For real contact, email me at 22ucc125@lnmiit.ac.in';
    form.reset();
  });

  /* set current year in footer */
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* Accessibility: close mobile nav if user clicks outside */
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.header-inner')) {
      nav.classList.remove('open');
    }
  });

}); // DOMContentLoaded
