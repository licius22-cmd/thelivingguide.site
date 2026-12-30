const timer = document.querySelector('#timer');
const deadline = Date.now() + 3599000;
const tick = setInterval(() => {
  const seconds = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
  timer.textContent = new Date(seconds * 1000).toISOString().slice(14, 19);
  if (!seconds) clearInterval(tick);
}, 1000);

const player = document.querySelector('vturb-smartplayer');
const offers = document.querySelector('#offers');
const revealAt = 4125;
const key = `${player.id}-offers-${revealAt}`;

function checkProgress({ detail, currentTarget }) {
  const time = detail?.time ?? detail?.currentTime ?? detail;
  if (typeof time !== 'number' || time < revealAt) return;
  if (detail?.smartAutoPlay?.active || detail?.smartAutoPlay === true ||
      currentTarget.smartAutoPlay?.active || currentTarget.smartAutoPlay === true) return;
  offers.hidden = false;
  currentTarget.removeEventListener('video:timeupdate', checkProgress);
  try { localStorage.setItem(key, '1'); } catch {}
}

try { offers.hidden = localStorage.getItem(key) !== '1'; } catch {}
if (offers.hidden) {
  player.addEventListener('video:timeupdate', checkProgress);
  player.addEventListener('player:ready', event => {
    event.detail?.player?.addEventListener?.('video:timeupdate', checkProgress);
  });
}
