(function () {
  "use strict";

  /* ===== Configuração ===== */
  var PITCH_SECONDS = 3553;            // momento do pitch na VSL (libera as ofertas)
  var COUNTDOWN_SECONDS = 15 * 60;     // contador de escassez
  var BACK_REDIRECT_URL = "https://rt.thelivingguide.site/6aece7b8a9a8bf6614f71137";


  var $ = function (s) { return document.querySelector(s); };
  var rand = function (min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; };

  /* Data de hoje */
  var today = $(".today");
  if (today) today.textContent = new Date().toLocaleDateString("en-US", {
    weekday: "long", day: "numeric", month: "long", year: "numeric"
  });

  /* Pessoas assistindo */
  var viewersEl = $(".viewers"), viewers = rand(2000, 5000);
  (function tick() { viewersEl.textContent = viewers; viewers += rand(-1, 2); setTimeout(tick, 1000); })();

  /* Contador em loop */
  function startCountdown() {
    var clock = $(".clock"), left = COUNTDOWN_SECONDS;
    (function tick() {
      clock.textContent = String(Math.floor(left / 60)).padStart(2, "0") + ":" + String(left % 60).padStart(2, "0");
      left = left > 0 ? left - 1 : COUNTDOWN_SECONDS;
      setTimeout(tick, 1000);
    })();
  }

  /* VTurb: libera as ofertas no pitch e inicia o contador quando aparecerem */
  var player = $("vturb-smartplayer"), reveal = $(".reveal");
  player.addEventListener("player:ready", function () {
    player.displayHiddenElements(PITCH_SECONDS, [".reveal"], { persist: true });
  });
  var watcher = new MutationObserver(function () {
    if (getComputedStyle(reveal).display !== "none") { watcher.disconnect(); startCountdown(); }
  });
  watcher.observe(reveal, { attributes: true });

  /* Back redirect: repassa UTMs/subs da URL para a campanha de back */
  if (BACK_REDIRECT_URL) {
    var UTM_TO_SUB = { sub4: "utm_content", sub5: "utm_medium", sub6: "utm_campaign", sub7: "utm_term" };
    var p = new URLSearchParams(location.search);
    // descarta macros não preenchidas, ex.: {{ad.name}}
    Array.from(p.keys()).forEach(function (k) { if (/[{}]/.test(p.get(k))) p.delete(k); });
    // preenche subs faltantes a partir das UTMs
    Object.keys(UTM_TO_SUB).forEach(function (sub) {
      var v = p.get(UTM_TO_SUB[sub]);
      if (!p.get(sub) && v) p.set(sub, v);
    });
    // clickid original vai em sub11; ids do RedTrack não são repassados
    var cid = p.get("rtkcid") || p.get("clickid");
    ["rtkcid", "rtkcmpid", "clickid", "cmpid"].forEach(function (k) { p.delete(k); });
    if (cid) p.set("sub11", cid);
    var qs = p.toString();
    var backUrl = BACK_REDIRECT_URL + (qs ? "?" + qs : "");

    history.pushState({}, "", location.href);
    history.pushState({}, "", location.href);
    addEventListener("popstate", function () { location.href = backUrl; });
  }
})();
