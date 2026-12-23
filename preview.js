/* 개통하는 언니 · 0.5초 탐색형 시안 (2026-12-23)
   히어로 2선택 질문박스: [네, 있어요] → 즉시 결과 / [아뇨, 없어요] → 즉시 결과 */
(function () {
  'use strict';
  var root = document.querySelector('[data-pn-q]');
  if (!root) return;

  var form = root.querySelector('[data-pn-form]');
  var result = root.querySelector('[data-pn-result]');
  var panels = root.querySelectorAll('[data-pn-panel]');
  var answers = root.querySelectorAll('[data-pn-answer]');
  var back = root.querySelector('[data-pn-back]');

  function show(key) {
    form.hidden = true;
    result.hidden = false;
    for (var i = 0; i < panels.length; i++) {
      panels[i].hidden = panels[i].getAttribute('data-pn-panel') !== key;
    }
    for (var j = 0; j < answers.length; j++) {
      answers[j].setAttribute('aria-pressed', answers[j].getAttribute('data-pn-answer') === key ? 'true' : 'false');
    }
    root.setAttribute('data-pn-state', key);
  }

  function reset() {
    form.hidden = false;
    result.hidden = true;
    for (var i = 0; i < panels.length; i++) panels[i].hidden = true;
    for (var j = 0; j < answers.length; j++) answers[j].setAttribute('aria-pressed', 'false');
    root.removeAttribute('data-pn-state');
    var first = answers[0];
    if (first && first.focus) first.focus();
  }

  for (var i = 0; i < answers.length; i++) {
    answers[i].addEventListener('click', function () {
      show(this.getAttribute('data-pn-answer'));
    });
  }
  if (back) back.addEventListener('click', reset);
})();

/* 개통언니 추천 배너 캐러셀 (2026-12-23)
   5초 자동 넘김 · ‹ 1/4 › 일시정지(||) · 터치 스와이프 · 좌우 키 · reduced-motion 정지 */
(function () {
  'use strict';
  var root = document.querySelector('[data-pn-bnr]');
  if (!root) return;

  var track = root.querySelector('[data-pn-bnr-track]');
  var view = root.querySelector('[data-pn-bnr-view]');
  var slides = Array.prototype.slice.call(root.querySelectorAll('[data-pn-bnr-slide]'));
  var note = root.querySelector('[data-pn-bnr-note]');
  var count = root.querySelector('[data-pn-bnr-count]');
  var prevBtn = root.querySelector('[data-pn-bnr-prev]');
  var nextBtn = root.querySelector('[data-pn-bnr-next]');
  var pauseBtn = root.querySelector('[data-pn-bnr-pause]');
  var N = slides.length;
  if (!N || !track) return;

  var notes = slides.map(function (s) { return s.getAttribute('data-pn-note') || ''; });
  var DELAY = 5000;
  var i = 0, timer = null, userPaused = false, focusIn = false;
  var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  function paint() {
    track.style.transform = 'translate3d(' + (-100 * i) + '%,0,0)';
    for (var k = 0; k < N; k++) {
      var on = k === i;
      slides[k].setAttribute('aria-hidden', on ? 'false' : 'true');
      var a = slides[k].querySelector('a');
      if (a) { if (on) a.removeAttribute('tabindex'); else a.setAttribute('tabindex', '-1'); }
    }
    if (count) count.textContent = (i + 1) + ' / ' + N;
    if (note && notes[i]) note.textContent = notes[i];
  }
  function stop() { if (timer) { clearInterval(timer); timer = null; } }
  function start() {
    stop();
    if (reduce || userPaused || focusIn || document.hidden) return;
    timer = setInterval(function () { i = (i + 1) % N; paint(); }, DELAY);
  }
  function go(n) { i = ((n % N) + N) % N; paint(); start(); }

  if (prevBtn) prevBtn.addEventListener('click', function () { go(i - 1); });
  if (nextBtn) nextBtn.addEventListener('click', function () { go(i + 1); });
  if (pauseBtn) pauseBtn.addEventListener('click', function () {
    userPaused = !userPaused;
    pauseBtn.setAttribute('aria-pressed', userPaused ? 'true' : 'false');
    pauseBtn.setAttribute('aria-label', userPaused ? '자동 넘김 다시 재생' : '자동 넘김 일시정지');
    if (userPaused) stop(); else start();
  });

  root.addEventListener('focusin', function (e) {
    // 키보드 탐색(:focus-visible)일 때만 자동 넘김을 멈춤 — 마우스 클릭 후에는 계속 넘어감
    var kb = false;
    try { kb = !!(e.target && e.target.matches && e.target.matches(':focus-visible')); } catch (err) { kb = false; }
    if (kb) { focusIn = true; stop(); }
  });
  root.addEventListener('focusout', function () { focusIn = false; start(); });
  document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); else start(); });

  if (view) {
    var sx = 0, sy = 0, swiping = false;
    view.addEventListener('touchstart', function (e) {
      if (e.touches.length !== 1) return;
      sx = e.touches[0].clientX; sy = e.touches[0].clientY; swiping = true;
    }, { passive: true });
    view.addEventListener('touchend', function (e) {
      if (!swiping) return; swiping = false;
      var t = e.changedTouches[0];
      var dx = t.clientX - sx, dy = t.clientY - sy;
      if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.3) go(dx < 0 ? i + 1 : i - 1);
    }, { passive: true });
  }

  root.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(i - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); go(i + 1); }
  });

  paint();
  start();
})();
