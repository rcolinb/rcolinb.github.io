// The links stay visible when JavaScript is unavailable.
(() => {
  const nav = document.getElementById('mainNav');
  const links = nav?.querySelector('.nav-links');
  if (!links?.id) return;

  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'nav-toggle';
  toggle.textContent = 'Menu';
  toggle.setAttribute('aria-controls', links.id);
  toggle.setAttribute('aria-expanded', 'false');
  links.before(toggle);
  document.documentElement.classList.add('has-mobile-nav');

  const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';
  const closeMenu = () => toggle.setAttribute('aria-expanded', 'false');

  toggle.addEventListener('click', () => toggle.setAttribute('aria-expanded', String(!isOpen())));

  nav.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !isOpen()) return;
    event.preventDefault();
    closeMenu();
    toggle.focus();
  });

  nav.addEventListener('click', (event) => {
    if (!isOpen() || !event.target.closest('a')) return;
    closeMenu();
    toggle.focus({ preventScroll: true });
  });

  const closeFromOutside = (target) => {
    if (isOpen() && !nav.contains(target)) closeMenu();
  };
  document.addEventListener('click', (event) => closeFromOutside(event.target));
  document.addEventListener('focusin', (event) => closeFromOutside(event.target));
  window.matchMedia('(max-width: 900px)').addEventListener('change', closeMenu);
})();

// Support the optional hidden-prize state and empty-list fallbacks.
(() => {
  if (typeof renderHero === 'function') renderHero();
  if (typeof renderSelected === 'function') renderSelected();
  if (typeof renderFullList === 'function') renderFullList();
})();

// The hosted site collects page views. Preview sessions stay local.
if (location.hostname === 'rcblenis.com' || location.hostname === 'www.rcblenis.com') {
  const measurementId = 'G-X88EXVCJZJ';
  const script = document.createElement('script');
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
  script.async = true;
  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  gtag('js', new Date());
  gtag('config', measurementId);
  document.head.append(script);
}

// A local copy can also be opened directly in a browser without a web server.
if (location.protocol === 'file:') {
  for (const link of document.querySelectorAll('a[href]')) {
    if (link.protocol === 'file:' && link.pathname.endsWith('/')) {
      link.pathname += 'index.html';
    }
  }
}
