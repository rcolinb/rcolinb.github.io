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

  links.addEventListener('click', (event) => {
    if (!isOpen() || !event.target.closest('a')) return;
    closeMenu();
    toggle.focus({ preventScroll: true });
  });

  const closeFromOutside = (target) => {
    if (isOpen() && !nav.contains(target)) closeMenu();
  };
  document.addEventListener('click', (event) => closeFromOutside(event.target));
  nav.addEventListener('focusout', (event) => closeFromOutside(event.relatedTarget));
  window.matchMedia('(max-width: 600px)').addEventListener('change', closeMenu);
})();

// Support the optional hidden-prize state and empty-list fallbacks.
(() => {
  if (typeof renderHero === 'function') renderHero();
  if (typeof renderSelected === 'function') renderSelected();
  if (typeof renderFullList === 'function') renderFullList();
})();
