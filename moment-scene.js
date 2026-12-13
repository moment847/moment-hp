(() => {
  const header = document.querySelector('.header');
  const menu = header.querySelector('.menu');
  const hero = document.querySelector('.cinema');
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const topPanel = document.querySelector('.cinema, .page-front');
  if (topPanel) {
    const paintHeader = () => {
      header.classList.toggle('over-photo', scrollY < 24 && menu.getAttribute('aria-expanded') !== 'true');
    };
    paintHeader();
    addEventListener('scroll', paintHeader, {passive:true});
    addEventListener('pageshow', paintHeader);
    new MutationObserver(paintHeader).observe(menu, {attributes:true,attributeFilter:['aria-expanded']});
  }
  if (!hero) return;
  const frames = [...hero.querySelectorAll('.cinema-frame')];
  const controls = hero.querySelector('.cinema-controls');
  const toggle = controls.querySelector('.cinema-play');
  const meter = controls.querySelector('.cinema-track i');
  const count = controls.querySelector('.cinema-current');
  const duration = 8500;
  let index = 0, auto = !motion.matches, onScreen = true, tick = 0, last = 0, elapsed = 0;
  const canPlay = () => auto && onScreen && !document.hidden;
  function change(delta) {
    let next = index;
    for (let i=0; i<frames.length; i++) {
      next = (next + frames.length + delta) % frames.length;
      const photo = frames[next].querySelector('img');
      if (photo.complete && photo.naturalWidth) break;
    }
    if (next !== index) {
      frames[index].classList.remove('current');
      frames[next].classList.add('current');
      index = next;
      count.textContent = String(index+1).padStart(2,'0');
    }
    elapsed = 0;
    last = 0;
    meter.style.transform = 'scaleX(0)';
  }
  function run(time) {
    if (!canPlay()) return;
    if (last) elapsed += time - last;
    last = time;
    if (elapsed >= duration) change(1);
    meter.style.transform = 'scaleX(' + elapsed/duration + ')';
    tick = requestAnimationFrame(run);
  }
  function update() {
    cancelAnimationFrame(tick);
    last = 0;
    hero.classList.toggle('paused', !canPlay());
    toggle.setAttribute('aria-label', auto ? '自動再生を停止' : '自動再生を開始');
    toggle.querySelector('path').setAttribute('d', auto ? 'M7 4v12M13 4v12' : 'M6 4l9 6-9 6z');
    if (canPlay()) tick = requestAnimationFrame(run);
  }
  toggle.addEventListener('click', () => { auto = !auto; update(); });
  controls.querySelector('.cinema-prev').addEventListener('click', () => change(-1));
  controls.querySelector('.cinema-next').addEventListener('click', () => change(1));
  document.addEventListener('visibilitychange',update);
  motion.addEventListener('change', () => {auto = !motion.matches; update();});
  if ('IntersectionObserver' in window) new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting; update();
  }).observe(hero);
  controls.hidden = false;
  update();
})();
// Animate newly visible editorial images and lists only once.
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  if ('IntersectionObserver' in window && !reduce.matches) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    }, {rootMargin:'0px 0px -6%'});
    document.querySelectorAll('.portrait-block figure,.officer-card,.moment-layout,.representative-intro,.subpage .container')
      .forEach(item => observer.observe(item));
  }
  function openRelatedService() {
    if (location.hash !== '#ses' && location.hash !== '#compass') return;
    const item = document.querySelector('.moment-list details' + location.hash);
    if (item) item.open = true;
  }
  openRelatedService();
  addEventListener('hashchange', openRelatedService);
})();
