const gallery = document.querySelector('.photo-gallery');
const viewer = document.querySelector('.gallery-viewer');

if (gallery && viewer?.showModal) {
  const title = viewer.querySelector('h2');
  const photo = viewer.querySelector('img');

  gallery.addEventListener('click', (event) => {
    const link = event.target.closest('.gallery-image');
    if (!link || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    const caption = link.nextElementSibling;
    title.textContent = (caption.querySelector('strong, span') || caption).textContent.trim();
    photo.alt = link.querySelector('img').alt;
    photo.src = link.href;
    viewer.showModal();
  });
}
