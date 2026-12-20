(() => {
 const videos = [...document.querySelectorAll('video')];
 videos.forEach(v => v.addEventListener('play', () => videos.forEach(other => { if (other !== v) other.pause(); })));
})();
(() => {
  const button = document.querySelector('.spectrum-zoom');
  const dialog = document.querySelector('#spectrum-dialog');
  const preview = document.querySelector('.spectrum-preview .spectrum-grid');
  if (!button || !dialog || !preview) return;
  button.addEventListener('click', () => {
    dialog.querySelector('.spectrum-dialog-content').replaceChildren(preview.cloneNode(true));
    dialog.showModal();
  });
  dialog.querySelector('.spectrum-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => button.focus());
})();
