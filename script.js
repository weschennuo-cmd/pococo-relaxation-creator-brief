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

(() => {
  const demo = document.querySelector('.projection-demo');
  const oldPreview = demo?.querySelector('.dynamic');
  if (!demo || !oldPreview) return;
  const grid = document.createElement('div');
  grid.className = 'product-video-grid';
  [
    ['disc-1.mp4', 'disc-1.jpg', 'Disc 1 · actual product projection'],
    ['disc-2.mp4', 'disc-2.jpg', 'Disc 2 · actual product projection']
  ].forEach(([video, poster, caption]) => {
    const figure = document.createElement('figure');
    const player = document.createElement('video');
    player.controls = true;
    player.playsInline = true;
    player.preload = 'metadata';
    player.poster = `assets/${poster}`;
    player.setAttribute('aria-label', caption);
    const source = document.createElement('source');
    source.src = `assets/${video}`;
    source.type = 'video/mp4';
    player.appendChild(source);
    const label = document.createElement('figcaption');
    label.textContent = caption;
    figure.append(player, label);
    grid.appendChild(figure);
  });
  oldPreview.replaceWith(grid);
})();

(() => {
  const filming = document.querySelector('#filming');
  if (!filming || document.querySelector('#usage-guide')) return;
  const section = document.createElement('section');
  section.id = 'usage-guide';
  section.className = 'usage-guide light';
  section.innerHTML = `<div class="wrap"><div class="section-heading"><p class="eyebrow">USAGE GUIDE</p><h2>See how to set up the experience.</h2><p>Use this short walkthrough to understand the controls, projection angle and everyday operation before filming.</p></div><div class="usage-video"><iframe src="https://drive.google.com/file/d/10VVS49UMIG-LmQZUyPOF4DLOEDTSH7R_/preview" title="POCOCO usage guide video" allow="autoplay"></iframe></div><a class="text-link" href="https://drive.google.com/file/d/10VVS49UMIG-LmQZUyPOF4DLOEDTSH7R_/view?usp=sharing" target="_blank" rel="noopener">Open the usage guide in Google Drive</a></div>`;
  filming.parentNode.insertBefore(section, filming);
})();
