/* ══════════════════════════════════════════════════════
   NOKTO GROUP — main.js
   Cursor-driven carousel · Nav scroll · Contact form
   ══════════════════════════════════════════════════════ */

'use strict';

/* ── CAROUSEL ────────────────────────────────────────── */
(function initCarousel() {
  const carousel   = document.querySelector('.services-carousel');
  const slides     = document.querySelectorAll('.carousel-slide');
  const dots       = document.querySelectorAll('.dot-btn');
  const prevBtn    = document.getElementById('carouselPrev');
  const nextBtn    = document.getElementById('carouselNext');

  if (!carousel || !slides.length) return;

  let current    = 0;
  let animating  = false;
  let autoTimer  = null;

  /* Navigate to a specific slide index */
  function goTo(index) {
    if (animating) return;
    animating = true;

    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    dots[current].setAttribute('aria-selected', 'false');

    current = ((index % slides.length) + slides.length) % slides.length;

    slides[current].classList.add('active');
    dots[current].classList.add('active');
    dots[current].setAttribute('aria-selected', 'true');

    setTimeout(() => { animating = false; }, 800);
  }

  function next() { goTo(current + 1); }
  function prev() { goTo(current - 1); }

  /* ── Cursor-driven navigation ── */
  carousel.addEventListener('mousemove', (e) => {
    const half = carousel.getBoundingClientRect().width / 2;
    carousel.style.cursor = e.clientX < carousel.getBoundingClientRect().left + half
      ? 'w-resize'
      : 'e-resize';
  });

  carousel.addEventListener('mouseleave', () => {
    carousel.style.cursor = '';
  });

  carousel.addEventListener('click', (e) => {
    /* Don't trigger on control buttons */
    if (e.target.closest('.carousel-controls')) return;

    const half = carousel.getBoundingClientRect().left + carousel.getBoundingClientRect().width / 2;
    e.clientX < half ? prev() : next();

    resetAuto();
  });

  /* ── Button controls ── */
  prevBtn?.addEventListener('click', (e) => { e.stopPropagation(); prev(); resetAuto(); });
  nextBtn?.addEventListener('click', (e) => { e.stopPropagation(); next(); resetAuto(); });

  /* ── Dot controls ── */
  dots.forEach((dot, i) => {
    dot.addEventListener('click', (e) => { e.stopPropagation(); goTo(i); resetAuto(); });
  });

  /* ── Keyboard navigation (when carousel is focused) ── */
  carousel.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft')  { prev(); resetAuto(); }
    if (e.key === 'ArrowRight') { next(); resetAuto(); }
  });

  /* ── Touch / swipe support ── */
  let touchX = 0;

  carousel.addEventListener('touchstart', (e) => {
    touchX = e.touches[0].clientX;
  }, { passive: true });

  carousel.addEventListener('touchend', (e) => {
    const diff = touchX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 48) {
      diff > 0 ? next() : prev();
      resetAuto();
    }
  }, { passive: true });

  /* ── Auto-advance ── */
  function startAuto() {
    autoTimer = setInterval(next, 5500);
  }

  function resetAuto() {
    clearInterval(autoTimer);
    startAuto();
  }

  /* Pause on hover */
  carousel.addEventListener('mouseenter', () => clearInterval(autoTimer));
  carousel.addEventListener('mouseleave', () => startAuto());

  /* Init */
  goTo(0);
  startAuto();
})();


/* ── NAV SCROLL SHADOW ───────────────────────────────── */
(function initNav() {
  const nav = document.querySelector('.site-nav');
  if (!nav) return;

  const update = () => nav.classList.toggle('scrolled', window.scrollY > 32);
  window.addEventListener('scroll', update, { passive: true });
  update();
})();


/* ── CONTACT FORM ────────────────────────────────────── */
(function initForm() {
  const form = document.querySelector('.contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const btn = form.querySelector('.form-submit');
    btn.disabled    = true;
    btn.textContent = 'Sending…';

    /*
     * TODO: Wire up a real form handler here.
     * Options: Formspree (formspree.io), Netlify Forms,
     *          or a custom backend endpoint.
     *
     * Example with Formspree:
     *   <form action="https://formspree.io/f/YOUR_ID" method="POST">
     *   (no JS needed — Formspree handles the POST)
     */

    /* Placeholder success state */
    setTimeout(() => {
      btn.textContent            = 'Message Sent ✓';
      btn.style.background       = 'linear-gradient(135deg, #1faa3e, #0e8c2c)';
      btn.style.boxShadow        = '0 8px 28px rgba(30,160,60,0.25)';
      form.reset();

      /* Reset button after 4 seconds */
      setTimeout(() => {
        btn.textContent      = 'Send Message';
        btn.style.background = '';
        btn.style.boxShadow  = '';
        btn.disabled         = false;
      }, 4000);
    }, 1200);
  });
})();
