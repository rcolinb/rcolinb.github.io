const gallery = document.querySelector('.photo-gallery');
const viewer = document.querySelector('.gallery-viewer');

const index = gallery?.querySelector('.gallery-index');
if (index) {
  document.addEventListener('click', (event) => {
    if (!index.contains(event.target) || event.target.closest('a')) index.open = false;
  });
  document.addEventListener('focusin', (event) => {
    if (!index.contains(event.target)) index.open = false;
  });
  index.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && index.open) {
      index.open = false;
      index.querySelector('summary').focus();
    }
  });
}

if (gallery && viewer?.showModal) {
  const links = Array.from(gallery.querySelectorAll('.gallery-image'));
  const title = viewer.querySelector('h2');
  let photo = viewer.querySelector('img');
  let activeIndex = 0;
  let opener;

  function showPhoto(index) {
    activeIndex = (index + links.length) % links.length;
    const link = links[activeIndex];
    const caption = link.nextElementSibling;

    const nextPhoto = document.createElement('img');
    nextPhoto.alt = link.querySelector('img').alt;
    nextPhoto.src = link.href;
    photo.replaceWith(nextPhoto);
    photo = nextPhoto;
    title.textContent = link.dataset.title || (caption.querySelector('strong, span') || caption).textContent.trim();
  }

  gallery.addEventListener('click', (event) => {
    const link = event.target.closest('.gallery-image');
    if (!link || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    opener = link;
    showPhoto(links.indexOf(link));
    viewer.showModal();
  });

  viewer.addEventListener('click', (event) => {
    const step = event.target.closest('button[data-step]')?.dataset.step;
    if (step) showPhoto(activeIndex + Number(step));
  });

  viewer.addEventListener('keydown', (event) => {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;

    event.preventDefault();
    showPhoto(activeIndex + (event.key === 'ArrowRight' ? 1 : -1));
  });

  viewer.addEventListener('close', () => opener?.focus({ preventScroll: true }));
}
