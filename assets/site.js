const viewer = document.querySelector('.viewer');

if (viewer && typeof viewer.showModal === 'function') {
  const image = new Image();
  let opener;

  document.querySelectorAll('[data-enlarge]').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;

      event.preventDefault();
      opener = link;
      image.src = link.href;
      image.alt = link.querySelector('img')?.alt || link.textContent.trim();
      viewer.append(image);
      viewer.showModal();
    });
  });

  viewer.addEventListener('close', () => {
    if (viewer.open) return;

    image.remove();
    opener?.focus();
  });

  viewer.addEventListener('click', (event) => {
    if (event.target !== viewer) return;

    const bounds = viewer.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) {
      viewer.close();
    }
  });
}
