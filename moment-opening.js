(() => {
  const root = document.documentElement;
  if (root.dataset.momentOpening !== 'pending') return;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const logo = document.querySelector('.header .brand img');
  const clear = () => { delete root.dataset.momentOpening; };
  if (motion.matches || document.hidden || !logo || !window.HTMLDialogElement) {
    clear();
    return;
  }

  function play() {
    if (root.dataset.momentOpening !== 'pending' || motion.matches || document.hidden || scrollY > 0) {
      clear();
      return;
    }
    const dialog = document.createElement('dialog');
    dialog.className = 'moment-opening';
    dialog.setAttribute('aria-labelledby', 'opening-name opening-message');
    dialog.innerHTML = `
      <button type="button" class="opening-skip">スキップ
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="m6 3 5 5-5 5" stroke="currentColor" stroke-width="1.5"/>
        </svg>
      </button>
      <div class="opening-brand">
        <svg class="opening-strokes" viewBox="0 0 660 254" fill="none" aria-hidden="true">
          <g stroke="currentColor" stroke-width="1.2" stroke-linecap="round">
            <path pathLength="1" d="M16 188C92 188 162 142 224 100"/>
            <path pathLength="1" d="M91 216C148 198 183 171 223 144"/>
            <path pathLength="1" d="M435 116C495 75 547 37 638 33"/>
            <path pathLength="1" d="M436 154C486 119 532 89 583 81"/>
          </g>
        </svg>
        <div class="opening-logo" id="opening-name"></div>
        <p id="opening-message">すべての人の価値ある生のために</p>
      </div>`;
    const mark = logo.cloneNode();
    mark.alt = 'moment';
    dialog.querySelector('.opening-logo').append(mark);
    document.body.append(dialog);
    let leave, finish;
    function dismiss() {
      clearTimeout(leave);
      clearTimeout(finish);
      motion.removeEventListener('change', dismiss);
      window.removeEventListener('pagehide', dismiss);
      clear();
      if (dialog.open) dialog.close();
      dialog.remove();
    }
    dialog.addEventListener('click', dismiss);
    dialog.addEventListener('cancel', dismiss);
    window.addEventListener('pagehide', dismiss);
    motion.addEventListener('change', dismiss);
    try {
      dialog.showModal();
    } catch {
      dismiss();
      return;
    }
    root.dataset.momentOpening = 'playing';
    try { sessionStorage.setItem('moment:arrival', '1'); } catch {}
    leave = setTimeout(() => {
      dialog.classList.add('is-leaving');
      clear();
      finish = setTimeout(dismiss, 245);
    }, 1850);
  }

  if (logo.complete) {
    if (logo.naturalWidth) play();
    else clear();
  } else {
    logo.addEventListener('load', play, {once:true});
    logo.addEventListener('error', clear, {once:true});
  }
})();
