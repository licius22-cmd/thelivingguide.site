const timer = document.querySelector('#timer');
const deadline = Date.now() + 3599000;
const tick = setInterval(() => {
  const seconds = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
  timer.textContent = new Date(seconds * 1000).toISOString().slice(14, 19);
  if (!seconds) clearInterval(tick);
}, 1000);

const player = document.querySelector('vturb-smartplayer');
const offers = document.querySelector('#offers');
const delaySeconds = 4461; // 01:14:21 de reprodução

function syncOffers() {
  if (typeof player.displayHiddenElements !== 'function') return;
  offers.style.display = 'none';
  offers.hidden = false;
  player.displayHiddenElements(delaySeconds, ['#offers'], { persist: true });
  player.removeEventListener('player:ready', syncOffers);
  player.removeEventListener('video:timeupdate', syncOffers);
}

player.addEventListener('player:ready', syncOffers);
// O player assíncrono pode estar pronto antes do carregamento deste script.
player.addEventListener('video:timeupdate', syncOffers);
