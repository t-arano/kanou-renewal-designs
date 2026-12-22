const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');

function startGallery(gallery) {
  const slides = Array.from(gallery.querySelectorAll('.slide'));
  const controls = gallery.querySelector('.controls');
  const playButton = controls.querySelector('[data-play]');
  let current = 0;
  let playing = !motionPreference.matches;
  let timer;

  function show(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      slide.classList.toggle('current', i === current);
      slide.setAttribute('aria-hidden', String(i !== current));
    });
    controls.querySelector('[data-count]').textContent = (current + 1) + ' / ' + slides.length;
  }
  function schedule() {
    clearInterval(timer);
    playButton.textContent = playing ? '停止' : '再生';
    playButton.setAttribute('aria-label', playing ? '自動再生を停止' : '自動再生を開始');
    if (playing && !document.hidden) timer = setInterval(() => show(current + 1), 4800);
  }
  controls.hidden = false;
  controls.querySelector('[data-next]').onclick = () => { show(current + 1); schedule(); };
  controls.querySelector('[data-prev]').onclick = () => { show(current - 1); schedule(); };
  playButton.onclick = () => { playing = !playing; schedule(); };
  document.addEventListener('visibilitychange', schedule);
  motionPreference.addEventListener('change', () => { playing = !motionPreference.matches; schedule(); });
  schedule();
}

document.querySelectorAll('[data-deck]').forEach(startGallery);
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('shown');
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.06 });
  document.body.classList.add('watch');
  document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
}
