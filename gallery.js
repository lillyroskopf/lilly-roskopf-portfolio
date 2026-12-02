const dialog = document.querySelector('.lightbox');
if (dialog && typeof dialog.showModal === 'function') {
  const image = dialog.querySelector('img');
  const caption = dialog.querySelector('figcaption');
  let items = [];
  let index = 0;
  let opener;

  function show(offset) {
    index = (index + offset + items.length) % items.length;
    image.alt = items[index].querySelector('img').alt;
    image.src = items[index].href;
    caption.textContent = image.alt;
  }

  document.querySelectorAll('[data-gallery]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      items = [...link.closest('.gallery').querySelectorAll('[data-gallery]')];
      index = items.indexOf(link);
      show(0);
      dialog.showModal();
    });
  });

  dialog.querySelector('[data-prev]').addEventListener('click', () => show(-1));
  dialog.querySelector('[data-next]').addEventListener('click', () => show(1));
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') show(-1);
    if (event.key === 'ArrowRight') show(1);
  });
  dialog.addEventListener('close', () => opener.focus());
}
