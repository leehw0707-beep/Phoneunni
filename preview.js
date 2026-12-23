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
