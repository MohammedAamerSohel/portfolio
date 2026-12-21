const viewer = document.querySelector('#viewer');
const media = document.querySelector('#media');
for (const link of document.querySelectorAll('.studio-preview')) {
 link.addEventListener('click', event => {
  if (!viewer.showModal || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  const isVideo = link.dataset.preview === 'video';
  const item = document.createElement(isVideo ? 'video' : 'img');
  item.src = link.href;
  if (isVideo) {
   item.className = 'studio-video-player';
   item.controls = true;
   item.playsInline = true;
   item.preload = 'metadata';
   item.poster = link.dataset.poster;
   item.setAttribute('aria-label', link.dataset.title);
  } else item.alt = link.dataset.alt;
  document.querySelector('#dialog-title').textContent = link.dataset.title;
  media.replaceChildren(item); viewer.showModal();
  if (isVideo) item.play().catch(() => {});
 });
}
document.querySelector('#close').addEventListener('click', () => viewer.close());
viewer.addEventListener('click', event => { if (event.target === viewer) viewer.close(); });
viewer.addEventListener('close', () => { media.replaceChildren(); });
