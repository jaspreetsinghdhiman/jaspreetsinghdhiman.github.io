(() => {
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const header = $('.site-header');
  const progress = $('.page-progress');
  const toggle = $('.menu-toggle');
  const mobileNav = $('.mobile-nav');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const refreshIcons = () => window.lucide?.createIcons();
  refreshIcons();
  window.addEventListener('load', refreshIcons, { once: true });

  const closeMenu = () => {
    toggle?.setAttribute('aria-expanded', 'false');
    toggle?.setAttribute('aria-label', 'Open navigation');
    mobileNav?.classList.remove('open');
    mobileNav?.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('menu-open');
  };

  toggle?.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    mobileNav?.classList.toggle('open', open);
    mobileNav?.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('menu-open', open);
  });

  $$('a', mobileNav).forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeMenu();
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 760) closeMenu();
  }, { passive: true });

  const revealItems = $$('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const observer = new IntersectionObserver((entries, activeObserver) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          activeObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealItems.forEach((element, index) => {
      element.style.transitionDelay = ((index % 3) * 65) + 'ms';
      observer.observe(element);
    });
  } else {
    revealItems.forEach(element => element.classList.add('is-visible'));
  }

  let scheduled = false;
  const updateScroll = () => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const amount = maxScroll > 0 ? window.scrollY / maxScroll : 0;
    if (progress) progress.style.transform = 'scaleX(' + amount + ')';
    header?.classList.toggle('scrolled', window.scrollY > 35);
    scheduled = false;
  };
  window.addEventListener('scroll', () => {
    if (!scheduled) {
      requestAnimationFrame(updateScroll);
      scheduled = true;
    }
  }, { passive: true });
  updateScroll();

  const year = $('#year');
  if (year) year.textContent = new Date().getFullYear();

  if (!reduceMotion && window.matchMedia('(pointer:fine)').matches) {
    $$('[data-tilt]').forEach(card => {
      card.addEventListener('pointermove', event => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = 'perspective(900px) rotateX(' + (-y * 2.8) + 'deg) rotateY(' + (x * 3.5) + 'deg) translateY(-2px)';
      }, { passive: true });
      card.addEventListener('pointerleave', () => { card.style.transform = ''; });
    });

    $$('.magnetic').forEach(link => {
      link.addEventListener('pointermove', event => {
        const rect = link.getBoundingClientRect();
        const x = event.clientX - rect.left - rect.width / 2;
        const y = event.clientY - rect.top - rect.height / 2;
        link.style.transform = 'translate(' + (x * 0.08) + 'px,' + (y * 0.12) + 'px)';
      }, { passive: true });
      link.addEventListener('pointerleave', () => { link.style.transform = ''; });
    });
  }

  const stage = $('#hero-stage');
  if (stage && 'IntersectionObserver' in window) {
    const stageObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => { stage.dataset.inView = String(entry.isIntersecting); });
    }, { threshold: 0 });
    stageObserver.observe(stage);
  }
})();