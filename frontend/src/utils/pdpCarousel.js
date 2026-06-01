/**
 * Touch + mouse carousel for PDP image gallery
 */
export function initPdpCarousel(trackEl, onIndexChange) {
  if (!trackEl) return () => {};

  let startX = 0;
  let currentX = 0;
  let index = 0;
  let isDragging = false;
  const slides = trackEl.querySelectorAll('[data-slide]');
  const count = slides.length || 1;

  const setTransform = (i, animate = true) => {
    index = Math.max(0, Math.min(i, count - 1));
    trackEl.style.transition = animate ? 'transform 0.35s cubic-bezier(0.25, 0.46, 0.45, 0.94)' : 'none';
    trackEl.style.transform = `translateX(-${index * 100}%)`;
    onIndexChange?.(index);
  };

  const onStart = (clientX) => {
    startX = clientX;
    currentX = clientX;
    isDragging = true;
    trackEl.style.transition = 'none';
  };

  const onMove = (clientX) => {
    if (!isDragging) return;
    currentX = clientX;
    const diff = currentX - startX;
    const offset = -index * 100 + (diff / trackEl.offsetWidth) * 100;
    trackEl.style.transform = `translateX(${offset}%)`;
  };

  const onEnd = () => {
    if (!isDragging) return;
    isDragging = false;
    const diff = currentX - startX;
    if (diff < -50 && index < count - 1) setTransform(index + 1);
    else if (diff > 50 && index > 0) setTransform(index - 1);
    else setTransform(index);
  };

  const onTouchStart = (e) => onStart(e.touches[0].clientX);
  const onTouchMove = (e) => onMove(e.touches[0].clientX);
  const onTouchEnd = () => onEnd();

  const onMouseDown = (e) => {
    e.preventDefault();
    onStart(e.clientX);
  };
  const onMouseMove = (e) => onMove(e.clientX);
  const onMouseUp = () => onEnd();
  const onMouseLeave = () => onEnd();

  trackEl.addEventListener('touchstart', onTouchStart, { passive: true });
  trackEl.addEventListener('touchmove', onTouchMove, { passive: true });
  trackEl.addEventListener('touchend', onTouchEnd);
  trackEl.addEventListener('mousedown', onMouseDown);
  window.addEventListener('mousemove', onMouseMove);
  window.addEventListener('mouseup', onMouseUp);
  trackEl.addEventListener('mouseleave', onMouseLeave);

  setTransform(0, false);

  return () => {
    trackEl.removeEventListener('touchstart', onTouchStart);
    trackEl.removeEventListener('touchmove', onTouchMove);
    trackEl.removeEventListener('touchend', onTouchEnd);
    trackEl.removeEventListener('mousedown', onMouseDown);
    window.removeEventListener('mousemove', onMouseMove);
    window.removeEventListener('mouseup', onMouseUp);
    trackEl.removeEventListener('mouseleave', onMouseLeave);
  };
}
