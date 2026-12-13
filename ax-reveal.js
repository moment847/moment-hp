(() => {
  const card = document.querySelector('.ax-consult');
  if (!card || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    card.classList.add('in-view');
    observer.disconnect();
  }, {threshold:0.15});
  observer.observe(card);
})();
