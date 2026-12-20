/* ---------- Icons ---------- */
 const IC = {
   check: '<path d="M4 12.5l5 5L20 6.5"/>',
   arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
   back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
   clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
   flame: '<path d="M12 3c1 4 5 5.5 5 10a5 5 0 0 1-10 0c0-2.5 1.5-3.5 2-5 1 1.5 2 2 2 2s-1-4 1-7z"/>',
   plate: '<circle cx="12" cy="12" r="6"/><path d="M3 4v6a2 2 0 0 0 2 2M5 4v16M21 4c-1.5 1-2 3-2 5s1 3 2 3v8"/>',
   gut: '<path d="M8 4c-3 0-4 2-4 4s2 3 4 3h7c2 0 3 1.5 3 3s-1 3-3 3H9c-1.5 0-2.5 1-2.5 2.5"/><path d="M12 4h4c2 0 3 1 3 2.5"/>',
   bolt: '<path d="M13 3L5 13.5h6L10 21l8-10.5h-6L13 3z"/>',
   balance: '<path d="M12 4v16M7 20h10M5 8h14"/><path d="M5 8l-3 6a3 3 0 0 0 6 0L5 8zM19 8l-3 6a3 3 0 0 0 6 0l-3-6z"/>',
   moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
   wave: '<path d="M3 9c3-3 6 3 9 0s6 3 9 0M3 15c3-3 6 3 9 0s6 3 9 0"/>',
   sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
   question: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17.5h.01"/>',
   scale: '<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M8.5 10a5 5 0 0 1 7 0M12 10l1.5-2"/>',
   target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1"/>',
   spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3zM19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z"/>',
   mountain: '<path d="M3 20l6.5-11 4 6.5 2.5-4L21 20H3z"/><path d="M9.5 9l1.5 2.5"/>',
   balloon: '<path d="M3 8h11a3 3 0 1 0-3-3M3 12h15a3 3 0 1 1-3 3M3 16h7"/>',
   cookie: '<path d="M20.5 12.5A8.5 8.5 0 1 1 11.5 3.5a3 3 0 0 0 4 3 3 3 0 0 0 5 6z"/><path d="M8.5 9.5h.01M8 14.5h.01M12.5 12.5h.01M15 16h.01"/>',
   battery: '<rect x="3" y="7" width="16" height="10" rx="2.5"/><path d="M22 10.5v3M6.5 10v4"/>',
   loop: '<path d="M4 12a8 8 0 0 1 14-5.3L20 9M20 4v5h-5M20 12a8 8 0 0 1-14 5.3L4 15M4 20v-5h5"/>',
   bag: '<path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>',
   lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5"/>',
   shield: '<path d="M12 3l7.5 3v5.5c0 4.5-3.2 8-7.5 9.5-4.3-1.5-7.5-5-7.5-9.5V6L12 3z"/><path d="M8.5 12l2.5 2.5 4.5-4.5"/>',
   brain: '<path d="M9 4.5a3 3 0 0 0-3 3 3 3 0 0 0-2 5.2A3 3 0 0 0 7 17a2.5 2.5 0 0 0 5 .5V6a2.5 2.5 0 0 0-3-1.5zM15 4.5a3 3 0 0 1 3 3 3 3 0 0 1 2 5.2A3 3 0 0 1 17 17a2.5 2.5 0 0 1-5 .5"/>',
   diamond: '<path d="M6 4h12l3 5-9 11L3 9l3-5z"/><path d="M3 9h18M9.5 4L12 20M14.5 4L12 20"/>',
   thermo: '<path d="M10 4a2 2 0 0 1 4 0v10a4 4 0 1 1-4 0V4z"/><path d="M12 9v7"/>',
   mood: '<circle cx="12" cy="12" r="9"/><path d="M8.5 15.5c1.8-1.5 5.2-1.5 7 0M9 9.5h.01M15 9.5h.01"/>',
   chart: '<path d="M4 20V4M4 20h16"/><path d="M7 15l4-4 3 3 5-6"/>',
   user: '<circle cx="12" cy="8" r="4"/><path d="M4.5 20a7.5 7.5 0 0 1 15 0"/>',
   down: '<path d="M4 7l6 6 4-4 6 6M20 10v5h-5"/>',
   alert: '<path d="M12 4l9 16H3l9-16z"/><path d="M12 10v4M12 17h.01"/>'
 };
 document.querySelectorAll('#quiz i[data-ic]').forEach(el => {
   const sw = el.dataset.ic === 'check' ? 2.6 : 1.8;
   el.outerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${IC[el.dataset.ic]}</svg>`;
 });

 /* ---------- Quiz mechanics (mesma API do quiz AlkaSlim) ---------- */
 const totalSteps = 5;
 let currentStep = 1;
 let answers = { goals: [], age: '', currentWeight: '', weight: '', symptoms: [] };

 const segWrap = document.getElementById('segments');
 for (let i = 0; i < totalSteps; i++) { const s = document.createElement('div'); s.className = 'seg'; s.innerHTML = '<i></i>'; segWrap.appendChild(s); }

 function labelOf(btn) { return btn.querySelector('.opt-label').childNodes[0].textContent.trim(); }

 function toggleMulti(btn, stepNum) {
   btn.classList.toggle('selected');
   const stepEl = document.getElementById('step-' + stepNum);
   const nextBtn = document.getElementById('next-' + stepNum);
   const sel = Array.from(stepEl.querySelectorAll('.option-btn.selected'));
   if (nextBtn) nextBtn.classList.toggle('visible', sel.length > 0);
   if (stepNum === 1) answers.goals = sel.map(labelOf);
   if (stepNum === 5) answers.symptoms = sel.map(labelOf);
 }

 function autoAdvance(btn, stepNum, field, value, nextNum) {
   document.getElementById('step-' + stepNum).querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
   btn.classList.add('selected');
   answers[field] = value;
   setTimeout(() => goNext(nextNum), 360);
 }

 function qzShow(id) {
   const el = document.getElementById(id);
   el.classList.remove('step-enter');
   el.classList.add('active'); void el.offsetWidth; el.classList.add('step-enter');
   var qz = document.getElementById('quiz'); if (qz) window.scrollTo({ top: qz.getBoundingClientRect().top + window.pageYOffset - 10, behavior: 'smooth' });
 }

 function goNext(n) {
   document.getElementById('step-' + currentStep).classList.remove('active');
   currentStep = n; qzShow('step-' + n); setProgress(n);
 }
 function goBack(n) { goNext(n); }

 function setProgress(n, label, pct) {
   segWrap.querySelectorAll('.seg').forEach((s, i) => {
     s.classList.toggle('done', i < n - 1 || n > totalSteps);
     s.classList.toggle('current', i === n - 1);
   });
   document.getElementById('step-label').textContent = label || ('Step ' + n + ' of ' + totalSteps);
   document.getElementById('pct-label').textContent = pct || (Math.round((n / totalSteps) * 100) + '%');
 }

 function restartQuiz() {
   document.querySelectorAll('#quiz .option-btn').forEach(b => b.classList.remove('selected'));
   document.querySelectorAll('#quiz .next-btn').forEach(b => b.classList.remove('visible'));
   answers = { goals: [], age: '', currentWeight: '', weight: '', symptoms: [] };
   ['result', 'loading'].forEach(id => document.getElementById(id).classList.remove('active'));
   document.getElementById('loading-text').textContent = 'Reviewing your profile...';
   currentStep = 1; qzShow('step-1'); setProgress(1);
 }

 function showResult() {
   document.getElementById('step-' + currentStep).classList.remove('active');
   currentStep = 'loading';
   qzShow('loading');
   setProgress(totalSteps + 1, 'Almost there...', '90%');

   const DUR = 6500;
   const bar = document.getElementById('ring-bar'), num = document.getElementById('ring-num');
   const textEl = document.getElementById('loading-text');
   const messages = ['Reviewing your profile...', 'Calculating your dosage...', 'Preparing your personalized formula...'];
   textEl.textContent = messages[0];
   let msgIndex = 0;
   const msgInterval = setInterval(() => {
     msgIndex++;
     if (msgIndex < messages.length) {
       textEl.style.animation = 'none'; void textEl.offsetWidth;
       textEl.style.animation = 'qzFadeUp 0.4s ease both';
       textEl.textContent = messages[msgIndex];
     }
   }, 2000);

   const t0 = performance.now();
   function frame(t) {
     const p = Math.min(1, (t - t0) / DUR);
     const e = 1 - Math.pow(1 - p, 2.2);
     bar.style.strokeDashoffset = 465 * (1 - e);
     num.textContent = Math.round(e * 100);
     if (p < 1) requestAnimationFrame(frame);
   }
   requestAnimationFrame(frame);

   setTimeout(() => {
     clearInterval(msgInterval);
     buildResult();
     document.getElementById('loading').classList.remove('active');
     currentStep = 0;
     qzShow('result');
     setProgress(totalSteps + 1, 'Complete!', '100%');
   }, DUR);
 }

 function buildResult() {
   const { goals, age, currentWeight, weight, symptoms } = answers;
   const ageLabel = { '18–24': '18–24 years old', '25–34': '25–34 years old', '35–44': '35–44 years old', '45–54': '45–54 years old', '55+': '55+ years old' };
   const svg = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${IC[n]}</svg>`;
   const line = (ic, k, v) => `<div class="profile-line">${svg(ic)}<span><strong>${k}:</strong>${v}</span></div>`;
   const goalStr = goals.length ? goals.join(', ') : 'General wellness';
   const symptomStr = symptoms.filter(s => s !== 'None of the above').join(', ');
   document.getElementById('profile-rows').innerHTML =
     line('target', 'Goal', goalStr) +
     line('user', 'Age', ageLabel[age] || age) +
     line('scale', 'Current weight', currentWeight) +
     line('down', 'Weight to lose', weight) +
     (symptomStr ? line('alert', 'Symptoms', symptomStr) : '');

   document.getElementById('projection-content').innerHTML =
     `<span class="projection-number">15–25 lbs in the first 30 days</span>
<div class="projection-body">That's just month one. Women with your profile and commitment to the full 6-month treatment have lost 50–60+ lbs — and kept it off for good.</div>`;
 }

 /* ---------- Depois do quiz: esconde o quiz e mostra o restante da página ---------- */
 function showAfterQuiz() {
   var quiz = document.getElementById('quiz');
   var afterQuiz = document.querySelector('.after-quiz');
   if (quiz) quiz.style.display = 'none';
   if (afterQuiz) {
     afterQuiz.style.display = 'block';
     if (window.jQuery) jQuery(window).trigger('resize'); // recalcula a altura dos banners
     afterQuiz.scrollIntoView({ behavior: 'smooth', block: 'start' });
   }
 }


$(function () {
  var d = new Date();

  // Preços: copia o template para os 3 lugares
  var tpl = document.getElementById('pricing-template');
  $('.js-pricing-slot').each(function () { this.appendChild(tpl.content.cloneNode(true)); });

  // Banners: deixa os 3 com a mesma altura (evita a página "pular" ao trocar de slide)
  function equalizeBanners() {
    var $banners = $('#ybBanners .yb-banner').css('min-height', '');
    var max = 0;
    $('#ybBanners .carousel-item').each(function () {
      var $it = $(this), hidden = !$it.hasClass('active');
      if (hidden) $it.css({ display: 'block', position: 'absolute', visibility: 'hidden', left: 0, top: 0, width: '100%' });
      max = Math.max(max, $it.find('.yb-banner').outerHeight());
      if (hidden) $it.css({ display: '', position: '', visibility: '', left: '', top: '', width: '' });
    });
    $banners.css('min-height', max + 'px');
  }
  var eqTimer;
  $(window).on('load', equalizeBanners).on('resize', function () { clearTimeout(eqTimer); eqTimer = setTimeout(equalizeBanners, 150); });
  equalizeBanners();

  // Acordeão (benefícios + FAQ)
  $(document).on('click', '.acc-q', function () {
    var $item = $(this).closest('.acc-item');
    $item.toggleClass('open').find('.acc-a').stop(true).slideToggle(200);
  });

  // Botão "Helpful" dos depoimentos
  $(document).on('click', '.js-helpful', function () { $(this).toggleClass('on'); });

  // Rolagem suave dos banners até os preços
  $(document).on('click', '.js-scroll', function (e) {
    var t = $($(this).attr('href'));
    if (t.length) { e.preventDefault(); $('html, body').animate({ scrollTop: t.offset().top - 10 }, 500); }
  });

  // Data atual no formato "November 3, 2026"
  $('.js-today').text(d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }));
  $('.js-year').text(d.getFullYear());

  // Compartilhar
  var url = encodeURIComponent(window.location.href);
  var links = {
    x: 'https://twitter.com/intent/tweet?url=' + url,
    fb: 'https://www.facebook.com/sharer/sharer.php?u=' + url,
    in: 'https://www.linkedin.com/sharing/share-offsite/?url=' + url
  };
  $('.js-share').on('click', function (e) {
    e.preventDefault();
    window.open(links[$(this).data('net')], '_blank', 'width=600,height=500');
  });
  $('.js-copy').on('click', function (e) {
    e.preventDefault();
    try { navigator.clipboard.writeText(window.location.href); } catch (err) { }
    $('.copy-toast').fadeIn(150).delay(1400).fadeOut(250);
  });

  // Newsletter: envia o e-mail para contact@yoburn.com (FormSubmit)
  $('.js-newsletter').on('submit', function (e) {
    e.preventDefault();
    var $form = $(this);
    var $btn = $form.find('button[type="submit"]').prop('disabled', true);
    var done = function () { $form.fadeOut(150, function () { $('.nl-thanks').fadeIn(200); }); };
    $.ajax({
      url: 'https://formsubmit.co/ajax/contact@yoburn.com',
      method: 'POST',
      dataType: 'json',
      data: {
        email: $form.find('input[name="email"]').val(),
        _subject: 'Nova inscrição Subscribe - yoburn.com',
        _template: 'table',
        _captcha: 'false',
        _replyto: $form.find('input[name="email"]').val(),
        pagina: window.location.href
      }
    }).done(done).fail(function () {
      $btn.prop('disabled', false);
      alert('Não foi possível enviar. Tente novamente.');
    });
  });
});


// Tempo do vídeo para exibir os botões: 44 minutos e 32 segundos.
const delaySeconds = 2672;
$(function () {
  const player = document.querySelector('#vid-6b276d512d8f6cd01c3de0bf');
  if (!player) return;
  player.addEventListener('player:ready', function () {
    player.displayHiddenElements(delaySeconds, ['.esconder'], { persist: true });
  });
  const script = document.createElement('script');
  script.src = 'https://scripts.converteai.net/6e3ae2f6-ad64-483b-9bc5-bafc50ec8005/players/6b276d512d8f6cd01c3de0bf/v4/player.js';
  script.async = true;
  document.head.appendChild(script);
});
