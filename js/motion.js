// Shared Motion, Ambient Moving Coffee Cups & Navigation Controller
(function () {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // 1. Inject ambient moving coffee cup background if not already present
  function initAmbientBackground() {
    if (document.querySelector('.ambient-canvas')) return;

    const canvas = document.createElement('div');
    canvas.className = 'ambient-canvas';
    canvas.setAttribute('aria-hidden', 'true');

    const cupSvg = `
      <svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path class="cup-steam" d="M36 28 Q28 18 36 8" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>
        <path class="cup-steam" d="M54 26 Q46 16 54 6" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>
        <path class="cup-steam" d="M72 28 Q64 18 72 8" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>
        <path d="M24 38 H84 V78 A22 22 0 0 1 62 100 H46 A22 22 0 0 1 24 78 Z" fill="currentColor"/>
        <path d="M84 48 H96 A12 12 0 0 1 96 72 H84" stroke="currentColor" stroke-width="6" stroke-linecap="round"/>
      </svg>
    `;

    canvas.innerHTML = `
      <div class="ambient-orb ambient-orb--amber"></div>
      <div class="ambient-orb ambient-orb--sage"></div>
      <div class="floating-cup floating-cup--1">${cupSvg}</div>
      <div class="floating-cup floating-cup--2">${cupSvg}</div>
      <div class="floating-cup floating-cup--3">${cupSvg}</div>
      <div class="floating-cup floating-cup--4">${cupSvg}</div>
    `;

    document.body.prepend(canvas);
  }

  // 2. Subtle mouse parallax for floating cups
  function initParallax() {
    if (prefersReducedMotion) return;

    let rafId = null;
    window.addEventListener('pointermove', (e) => {
      if (rafId) return;
      rafId = requestAnimationFrame(() => {
        const x = ((e.clientX / window.innerWidth) - 0.5) * 28;
        const y = ((e.clientY / window.innerHeight) - 0.5) * 28;
        document.documentElement.style.setProperty('--mx', `${x.toFixed(1)}px`);
        document.documentElement.style.setProperty('--my', `${y.toFixed(1)}px`);
        rafId = null;
      });
    }, { passive: true });
  }

  // 3. Scroll-triggered reveal animations
  function initScrollReveal() {
    const elements = document.querySelectorAll('.reveal');
    if (!elements.length) return;

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

    elements.forEach((el) => observer.observe(el));
  }

  // 4. Mobile navigation toggle
  function initMobileNav() {
    const toggle = document.querySelector('.nav-toggle');
    const nav = document.querySelector('header.site-header nav');
    if (!toggle || !nav) return;

    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    initAmbientBackground();
    initParallax();
    initScrollReveal();
    initMobileNav();
  });
})();
