const opening = document.querySelector('#opening');
const arrival = document.querySelector('#arrival');
const entry = document.querySelector('#entry');
const viewWork = document.querySelector('#view-work');
const skipIntro = document.querySelector('#skip-intro');
const pauseIntro = document.querySelector('#pause-intro');
const access = document.querySelector('#access');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
let entering = false;
let fallback;

function finishIntro() {
  clearTimeout(fallback);
  location.assign(viewWork.href);
}

if (!reduceMotion.matches) {
  arrival.play().then(() => { pauseIntro.hidden = entering; }).catch(() => {
    opening.classList.add('is-ready');
  });
}
arrival.addEventListener('ended', () => {
  opening.classList.add('is-ready');
  pauseIntro.hidden = true;
});
pauseIntro.addEventListener('click', () => {
  if (arrival.paused) {
    arrival.play().then(() => { pauseIntro.textContent = 'Pause video'; }).catch(() => {});
  } else {
    arrival.pause();
    pauseIntro.textContent = 'Play video';
  }
});
viewWork.addEventListener('click', (event) => {
  if (reduceMotion.matches || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  if (entering) return;
  entering = true;
  arrival.pause();
  pauseIntro.hidden = true;
  opening.classList.add('is-entering');
  entry.hidden = false;
  skipIntro.hidden = false;
  skipIntro.focus({ preventScroll: true });
  fallback = setTimeout(finishIntro, 15000);
  entry.play().then(() => { arrival.hidden = true; }).catch(finishIntro);
});
entry.addEventListener('timeupdate', () => {
  access.hidden = entry.currentTime < 2 || entry.currentTime > 3.5;
});
entry.addEventListener('error', () => { if (entering) finishIntro(); });
entry.addEventListener('ended', finishIntro);
reduceMotion.addEventListener('change', () => {
  if (!reduceMotion.matches) return;
  arrival.pause();
  pauseIntro.hidden = true;
  if (entering) finishIntro();
});
