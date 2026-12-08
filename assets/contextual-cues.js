const photoAside = document.getElementById('covid-photo-aside');
const photoCue = document.getElementById('covid-photo-cue');
const photo = document.getElementById('covid-photo');
const closePhoto = photo?.querySelector('.photo-aside-close');

if (photoAside && photoCue && photo && closePhoto) {
  const roomBesideText = matchMedia('(min-width: 820px) and (min-height: 525px) and (orientation: landscape)');
  const canHover = matchMedia('(hover: hover) and (pointer: fine)');
  let pinned = false;
  let hoverDismissTimer;

  function positionPhoto() {
    if (photo.hidden || !roomBesideText.matches) return;
    const paragraphTop = photoAside.getBoundingClientRect().top;
    const navBottom = document.getElementById('mainNav').getBoundingClientRect().bottom;
    const latestTop = window.innerHeight - photo.offsetHeight - 12;
    const top = Math.max(navBottom + 12, Math.min(paragraphTop, latestTop));
    photo.style.setProperty('--photo-note-top', `${top - paragraphTop}px`);
  }

  function reveal(open) {
    clearTimeout(hoverDismissTimer);
    photo.hidden = !open;
    photoCue.setAttribute('aria-expanded', String(open));
    positionPhoto();
  }

  function dismiss(returnFocus) {
    pinned = false;
    reveal(false);
    if (returnFocus) photoCue.focus();
  }

  photoCue.setAttribute('role', 'button');
  photoCue.setAttribute('aria-controls', photo.id);
  reveal(false);

  photoCue.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse' && canHover.matches && roomBesideText.matches) reveal(true);
  });

  photoAside.addEventListener('pointerenter', () => clearTimeout(hoverDismissTimer));

  photoAside.addEventListener('pointerleave', event => {
    if (event.pointerType !== 'mouse' || pinned || photo.hidden) return;
    hoverDismissTimer = setTimeout(() => {
      if (!photo.contains(document.activeElement)) reveal(false);
    }, 250);
  });

  photoCue.addEventListener('click', event => {
    event.preventDefault();
    pinned = !pinned;
    reveal(pinned);
  });

  photoCue.addEventListener('keydown', event => {
    if (event.key === ' ') {
      event.preventDefault();
      photoCue.click();
    }
  });

  closePhoto.addEventListener('click', () => dismiss(true));

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !photo.hidden) dismiss(photo.contains(document.activeElement));
  });

  document.addEventListener('pointerdown', event => {
    if (!photo.hidden && !photoAside.contains(event.target)) dismiss(false);
  });

  window.addEventListener('resize', positionPhoto);
  window.addEventListener('scroll', positionPhoto, { passive: true });
}
