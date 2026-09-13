(() => {
  const viewer = document.querySelector('.deck-viewer');
  if (!viewer) return;
  const slides = [...viewer.querySelectorAll('.deck-slide')];
  const thumbs = [...viewer.querySelectorAll('[data-slide]')];
  const prev = viewer.querySelector('[data-prev]'), next = viewer.querySelector('[data-next]');
  const viewport = viewer.querySelector('.slide-viewport');
  const zoom = viewer.querySelector('[data-zoom]'), full = viewer.querySelector('[data-fullscreen]');
  let current = 0;
  function show(index) {
    current = Math.max(0, Math.min(slides.length - 1, index));
    slides.forEach((slide, i) => { slide.hidden = i !== current; });
    thumbs.forEach((thumb, i) => thumb.setAttribute('aria-current', String(i === current)));
    viewer.querySelector('[data-counter]').textContent = `${current + 1} / ${slides.length}`;
    prev.disabled = current === 0; next.disabled = current === slides.length - 1;
    viewport.scrollLeft = 0;
  }
  prev.addEventListener('click', () => show(current - 1));
  next.addEventListener('click', () => show(current + 1));
  thumbs.forEach((thumb, i) => thumb.addEventListener('click', () => show(i)));
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      if (viewport.classList.contains('zoomed')) return;
      event.preventDefault(); show(current + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });
  zoom.addEventListener('click', () => {
    const active = viewport.classList.toggle('zoomed');
    zoom.setAttribute('aria-pressed', String(active)); zoom.textContent = active ? '화면에 맞추기' : '확대';
  });
  if (!document.fullscreenEnabled) full.hidden = true;
  full.addEventListener('click', async () => {
    try { if (document.fullscreenElement) await document.exitFullscreen(); else await viewer.requestFullscreen(); }
    catch { viewport.classList.add('zoomed'); zoom.setAttribute('aria-pressed', 'true'); zoom.textContent = '화면에 맞추기'; }
  });
  document.addEventListener('fullscreenchange', () => { full.textContent = document.fullscreenElement ? '전체 화면 닫기' : '전체 화면'; });
  show(0);
})();
