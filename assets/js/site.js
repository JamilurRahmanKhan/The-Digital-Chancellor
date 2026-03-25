(function () {
  const body = document.body;
  const header = document.querySelector('.site-header');
  const menu = document.getElementById('site-mobile-menu');
  const toggle = document.querySelector('.site-menu-toggle');
  const closeBtn = document.querySelector('.site-menu-close');

  function setScrolled() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 10);
  }
  setScrolled();
  window.addEventListener('scroll', setScrolled, { passive: true });

  function syncMenuState(isOpen) {
    if (!menu || !toggle) return;
    menu.hidden = !isOpen;
    menu.classList.toggle('hidden', !isOpen);
    menu.classList.toggle('is-open', isOpen);
    body.classList.toggle('menu-open', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    const icon = toggle.querySelector('.material-symbols-outlined');
    if (icon) icon.textContent = isOpen ? 'close' : 'menu';
  }

  function openMenu() {
    if (!menu || !toggle) return;
    syncMenuState(true);
  }

  function closeMenu() {
    if (!menu || !toggle) return;
    syncMenuState(false);
  }

  function toggleMenu() {
    if (!menu || !toggle) return;
    const isOpen = toggle.getAttribute('aria-expanded') === 'true' || !menu.hidden;
    if (isOpen) closeMenu();
    else openMenu();
  }

  if (menu) {
    // Remove hardcoded Tailwind class that prevents the menu from appearing.
    menu.classList.remove('hidden');
    syncMenuState(false);
  }

  if (toggle) toggle.addEventListener('click', toggleMenu);
  if (closeBtn) closeBtn.addEventListener('click', closeMenu);

  if (menu) {
    menu.addEventListener('click', (event) => {
      if (event.target.classList.contains('site-mobile-backdrop')) closeMenu();
    });
    menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 1024) closeMenu();
  });

  const currentPage = body.dataset.page;
  document.querySelectorAll('[data-page-link]').forEach((link) => {
    if (link.getAttribute('data-page-link') === currentPage) {
      link.classList.add('is-active');
      link.setAttribute('aria-current', 'page');
    }
  });

  document.querySelectorAll('[data-link]').forEach((el) => {
    el.style.cursor = 'pointer';
    el.addEventListener('click', () => {
      const url = el.getAttribute('data-link');
      if (url) window.location.href = url;
    });
  });

  document.querySelectorAll('form').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      let message = form.querySelector('.site-demo-message');
      if (!message) {
        message = document.createElement('p');
        message.className = 'site-demo-message';
        form.appendChild(message);
      }
      message.textContent = form.classList.contains('site-newsletter-form')
        ? 'Thanks! Your newsletter signup was captured in this demo.'
        : 'Thanks! Your inquiry was submitted successfully in this demo.';
      form.reset();
    });
  });
})();
