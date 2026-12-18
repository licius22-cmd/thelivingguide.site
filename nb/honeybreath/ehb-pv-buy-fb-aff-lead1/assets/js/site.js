// The offer appears after 3,023 seconds of video playback.
const offer = document.querySelector('.esconder');
const playerScript = document.createElement('script');
playerScript.src = 'https://scripts.converteai.net/e451b1fd-5061-402e-b7d3-3c5addf178dd/players/6b0f5611e7a24511b5861826/v4/player.js';
playerScript.async = true;
document.head.appendChild(playerScript);

function showOffer() {
  if (!offer || !offer.classList.contains('none')) return;
  offer.classList.remove('none');
  try { localStorage.setItem('videoWatched', 'true'); } catch (_) {}
  document.querySelector('#scrolldown')?.scrollIntoView({ behavior: 'smooth' });
}
try { if (localStorage.getItem('videoWatched') === 'true') showOffer(); } catch (_) {}
let attempts = 0;
function connectPlayer() {
  const player = window.smartplayer?.instances?.[0];
  if (!player?.video) {
    if (++attempts < 60) setTimeout(connectPlayer, 800);
    return;
  }
  player.on('timeupdate', () => { if (player.video.currentTime >= 3023) showOffer(); });
}
connectPlayer();

document.addEventListener('click', event => {
  const link = event.target.closest('a');
  if (!link || link.closest('footer')) return;
  if (link.classList.contains('buylink')) {
    if (link.getAttribute('href') === '#') event.preventDefault();
    return;
  }
  if (link.getAttribute('href') === '#' || link.getAttribute('href') === 'javascript:void(0)') {
    event.preventDefault();
    (offer && !offer.classList.contains('none') ? document.querySelector('#scrolldown') : document.querySelector('.video-section'))?.scrollIntoView({ behavior: 'smooth' });
  }
});
const year = document.querySelector('#year');
if (year) year.textContent = new Date().getFullYear();

const updated = document.querySelector('.cnn-updated-time');
if (updated) updated.textContent = `Updated: ${new Intl.DateTimeFormat('en-US', { weekday: 'short', month: 'long', day: 'numeric', year: 'numeric' }).format(new Date()).replace(',', '')}`;
