document.addEventListener('DOMContentLoaded', () => {

  /* ── 1. THEME TOGGLE ── */
  const html = document.documentElement;
  const themeBtn = document.getElementById('themeBtn');
  const saved = localStorage.getItem('mintex-theme') || 'light';
  html.setAttribute('data-theme', saved);
  setThemeIcon(saved);

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      html.setAttribute('data-theme', next);
      localStorage.setItem('mintex-theme', next);
      setThemeIcon(next);
    });
  }

  function setThemeIcon(theme) {
    if (!themeBtn) return;
    if (theme === 'dark') {
      themeBtn.innerHTML = '<svg viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>';
    } else {
      themeBtn.innerHTML = '<svg viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
    }
  }

  /* ── 2. MOBILE MENU ── */
  const hamburger = document.getElementById('hamburger');
  const mobileNav = document.getElementById('mobileNav');
  if (hamburger && mobileNav) {
    hamburger.addEventListener('click', (e) => {
      e.stopPropagation();
      mobileNav.classList.toggle('open');
    });
    mobileNav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => mobileNav.classList.remove('open'));
    });
    document.addEventListener('click', (e) => {
      if (!hamburger.contains(e.target) && !mobileNav.contains(e.target)) {
        mobileNav.classList.remove('open');
      }
    });
  }

  /* ── 3. ACTIVE NAV ── */
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-nav a').forEach(link => {
    const href = link.getAttribute('href');
    const isHome = (currentPage === '' || currentPage === 'index.html') && href === 'index.html';
    link.classList.toggle('active', href === currentPage || isHome);
  });

  /* ── 4. SCROLL TOP ── */
  const scrollTopBtn = document.getElementById('scrollTop');
  if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
      scrollTopBtn.classList.toggle('visible', window.scrollY > 400);
    });
    scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* ── 5. SCROLL REVEAL ── */
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
  document.querySelectorAll('.animate-up').forEach(el => observer.observe(el));

  /* ── 6. CONTACT FORM ── */
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = contactForm.querySelector('.btn-submit');
      const success = document.getElementById('formSuccess');
      const origHTML = btn.innerHTML;
      btn.innerHTML = 'Sending&hellip;'; btn.disabled = true;
      await new Promise(r => setTimeout(r, 1200));
      if (success) { success.style.display = 'block'; }
      contactForm.reset();
      btn.innerHTML = origHTML; btn.disabled = false;
      setTimeout(() => { if (success) success.style.display = 'none'; }, 6000);
    });
  }

  /* ── 7. NEWSLETTER ── */
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const input = newsletterForm.querySelector('input[type="email"]');
      const btn = newsletterForm.querySelector('button[type="submit"]');
      if (!input.value) return;
      btn.textContent = 'Subscribing\u2026'; btn.disabled = true;
      await new Promise(r => setTimeout(r, 1000));
      btn.textContent = '\u2713 Subscribed!';
      input.value = '';
      setTimeout(() => { btn.textContent = 'Sign Up'; btn.disabled = false; }, 4000);
    });
  }

});
