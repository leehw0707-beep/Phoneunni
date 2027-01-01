/* =========================================================
   개통하는 언니 — interactions
   ========================================================= */
/* 2027-01-01 유입 꼬리표 — /inflow-tag.js (window.InflowTag) 가 문자·예약 본문 첫 줄에
   [개통언니 · 언어 · 페이지] 를 붙인다. 스크립트가 없으면 원문 그대로 통과. */
function inflowTag(text) { return window.InflowTag ? window.InflowTag.apply(text) : text; }
(function () {
  'use strict';

  /* ---------- header state ---------- */
  var header = document.getElementById('siteHeader');
  var mobileBar = document.getElementById('mobileBar');

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle('is-scrolled', y > 8);
    if (mobileBar) mobileBar.classList.toggle('is-visible', y > 260);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- reveal on scroll ---------- */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- tabs (usim + plans) ---------- */
  document.querySelectorAll('[role="tablist"]').forEach(function (list) {
    var tabs = Array.prototype.slice.call(list.querySelectorAll('[role="tab"]'));

    function activate(tab) {
      tabs.forEach(function (t) {
        var selected = t === tab;
        t.classList.toggle('is-active', selected);
        t.setAttribute('aria-selected', selected ? 'true' : 'false');
        t.setAttribute('tabindex', selected ? '0' : '-1');

        var panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) {
          panel.hidden = !selected;
          panel.classList.toggle('is-active', selected);
        }
      });
    }

    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () { activate(tab); });
      tab.addEventListener('keydown', function (e) {
        var next = null;
        if (e.key === 'ArrowRight') next = tabs[(i + 1) % tabs.length];
        if (e.key === 'ArrowLeft') next = tabs[(i - 1 + tabs.length) % tabs.length];
        if (e.key === 'Home') next = tabs[0];
        if (e.key === 'End') next = tabs[tabs.length - 1];
        if (next) { e.preventDefault(); next.focus(); activate(next); }
      });
    });
  });

  /* ---------- 30-second pre-check ---------- */
  var form = document.getElementById('checkForm');
  if (form) {
    var inputs = Array.prototype.slice.call(form.querySelectorAll('input[data-check]'));
    var ring = document.getElementById('ring');
    var ringNum = document.getElementById('ringNum');
    var label = document.getElementById('resultLabel');
    var title = document.getElementById('resultTitle');
    var desc = document.getElementById('resultDesc');
    var list = document.getElementById('resultList');
    var cta = document.getElementById('resultCta');
    var card = document.getElementById('resultCard');

    var KAKAO = 'https://pf.kakao.com/_gTDxmX/chat';
    var OPEN = 'https://www.n-telecom.co.kr/phoneunni';
    var MSAFER = 'https://www.msafer.or.kr';

    var ITEMS = {
      id: {
        label: '신분증 원본',
        hint: '실물 주민등록증이나 운전면허증을 준비하세요. 사본·캡처는 인정되지 않아요.'
      },
      auth: {
        label: '간편인증서',
        hint: '카카오·토스·PASS·KB국민·신한 중 1개와 안면인증용 카메라가 필요해요.'
      },
      usim: {
        label: '호환 유심',
        hint: 'KT망은 KT 바로유심, LG망은 모두의 원칩(각 8,800원)을 준비하세요.'
      },
      msafer: {
        label: '가입제한 해제',
        hint: '엠세이퍼에 가입제한이 있으면 09:00~22:00에 본인이 먼저 해제해야 해요.'
      }
    };

    /* the single missing item when 3 of 4 are ready */
    var ALMOST = {
      id: '실물 신분증만 준비되면 바로 접수할 수 있어요. 사본이나 사진은 인정되지 않아요.',
      auth: '본인 명의 간편인증서 1개만 있으면 돼요. 없으면 가까운 지점으로 연결해 드릴게요.',
      usim: '호환 유심만 사 오면 끝이에요. KT망은 바로유심, LG망은 모두의 원칩이에요.',
      msafer: '엠세이퍼 가입제한만 먼저 해제하면 돼요. 본인만 해제할 수 있고 09:00~22:00에 가능해요.'
    };

    function checkedKeys() {
      return inputs.filter(function (i) { return i.checked; })
        .map(function (i) { return i.getAttribute('data-check'); });
    }

    function missingKeys() {
      return inputs.filter(function (i) { return !i.checked; })
        .map(function (i) { return i.getAttribute('data-check'); });
    }

    function setCta(text, href, blank) {
      cta.textContent = text;
      cta.setAttribute('href', href);
      if (blank) {
        cta.setAttribute('target', '_blank');
        cta.setAttribute('rel', 'noopener');
      } else {
        cta.removeAttribute('target');
        cta.removeAttribute('rel');
      }
    }

    function render() {
      var done = checkedKeys();
      var missing = missingKeys();
      var n = done.length;
      var pct = Math.round((n / 4) * 100);

      ring.style.setProperty('--p', pct);
      ringNum.textContent = String(n);
      card.classList.toggle('is-ready', n === 4);

      if (n === 4) {
        label.textContent = '개통 가능';
        title.textContent = '지금 바로 셀프개통 가능해요';
        desc.textContent = '4가지가 모두 준비됐어요. 개통 페이지에서 망(KT/LG)과 신규·번호이동만 맞춰 접수하세요.';
        list.innerHTML =
          '<li>유심은 <b>개통 완료 확인 후</b>에 꽂고 2~3번 재부팅하세요.</li>' +
          '<li><b>당일 안에 첫 충전</b>을 마쳐야 정지되지 않아요.</li>';
        setCta('비대면 개통 페이지로 이동', OPEN, true);
        return;
      }

      label.textContent = n === 0 ? '준비 시작' : '준비 중';

      if (n === 0) {
        title.textContent = '준비물부터 하나씩 볼까요?';
        desc.textContent = '준비된 항목만 눌러 주세요. 4개가 모두 채워지면 개통 페이지로 바로 넘어갈 수 있어요.';
      } else if (n === 3) {
        title.textContent = '거의 다 왔어요!';
        desc.textContent = ALMOST[missing[0]] || '한 가지만 더 준비하면 바로 접수할 수 있어요.';
      } else if (n === 2) {
        title.textContent = '절반 넘었어요';
        desc.textContent = '남은 항목을 채우면 셀프개통까지 5분이면 충분해요. 순서가 헷갈리면 카톡으로 상황만 알려주세요.';
      } else {
        title.textContent = '한 가지는 준비됐네요';
        desc.textContent = '나머지 준비물을 하나씩 채워보세요. 무엇부터 해야 할지 모르겠으면 카톡이 빨라요.';
      }

      list.innerHTML = missing.slice(0, 2).map(function (key) {
        return '<li><span><b>' + ITEMS[key].label + '</b> — ' + ITEMS[key].hint + '</span></li>';
      }).join('');

      if (n === 3 && missing[0] === 'usim') {
        setCta('유심 구매처·번호 입력 팁 보기', '#usim', false);
      } else if (n === 3 && missing[0] === 'msafer') {
        setCta('엠세이퍼에서 가입제한 확인하기', MSAFER, true);
      } else {
        setCta('카톡으로 상황 먼저 확인하기', KAKAO, true);
      }
    }

    inputs.forEach(function (input) {
      input.addEventListener('change', render);
    });
    render();
  }

  /* ---------- FAQ accordion ---------- */
  var accordion = document.getElementById('accordion');
  if (accordion) {
    var buttons = Array.prototype.slice.call(accordion.querySelectorAll('.acc-btn'));

    function close(btn) {
      var panel = document.getElementById(btn.getAttribute('aria-controls'));
      btn.setAttribute('aria-expanded', 'false');
      btn.parentElement.classList.remove('is-open');
      if (panel) panel.hidden = true;
    }

    function open(btn) {
      var panel = document.getElementById(btn.getAttribute('aria-controls'));
      btn.setAttribute('aria-expanded', 'true');
      btn.parentElement.classList.add('is-open');
      if (panel) panel.hidden = false;
    }

    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var isOpen = btn.getAttribute('aria-expanded') === 'true';
        buttons.forEach(close);
        if (!isOpen) open(btn);
      });
    });
  }

  /* ---------- 10초 개통 자가진단기 (index + 거점 지역) ---------- */
  (function initDiag() {
    var diags = document.querySelectorAll('[data-diag]');
    if (!diags.length) return;

    var KAKAO_D = 'https://pf.kakao.com/_gTDxmX/chat';
    var OPEN_D = 'https://www.n-telecom.co.kr/phoneunni';
    var MSAFER_D = 'https://www.msafer.or.kr';
    var SMS_DEFAULT = 'sms:01056254465?body=' + encodeURIComponent(
      inflowTag('[개통언니 개통·상담 예약]\n이름:\n문의 내용(신규/번호이동/미납·정지):\n희망 시간:')
    );

    var B = {
      open: { label: '셀프개통 바로가기', href: OPEN_D, blank: true, style: 'navy' },
      sms: { label: '문자 10초 예약', href: SMS_DEFAULT, blank: false, style: 'primary' },
      smsO: { label: '문자 10초 예약', href: SMS_DEFAULT, blank: false, style: 'outline' },
      kakao: { label: '카톡 1분 상담', href: KAKAO_D, blank: true, style: 'outline' },
      kakaoP: { label: '카톡으로 발급 안내 받기', href: KAKAO_D, blank: true, style: 'primary' },
      msafer: { label: '엠세이퍼 안내', href: MSAFER_D, blank: true, style: 'primary' }
    };

    /* 준비물 안내 */
    function certFirst() {
      return {
        verdict: '조건부 가능', cls: 'v-cond',
        title: '간편인증서 1개만 있으면 셀프개통돼요',
        desc: '비대면 개통은 본인 명의 간편인증서와 안면인증으로 본인확인을 해요. 카카오·토스·PASS·KB국민·신한 중 1개를 3~5분이면 발급할 수 있어요.',
        why: [
          '발급: 카카오톡 인증서 · 토스 · PASS · KB국민 · 신한 앱',
          '발급하고 나면 셀프개통 화면에서 5분이면 접수돼요.',
          '인증이 계속 막히면 <b>오류 문구를 그대로</b> 문자로 보내주세요. 화면마다 원인이 달라요.'
        ],
        actions: [B.kakaoP, B.smsO]
      };
    }

    function judge(a) {
      var st = a.state;
      var keep = a.keep;
      var prep = a.prep;
      var cert = prep === 'both' || prep === 'cert';
      var usim = prep === 'both' || prep === 'usim';

      if (st === 'msafer') {
        return {
          verdict: '해제 먼저', cls: 'v-cond',
          title: '가입제한을 먼저 풀어야 접수돼요',
          desc: '가입제한이 걸린 상태에서는 셀프개통 본인확인 단계가 막혀요. 해제는 본인만 할 수 있고 09:00~22:00에 가능해요.',
          why: [
            '해제는 엠세이퍼(msafer.or.kr) · PASS 앱 · 카카오뱅크 앱 세 곳에서 할 수 있어요.',
            '해제하고 다시 접수하면 돼요. 반영까지 시간이 조금 걸릴 수 있어요.',
            keep === 'keep'
              ? '번호를 살리려면 가입제한과 함께 <b>미납 여부</b>도 확인해야 해요.'
              : '새 번호 신규개통은 해제한 뒤 바로 접수할 수 있어요.'
          ],
          actions: [B.msafer, B.smsO, B.kakao]
        };
      }

      if (st === 'unpaid' && keep === 'keep') {
        return {
          verdict: '조건부 가능', cls: 'v-cond',
          title: '번호를 살리려면 미납 완납이 먼저예요',
          desc: '미납이 남은 번호는 그대로는 번호이동이 안 돼요. 기존 회선을 먼저 해지하면 되돌릴 수 없는 경우가 있으니, 해지는 제일 마지막에 하세요.',
          why: [
            '미납 완납 → 이동 가능 여부 확인 → 접수 순서로 가요.',
            '번호이동 접수는 <b>월~토 10:00~19:50</b>이고, 일요일·명절 당일은 안 돼요.',
            '완납이 어려우면 새 번호 선불개통으로 방향을 바꿀 수 있어요.'
          ],
          actions: [B.sms, B.kakao]
        };
      }

      if (st === 'unknown') {
        return {
          verdict: '확인 필요', cls: 'v-check',
          title: '세 가지만 확인하면 판정이 끝나요',
          desc: '미납과 가입제한은 앱에서 바로 확인할 수 있어요. 확인한 결과를 문자로 보내주시면 가능한 방법을 정리해 회신드려요.',
          why: [
            '미납: 쓰던 통신사 앱의 요금 조회에서 확인해요.',
            '가입제한: 엠세이퍼에서 <b>09:00~22:00</b>에 확인하고 바로 해제할 수 있어요.',
            '간편인증서: 카카오·토스·PASS·KB국민·신한 앱에서 3~5분이면 발급돼요.'
          ],
          actions: [B.msafer, B.smsO, B.kakao]
        };
      }

      if (!cert) return certFirst();

      if (keep === 'keep') {
        return {
          verdict: '셀프개통 가능', cls: 'v-go',
          title: usim
            ? '번호는 그대로, 요금만 낮추는 번호이동이 가능해요'
            : '번호이동 가능해요 — 유심만 사 오면 돼요',
          desc: '기존 회선을 먼저 해지하지 마세요. 번호이동 접수는 월~토 10:00~19:50이고, 일요일·명절 당일은 접수되지 않아요.',
          why: [
            '접수 전까지 기존 회선은 <b>그대로 두는 것</b>이 안전해요.',
            '번호이동 사전동의 문자를 받았다면 내용과 유효기간을 확인하세요.',
            usim
              ? '개통 완료를 확인한 뒤 기존 회선을 정리하면 돼요.'
              : '유심: KT망은 <b>KT 바로유심</b>, LG망은 <b>모두의 원칩</b> (각 8,800원)'
          ],
          actions: [B.sms, B.open]
        };
      }

      return {
        verdict: '셀프개통 가능', cls: 'v-go',
        title: usim
          ? '지금 바로 10분 안에 셀프개통할 수 있어요'
          : '새 번호 개통 가능해요 — 유심만 사 오면 돼요',
        desc: st === 'unpaid'
          ? '선불폰은 요금을 먼저 충전하는 방식이라 후불 심사와 확인 기준이 달라요. 타사 미납·정지 상태에서도 본인 명의 새 번호 신규개통이 되는 경우가 많아요.'
          : '본인 명의 간편인증서가 있고 가입제한도 없다면, 유심만 준비됐을 때 비대면 셀프개통으로 끝나요.',
        why: [
          '앤텔레콤 자사 미납, 명의도용 가입제한, 최근 180일 안 3회선 초과는 제한될 수 있어요.',
          '신규 접수는 <b>매일 08:00~21:50</b>이에요.',
          usim
            ? '개통 확인 → 유심 장착 → 재부팅 2~3회 → 당일 첫 충전 순서로 하세요.'
            : '유심은 <b>개통 완료를 확인한 뒤</b> 꽂고, 당일 안에 첫 충전을 마치세요.'
        ],
        actions: [B.sms, B.open]
      };
    }


    Array.prototype.forEach.call(diags, function (diag) {
      var steps = Array.prototype.slice.call(diag.querySelectorAll('.diag-step'));
      var result = diag.querySelector('.diag-result');
      var bars = Array.prototype.slice.call(diag.querySelectorAll('.diag-bars i'));
      var counter = diag.querySelector('.diag-count');
      var smsHref = diag.getAttribute('data-sms') || SMS_DEFAULT;
      var answers = {};
      var idx = 0;

      function paintBars() {
        bars.forEach(function (bar, i) { bar.classList.toggle('on', i <= idx); });
        if (counter) counter.textContent = idx < steps.length ? (idx + 1) + ' / ' + steps.length : '결과';
      }

      function showStep(n) {
        idx = n;
        steps.forEach(function (step, i) { step.hidden = i !== n; });
        result.hidden = true;
        paintBars();
      }

      function smsFor(btn) {
        if (btn.href !== SMS_DEFAULT) return btn;
        var copy = {};
        for (var k in btn) if (Object.prototype.hasOwnProperty.call(btn, k)) copy[k] = btn[k];
        copy.href = smsHref;
        return copy;
      }

      function showResult() {
        var out = judge({ state: answers.state, keep: answers.keep, prep: answers.prep });
        steps.forEach(function (step) { step.hidden = true; });
        result.innerHTML = '';
        result.hidden = false;

        var badge = document.createElement('span');
        badge.className = 'diag-verdict ' + out.cls;
        badge.textContent = out.verdict;

        var title = document.createElement('h3');
        title.tabIndex = -1;
        title.textContent = out.title;

        var desc = document.createElement('p');
        desc.className = 'diag-desc';
        desc.textContent = out.desc;

        var list = document.createElement('ul');
        list.className = 'diag-why';
        out.why.forEach(function (line) {
          var li = document.createElement('li');
          li.innerHTML = line;
          list.appendChild(li);
        });

        var actions = document.createElement('div');
        actions.className = 'diag-actions';
        out.actions.forEach(function (btn) {
          btn = smsFor(btn);
          var a = document.createElement('a');
          a.className = 'btn ' + (btn.style === 'outline' ? 'btn-outline' : btn.style === 'navy' ? 'btn-navy' : 'btn-primary');
          a.href = btn.href;
          a.textContent = btn.label;
          if (btn.blank) {
            a.target = '_blank';
            a.rel = 'noopener';
          }
          actions.appendChild(a);
        });

        var reset = document.createElement('button');
        reset.type = 'button';
        reset.className = 'diag-reset';
        reset.textContent = '다시 진단하기';
        reset.addEventListener('click', function () {
          answers = {};
          result.innerHTML = '';
          showStep(0);
          var first = steps[0].querySelector('.diag-opt');
          if (first) first.focus({ preventScroll: true });
        });

        result.appendChild(badge);
        result.appendChild(title);
        result.appendChild(desc);
        result.appendChild(list);
        result.appendChild(actions);
        result.appendChild(reset);

        paintBars();
        if (counter) counter.textContent = '결과';
        title.focus({ preventScroll: true });
      }

      Array.prototype.forEach.call(diag.querySelectorAll('.diag-opt'), function (opt) {
        opt.addEventListener('click', function () {
          var q = opt.getAttribute('data-q');
          var stepIndex = steps.indexOf(opt.closest('.diag-step'));
          answers[q] = opt.getAttribute('data-v');
          opt.parentElement.querySelectorAll('.diag-opt').forEach(function (o) {
            o.classList.toggle('is-picked', o === opt);
          });

          if (stepIndex === steps.length - 1) {
            showResult();
            return;
          }
          showStep(stepIndex + 1);
        });
      });

      Array.prototype.forEach.call(diag.querySelectorAll('[data-back]'), function (back) {
        back.addEventListener('click', function () {
          var stepIndex = steps.indexOf(back.closest('.diag-step'));
          showStep(Math.max(0, stepIndex - 1));
        });
      });

      showStep(0);
    });
  })();

  /* ---------- 개통 자격진단 신청 폼 (index #apply) ---------- */
  (function initApply() {
    var form = document.getElementById('applyForm');
    if (!form) return;

    var SMS_BASE = 'sms:01056254465?body=';
    var preview = document.getElementById('applyPreview');
    var copyBtn = document.getElementById('applyCopy');
    var copyState = document.getElementById('applyCopyState');
    var smsLinks = document.querySelectorAll('[data-apply-sms]');
    var planBox = document.getElementById('applyPlan');
    var planNameEl = document.getElementById('applyPlanName');
    var planClear = document.getElementById('applyPlanClear');
    var planValue = '';

    function fieldValue(key) {
      var el = form.querySelector('[data-apply="' + key + '"]');
      return el ? String(el.value || '').trim() : '';
    }

    function timeValue() {
      var picked = form.querySelector('input[name="aptime"]:checked');
      return picked ? picked.value : '';
    }

    function buildBody() {
      return inflowTag([
        '[개통언니 개통 자격진단]',
        '이름: ' + fieldValue('name'),
        '지역: ' + fieldValue('area'),
        '희망 요금제: ' + planValue,
        '현재 통신사: ' + fieldValue('telco'),
        '간편인증서: ' + fieldValue('cert'),
        '엠세이퍼 가입제한: ' + fieldValue('msafer'),
        '미납·스패머: ' + fieldValue('unpaid'),
        '희망 시간: ' + timeValue()
      ].join('\n'));
    }

    function render() {
      var body = buildBody();
      var href = SMS_BASE + encodeURIComponent(body);
      Array.prototype.forEach.call(smsLinks, function (a) { a.setAttribute('href', href); });
      if (preview) preview.textContent = body;
    }

    form.addEventListener('input', render);
    form.addEventListener('change', render);
    render();

    /* ---- 개인정보 수집·이용 안내 동의 (2026-12-18) ---- */
    var consentEl = document.getElementById('apConsent');
    var consentBox = document.getElementById('applyConsentBox');
    var consentMsg = document.getElementById('apConsentMsg');

    function ensureConsent() {
      if (!consentEl) return true;
      if (consentEl.checked) return true;
      if (consentMsg) consentMsg.hidden = false;
      if (consentBox) {
        consentBox.classList.add('is-warn');
        if (consentBox.scrollIntoView) {
          try { consentBox.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) {}
        }
      }
      try { consentEl.focus({ preventScroll: true }); } catch (e) { consentEl.focus(); }
      return false;
    }

    if (consentEl) {
      consentEl.addEventListener('change', function () {
        if (consentEl.checked) {
          if (consentMsg) consentMsg.hidden = true;
          if (consentBox) consentBox.classList.remove('is-warn');
        }
      });
    }
    Array.prototype.forEach.call(smsLinks, function (a) {
      a.addEventListener('click', function (e) {
        if (!ensureConsent()) e.preventDefault();
      });
    });

    /* ---------- /plans 에서 넘어온 요금제 이름을 문자 본문에 넣습니다 (#apply?plan=…) ---------- */
    function setPlan(name) {
      planValue = String(name || '').replace(/\s+/g, ' ').trim().slice(0, 60);
      if (planNameEl) planNameEl.textContent = planValue;
      if (planBox) planBox.hidden = !planValue;
      render();
    }

    function planFromUrl() {
      var raw = '';
      var hash = String(location.hash || '').replace(/^#/, '');
      var qs = hash.indexOf('?') > -1 ? hash.slice(hash.indexOf('?') + 1) : '';
      if (!qs && location.search) qs = location.search.replace(/^\?/, '');
      if (!qs) return '';
      qs.split('&').forEach(function (pair) {
        var kv = pair.split('=');
        if (kv[0] === 'plan') {
          try { raw = decodeURIComponent((kv[1] || '').replace(/\+/g, ' ')); } catch (e) { raw = kv[1] || ''; }
        }
      });
      return raw;
    }

    var incoming = planFromUrl();
    if (incoming) {
      setPlan(incoming);
      var target = document.getElementById('apply');
      if (target) {
        window.setTimeout(function () {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 120);
      }
    }

    if (planClear) {
      planClear.addEventListener('click', function () {
        setPlan('');
        var name = document.getElementById('apName');
        if (name) name.focus();
      });
    }

    if (copyBtn) {
      function say(msg, ok) {
        if (!copyState) return;
        copyState.textContent = msg;
        copyState.classList.toggle('is-ok', !!ok);
      }

      function legacyCopy(text) {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', 'readonly');
        ta.style.position = 'fixed';
        ta.style.top = '-1000px';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        var ok = false;
        try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
        document.body.removeChild(ta);
        return ok;
      }

      copyBtn.addEventListener('click', function () {
        if (!ensureConsent()) { say('개인정보 수집·이용 안내에 먼저 체크해 주세요.', false); return; }
        var text = buildBody();
        var done = function () {
          say('복사했어요. 문자나 카톡에 붙여넣으면 돼요.', true);
          window.setTimeout(function () {
            say('비어 있는 칸은 그대로 두셔도 돼요. 문자에서 채워 보내시면 됩니다.', false);
          }, 3200);
        };
        var fail = function () {
          if (legacyCopy(text)) {
            done();
          } else {
            say('복사가 안 됐어요. 오른쪽 요약을 길게 눌러 직접 복사해 주세요.', false);
          }
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done, fail);
        } else {
          fail();
        }
      });
    }
  })();

  /* ---------- 파트너 예상 수입 시뮬레이터 (partner #sim) ---------- */
  (function initSim() {
    var count = document.getElementById('simCount');
    if (!count) return;

    var charge = document.getElementById('simCharge');
    var rate = document.getElementById('simRate');
    var keep = document.getElementById('simKeep');
    var outCount = document.getElementById('simCountOut');
    var outCharge = document.getElementById('simChargeOut');
    var outRate = document.getElementById('simRateOut');
    var outKeep = document.getElementById('simKeepOut');
    var big = document.getElementById('simBig');
    var sub = document.getElementById('simSub');
    var payback = document.getElementById('simPayback');
    var rows = document.getElementById('simRows');
    var bars = document.getElementById('simBars');

    var MONTHS = [1, 12, 24, 36];
    var ENTRY = 1160000;      /* 초기 진입 116만 원 */
    var HORIZON = 60;         /* 회수 시점 탐색 상한 */

    function won(n) {
      return Math.round(n).toLocaleString('ko-KR');
    }

    function manwon(n) {
      var v = n / 10000;
      return (v >= 100 ? Math.round(v) : Math.round(v * 10) / 10) + '만';
    }

    function pctText(el) {
      var v = Number(el.value);
      return (v % 1 === 0 ? v : v.toFixed(1)) + '%';
    }

    function paint(el) {
      var min = Number(el.min) || 0;
      var max = Number(el.max) || 100;
      var pct = ((Number(el.value) - min) / (max - min)) * 100;
      el.style.setProperty('--p', Math.max(0, Math.min(100, pct)) + '%');
    }

    /* 월마다 같은 건수가 새로 들어오고, 지난 달 회선은 유지율만큼 남는다 */
    function simulate(n, c, r, k) {
      var lines = 0;
      var cum = 0;
      var series = {};
      var recover = 0;
      var recoverCum = 0;
      for (var m = 1; m <= HORIZON; m++) {
        lines = n + lines * k;
        var income = lines * c * r;
        cum += income;
        if (!recover && cum >= ENTRY) { recover = m; recoverCum = cum; }
        if (MONTHS.indexOf(m) !== -1) series[m] = { m: m, lines: lines, income: income, cum: cum };
      }
      return { series: series, recover: recover, recoverCum: recoverCum, total: cum };
    }

    function render() {
      var n = Number(count.value);
      var c = Number(charge.value);
      var r = Number(rate.value) / 100;
      var k = Number(keep.value) / 100;
      var monthlyCharge = n * c;

      if (outCount) outCount.textContent = n + '건';
      if (outCharge) outCharge.textContent = won(c) + '원';
      if (outRate) outRate.textContent = pctText(rate);
      if (outKeep) outKeep.textContent = pctText(keep);

      var sim = simulate(n, c, r, k);
      var data = MONTHS.map(function (m) { return sim.series[m]; });
      var at12 = data[1];

      if (big) big.textContent = won(at12.income);
      if (sub) {
        sub.textContent = '매월 ' + n + '건 × ' + won(c) + '원 = 월 충전 ' + won(monthlyCharge) +
          '원 → 정산율 ' + pctText(rate) + ' · 유지율 ' + pctText(keep) + ' 가정 · 36개월 누적 ' +
          won(data[3].cum) + '원';
      }

      if (payback) {
        if (sim.recover) {
          payback.innerHTML = '초기 진입 116만 원은 <b>' + sim.recover + '개월차</b>에 회수되는 계산이에요 (그 달 누적 ' +
            won(sim.recoverCum) + '원)';
        } else {
          payback.innerHTML = '이 조건이면 <b>60개월 안에 116만 원을 회수하기 어려워요</b>. 건수나 충전액을 올려 보세요.';
        }
      }

      if (rows) {
        rows.innerHTML = data.map(function (d) {
          return '<tr><th scope="row">' + d.m + '개월</th><td>' + won(d.lines) + '회선</td><td>' +
            won(d.income) + '원</td><td>' + won(d.cum) + '원</td></tr>';
        }).join('');
      }

      if (bars) {
        var max = data[3].income || 1;
        bars.innerHTML = data.map(function (d) {
          var h = Math.max(3, (d.income / max) * 100);
          return '<li><span class="sim-bar-val">' + manwon(d.income) + '</span>' +
            '<span class="sim-bar-track"><i style="height:' + h.toFixed(1) + '%"></i></span>' +
            '<span class="sim-bar-label">' + d.m + '개월</span></li>';
        }).join('');
      }

      paint(count);
      paint(charge);
      paint(rate);
      paint(keep);
    }

    [count, charge, rate, keep].forEach(function (el) {
      if (!el) return;
      el.addEventListener('input', render);
      el.addEventListener('change', render);
    });
    render();
  })();
})();

/* =========================================================
   2026-12-18 추가 — /plans 요금제 3단 필터
   .plan-filter 의 [data-filter] 버튼 × #planGrid[data-net|data-pay|data-bucket]
   ========================================================= */
(function () {
  'use strict';

  var root = document.querySelector('.plan-filter');
  var grid = document.getElementById('planGrid');
  if (!root || !grid) return;

  var cards = Array.prototype.slice.call(grid.querySelectorAll('.plan-card'));
  var countEl = document.getElementById('planCount');
  var emptyEl = document.getElementById('planEmpty');
  var resetEl = document.getElementById('planReset');
  var groups = Array.prototype.slice.call(root.querySelectorAll('[data-filter]'));
  var state = { net: 'all', pay: 'all', bucket: 'all' };

  function render() {
    var shown = 0;
    cards.forEach(function (card) {
      var ok = (state.net === 'all' || card.dataset.net === state.net) &&
        (state.pay === 'all' || card.dataset.pay === state.pay) &&
        (state.bucket === 'all' || card.dataset.bucket === state.bucket);
      card.hidden = !ok;
      if (ok) shown++;
    });
    if (countEl) {
      countEl.innerHTML = '조건에 맞는 요금제 <b>' + shown + '</b>종 / 전체 ' + cards.length + '종';
    }
    if (emptyEl) emptyEl.hidden = shown !== 0;
  }

  groups.forEach(function (group) {
    var key = group.getAttribute('data-filter');
    var buttons = Array.prototype.slice.call(group.querySelectorAll('.fchip'));
    buttons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        state[key] = btn.getAttribute('data-value');
        buttons.forEach(function (b) {
          var on = b === btn;
          b.classList.toggle('is-on', on);
          b.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        render();
      });
    });
  });

  if (resetEl) {
    resetEl.addEventListener('click', function () {
      state = { net: 'all', pay: 'all', bucket: 'all' };
      groups.forEach(function (group) {
        Array.prototype.slice.call(group.querySelectorAll('.fchip')).forEach(function (b, i) {
          var on = b.getAttribute('data-value') === 'all';
          b.classList.toggle('is-on', on);
          b.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
      });
      render();
    });
  }

  render();
})();

/* =========================================================
   2026-12-18 추가 — /guide/errors 오류 검색 · 카테고리 탭
   ========================================================= */
(function () {
  'use strict';

  var grid = document.getElementById('ecGrid');
  if (!grid) return;

  var cards = Array.prototype.slice.call(grid.querySelectorAll('.ec-card'));
  var input = document.getElementById('ecQuery');
  var clearBtn = document.getElementById('ecClear');
  var countEl = document.getElementById('ecCount');
  var emptyEl = document.getElementById('ecEmpty');
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.etab'));
  var quicks = Array.prototype.slice.call(document.querySelectorAll('.eq'));
  var state = { cat: 'all', q: '' };

  function norm(s) {
    return String(s || '').toLowerCase().replace(/\s+/g, '');
  }

  function render() {
    var q = norm(state.q);
    var shown = 0;
    cards.forEach(function (card) {
      var catOk = state.cat === 'all' || card.getAttribute('data-cat') === state.cat;
      var qOk = !q || norm(card.getAttribute('data-search')).indexOf(q) > -1;
      var ok = catOk && qOk;
      card.hidden = !ok;
      if (ok) shown++;
    });
    if (countEl) {
      if (!q && state.cat === 'all') {
        countEl.hidden = true;
        countEl.innerHTML = '';
      } else {
        countEl.hidden = false;
        countEl.innerHTML = q
          ? '검색 결과 <b>' + shown + '</b>개'
          : '이 분류 <b>' + shown + '</b>개';
      }
    }
    if (emptyEl) emptyEl.hidden = shown !== 0;
    if (clearBtn) clearBtn.hidden = !state.q;
  }

  if (input) {
    input.addEventListener('input', function () {
      state.q = input.value;
      quicks.forEach(function (b) { b.classList.remove('is-on'); });
      render();
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', function () {
      state.q = '';
      if (input) { input.value = ''; input.focus(); }
      quicks.forEach(function (b) { b.classList.remove('is-on'); });
      render();
    });
  }

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      state.cat = tab.getAttribute('data-cat');
      tabs.forEach(function (t) {
        var on = t === tab;
        t.classList.toggle('is-on', on);
        t.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      render();
    });
  });

  quicks.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var q = btn.getAttribute('data-q');
      var same = btn.classList.contains('is-on');
      quicks.forEach(function (b) { b.classList.remove('is-on'); });
      if (same) {
        state.q = '';
        if (input) input.value = '';
      } else {
        btn.classList.add('is-on');
        state.q = q;
        if (input) input.value = q;
      }
      render();
    });
  });

  render();
})();

/* =========================================================
   2026-12-18 추가 — /dealers/sample 파트너 복제 데모
   이름·지역·번호를 넣으면 미리보기와 sms: 링크가 즉시 바뀝니다.
   입력값은 서버로 보내지 않습니다.
   ========================================================= */
(function () {
  'use strict';

  var root = document.querySelector('[data-dealer-demo]');
  if (!root) return;

  var nameEl = root.querySelector('[data-dl-name]');
  var regionEl = root.querySelector('[data-dl-region]');
  var phoneEl = root.querySelector('[data-dl-phone]');
  var brandEl = root.querySelector('[data-dl-brand]');
  var nameOuts = root.querySelectorAll('[data-dl-name-out], [data-dl-name-out2]');
  var regionOuts = root.querySelectorAll('[data-dl-region-out], [data-dl-region-out2]');
  var smsEl = root.querySelector('[data-dl-sms]');
  var fillBtn = root.querySelector('[data-dl-fill]');
  var resetBtn = root.querySelector('[data-dl-reset]');

  var DEFAULT_TEL = '01056254465';

  function clean(value, max) {
    return (value || '').replace(/\s+/g, ' ').trim().slice(0, max);
  }

  function digitsOf(value) {
    return (value || '').replace(/[^0-9]/g, '').slice(0, 11);
  }

  function brandOf(name) {
    if (!name) return '○○통신';
    return /(통신|텔레콤|모바일|폰)$/.test(name) ? name : name + '통신';
  }

  function render() {
    var name = clean(nameEl.value, 12);
    var region = clean(regionEl.value, 16);
    var tel = digitsOf(phoneEl.value);
    var useTel = tel.length >= 10 ? tel : DEFAULT_TEL;

    if (brandEl) brandEl.textContent = brandOf(name);

    Array.prototype.forEach.call(nameOuts, function (el) {
      el.textContent = name || '○○○';
    });
    Array.prototype.forEach.call(regionOuts, function (el) {
      el.textContent = region || '○○';
    });

    if (smsEl) {
      var body = inflowTag('[개통언니 개통예약]\n' +
        '지역:' + region + '\n' +
        '방식(셀프/방문):\n' +
        '통신망(KT/LG):');
      smsEl.setAttribute('href', 'sms:' + useTel + '?body=' + encodeURIComponent(body));
      smsEl.textContent = tel.length >= 10 ? '📱 문자로 개통예약' : '📱 문자로 개통예약 (번호 입력 전)';
    }
  }

  function formatPhone() {
    var d = digitsOf(phoneEl.value);
    if (d.length === 11) phoneEl.value = d.slice(0, 3) + '-' + d.slice(3, 7) + '-' + d.slice(7);
    else if (d.length === 10) phoneEl.value = d.slice(0, 3) + '-' + d.slice(3, 6) + '-' + d.slice(6);
  }

  [nameEl, regionEl, phoneEl].forEach(function (el) {
    el.addEventListener('input', render);
    el.addEventListener('change', render);
  });
  phoneEl.addEventListener('blur', function () {
    formatPhone();
    render();
  });

  if (fillBtn) {
    fillBtn.addEventListener('click', function () {
      nameEl.value = '행복';
      regionEl.value = '파주 금촌';
      phoneEl.value = '010-1234-5678';
      render();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      nameEl.value = '';
      regionEl.value = '';
      phoneEl.value = '';
      render();
    });
  }

  render();
})();

/* =========================================================
   2026-12-18 추가 — /guide/self-open 지금 접수 가능 여부
   기준: 신규 08:00~21:50 / 번호이동 월~토 10:00~19:50 (개통 화면 안내)
   ========================================================= */
(function () {
  'use strict';

  var card = document.querySelector('[data-open-clock]');
  if (!card) return;

  var stateEl = card.querySelector('[data-live-state]');
  var subEl = card.querySelector('[data-live-sub]');
  var newEl = document.getElementById('liveNew');
  var moveEl = document.getElementById('liveMove');

  var NEW_OPEN = 8 * 60;
  var NEW_CLOSE = 21 * 60 + 50;
  var MOVE_OPEN = 10 * 60;
  var MOVE_CLOSE = 19 * 60 + 50;

  function pad(n) {
    return (n < 10 ? '0' : '') + n;
  }

  function inRange(t, from, to) {
    return t >= from && t < to;
  }

  function setRow(li, ok, from, to) {
    if (!li) return;
    var strong = li.querySelector('strong');
    if (!strong) return;
    strong.textContent = pad(Math.floor(from / 60)) + ':' + pad(from % 60) +
      ' ~ ' + pad(Math.floor(to / 60)) + ':' + pad(to % 60);
    strong.classList.toggle('sg-ok', ok);
    strong.classList.toggle('sg-no', !ok);
  }

  function kstParts() {
    try {
      var fmt = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Seoul', hour12: false,
        weekday: 'short', hour: '2-digit', minute: '2-digit'
      });
      var bag = {};
      fmt.formatToParts(new Date()).forEach(function (part) {
        bag[part.type] = part.value;
      });
      var days = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
      var hour = parseInt(bag.hour, 10) % 24;
      return { t: hour * 60 + parseInt(bag.minute, 10), day: days[bag.weekday] };
    } catch (e) {
      var d = new Date();
      return { t: d.getHours() * 60 + d.getMinutes(), day: d.getDay() };
    }
  }

  function render() {
    var parts = kstParts();
    var t = parts.t;
    var day = parts.day;
    var okNew = inRange(t, NEW_OPEN, NEW_CLOSE);
    var okMove = inRange(t, MOVE_OPEN, MOVE_CLOSE) && day !== 0;

    setRow(newEl, okNew, NEW_OPEN, NEW_CLOSE);
    setRow(moveEl, okMove, MOVE_OPEN, MOVE_CLOSE);

    if (stateEl) {
      stateEl.textContent = (okNew || okMove) ? '지금 접수 가능' : '지금은 접수 시간 아님';
      stateEl.classList.toggle('is-closed', !(okNew || okMove));
    }

    if (subEl) {
      var msg;
      if (okNew && okMove) {
        msg = '지금 시각 기준 신규개통·번호이동 모두 접수 가능합니다.';
      } else if (okNew && day === 0) {
        msg = '일요일은 번호이동 접수가 없습니다. 지금은 신규개통만 접수됩니다.';
      } else if (okNew) {
        msg = '지금은 신규개통만 접수됩니다. 번호이동은 10:00부터 접수됩니다.';
      } else if (t < NEW_OPEN) {
        msg = '지금은 접수 시간이 아닙니다. 신규개통은 오늘 08:00부터 접수됩니다.';
      } else {
        msg = '지금은 접수 시간이 아닙니다. 신규개통은 내일 08:00부터 접수됩니다.';
      }
      subEl.textContent = msg + ' (한국 시간 기준 · 문자·카톡 상담은 시간과 상관없이 접수됩니다.)';
    }
  }

  render();
  window.setInterval(render, 30000);
})();

/* =========================================================
   FINAL UPGRADE 2026-12-18
   모바일 햄버거 메뉴 · 전국지점 검색/권역 탭
   ========================================================= */

/* ---------- 모바일 햄버거 메뉴 (<=1200px) ---------- */
(function () {
  'use strict';
  var toggle = document.getElementById('navToggle');
  var menu = document.getElementById('mobileMenu');
  if (!toggle || !menu) return;

  var body = document.body;
  var backdrop = null;

  function ensureBackdrop() {
    if (backdrop) return backdrop;
    backdrop = document.createElement('div');
    backdrop.className = 'mm-backdrop';
    backdrop.hidden = true;
    body.appendChild(backdrop);
    backdrop.addEventListener('click', function () { close(false); });
    return backdrop;
  }

  function isOpen() {
    return toggle.getAttribute('aria-expanded') === 'true';
  }

  function open() {
    menu.hidden = false;
    menu.classList.add('is-open');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', '메뉴 닫기');
    body.classList.add('menu-open');
    ensureBackdrop().hidden = false;
  }

  function close(returnFocus) {
    if (!isOpen()) return;
    menu.classList.remove('is-open');
    menu.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', '메뉴 열기');
    body.classList.remove('menu-open');
    if (backdrop) backdrop.hidden = true;
    if (returnFocus) toggle.focus();
  }

  toggle.addEventListener('click', function () {
    if (isOpen()) close(false);
    else open();
  });

  menu.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('a') : null;
    if (a) close(false);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && isOpen()) close(true);
  });

  document.addEventListener('click', function (e) {
    if (!isOpen()) return;
    if (menu.contains(e.target) || toggle.contains(e.target)) return;
    close(false);
  });

  var resizeTimer = null;
  window.addEventListener('resize', function () {
    if (resizeTimer) window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(function () {
      if (window.innerWidth > 1200) close(false);
    }, 120);
  });
})();

/* ---------- 전국지점 검색 · 권역 탭 ---------- */
(function () {
  'use strict';
  var grid = document.getElementById('ctGrid');
  if (!grid) return;

  var cards = Array.prototype.slice.call(grid.querySelectorAll('.ct-card'));
  var input = document.getElementById('ctQuery');
  var clearBtn = document.getElementById('ctClear');
  var countEl = document.getElementById('ctCount');
  var emptyEl = document.getElementById('ctEmpty');
  var tabs = Array.prototype.slice.call(document.querySelectorAll('.ct-tab'));
  var total = cards.length;
  var state = { group: 'all', q: '' };

  function norm(s) {
    return String(s || '').toLowerCase().replace(/\s+/g, '');
  }

  function label(el) {
    return el.getAttribute('data-group');
  }

  function render() {
    var q = norm(state.q);
    var shown = 0;
    cards.forEach(function (card) {
      var groupOk = state.group === 'all' || card.getAttribute('data-group') === state.group;
      var qOk = !q || norm(card.getAttribute('data-search')).indexOf(q) > -1;
      var ok = groupOk && qOk;
      card.hidden = !ok;
      if (ok) shown++;
    });

    if (countEl) {
      if (!q && state.group === 'all') {
        countEl.innerHTML = '전체 <b>' + total + '</b>곳';
      } else if (q) {
        countEl.innerHTML = '검색 결과 <b>' + shown + '</b>곳 <span style="font-weight:600">/ 전체 ' + total + '곳</span>';
      } else {
        countEl.innerHTML = '이 권역 <b>' + shown + '</b>곳 <span style="font-weight:600">/ 전체 ' + total + '곳</span>';
      }
    }
    if (emptyEl) emptyEl.hidden = shown !== 0;
    if (clearBtn) clearBtn.hidden = !state.q;
    void label;
  }

  if (input) {
    input.addEventListener('input', function () {
      state.q = input.value;
      render();
    });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        state.q = '';
        input.value = '';
        render();
      }
    });
  }

  if (clearBtn) {
    clearBtn.addEventListener('click', function () {
      state.q = '';
      if (input) {
        input.value = '';
        input.focus();
      }
      render();
    });
  }

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      state.group = tab.getAttribute('data-group');
      tabs.forEach(function (t) {
        var on = t === tab;
        t.classList.toggle('is-on', on);
        t.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      render();
    });
  });

  render();
})();

/* ===== SMS-PC-MODAL START (2026-12-18) =====
   PC 문자 예약 안내 팝업 — sms: 링크가 데스크톱 PC에서 무반응이 되지 않도록
   - 모바일/태블릿(Android·iOS UA 또는 터치 + 좁은 화면): 기존처럼 sms: 링크로 문자 앱이 바로 열린다
   - 데스크톱 PC: sms: 이동을 막고, 클릭한 링크의 body= 를 디코딩한 미리보기 + 복사 + 카톡 팝업을 띄운다
   - document 위임 리스너라 자격진단 폼 등에서 동적으로 바뀐 href 도 클릭 시점 값 그대로 반영 */
(function () {
  'use strict';

  if (window.SmsModal) return; // 중복 로드 방지

  var KAKAO = 'https://pf.kakao.com/_gTDxmX/chat';
  var DEFAULT_TEL = '01056254465';
  var DEFAULT_BODY = '[개통언니 개통·상담 예약]\n이름:\n문의 내용(신규/번호이동/미납·정지):\n희망 시간:';

  var T = {
    eyebrow: '📱 문자 예약 · PC 안내',
    title: 'PC에서는 문자 앱이 바로 열리지 않아요',
    sub: '아래 번호로 문자를 보내시거나, <b>문자 내용 복사</b> 후 카톡에 붙여넣어 주세요.',
    toLabel: '받는 번호',
    copyTel: '번호 복사',
    copyTelDone: '복사됨',
    preview: '문자 내용 미리보기',
    copyBtn: '📋 문자 내용 복사',
    copyBtnDone: '✅ 복사됐어요!',
    kakaoBtn: '💬 카톡으로 바로 보내기',
    note: '휴대폰에서는 문자 앱이 바로 열립니다. PC에서는 번호로 문자 보내시거나 카톡에 그대로 붙여넣어 주세요.',
    copied: '복사됐어요! 카톡에 붙여넣기(Ctrl+V)로 그대로 보내실 수 있어요.',
    copiedTel: '번호가 복사됐어요!',
    copyFail: '복사가 안 됐어요. 미리보기 내용을 직접 선택해 복사해 주세요.',
    kakaoCopied: '문자 내용도 복사했어요. 열린 카톡 창에 붙여넣기(Ctrl+V) 해 주세요.',
    close: '닫기',
    countUnit: '자'
  };

  /* 모바일/태블릿인가? (터치 + 좁은 화면, 또는 Android/iOS UA) */
  function isMobileLike() {
    var ua = navigator.userAgent || '';
    var touch = (navigator.maxTouchPoints || 0) > 0;
    var width = Math.min(window.innerWidth || 9999, (window.screen && window.screen.width) || 9999);
    var uaMobile = /Android|iPhone|iPad|iPod|Windows Phone|IEMobile|Opera Mini|BlackBerry/i.test(ua) ||
      (/Macintosh/i.test(ua) && (navigator.maxTouchPoints || 0) > 1); // iPadOS 데스크톱 UA
    return uaMobile || (touch && width <= 1024);
  }

  /* sms:01077034456?body=... → { tel, body } */
  function parseSms(href) {
    var rest = String(href || '').replace(/^\s*sms:\s*/i, '');
    var q = rest.indexOf('?');
    var num = q === -1 ? rest : rest.slice(0, q);
    var query = q === -1 ? '' : rest.slice(q + 1);
    var body = '';
    if (query) {
      var pairs = query.split('&');
      for (var i = 0; i < pairs.length; i++) {
        var eq = pairs[i].indexOf('=');
        if (eq === -1) continue;
        var key = pairs[i].slice(0, eq).toLowerCase();
        if (key !== 'body' && key !== 'text') continue;
        var raw = pairs[i].slice(eq + 1).replace(/\+/g, ' ');
        try { body = decodeURIComponent(raw); } catch (e) { body = raw; }
        break;
      }
    }
    num = String(num || '').replace(/[^0-9+]/g, '');
    if (!num) num = DEFAULT_TEL;
    if (!body) body = DEFAULT_BODY;
    return { tel: num, body: inflowTag(body) };
  }

  function formatTel(tel) {
    var d = String(tel || '').replace(/[^0-9]/g, '');
    if (d.length === 11) return d.slice(0, 3) + '-' + d.slice(3, 7) + '-' + d.slice(7);
    if (d.length === 10) return d.slice(0, 3) + '-' + d.slice(3, 6) + '-' + d.slice(6);
    return String(tel || '');
  }

  var modal = null;
  var el = {};
  var current = { tel: DEFAULT_TEL, body: DEFAULT_BODY };
  var lastFocus = null;
  var copyTimer = null;
  var telTimer = null;

  function build() {
    if (modal) return modal;
    modal = document.createElement('div');
    modal.className = 'sms-modal';
    modal.id = 'smsModal';
    modal.hidden = true;
    modal.innerHTML =
      '<div class="sms-modal-backdrop" data-sms-close></div>' +
      '<div class="sms-modal-dialog" role="dialog" aria-modal="true" aria-labelledby="smsModalTitle" aria-describedby="smsModalNote">' +
        '<button type="button" class="sms-modal-x" data-sms-close aria-label="' + T.close + '">×</button>' +
        '<p class="sms-modal-eyebrow">' + T.eyebrow + '</p>' +
        '<h2 class="sms-modal-title" id="smsModalTitle">' + T.title + '</h2>' +
        '<p class="sms-modal-sub">' + T.sub + '</p>' +
        '<div class="sms-modal-to">' +
          '<span class="sms-modal-to-label">' + T.toLabel + '</span>' +
          '<strong class="sms-modal-tel" id="smsModalTel"></strong>' +
          '<button type="button" class="sms-modal-copytel" id="smsModalCopyTel">' + T.copyTel + '</button>' +
        '</div>' +
        '<div class="sms-modal-preview-box">' +
          '<div class="sms-modal-preview-head"><span>' + T.preview + '</span><span class="sms-modal-count" id="smsModalCount"></span></div>' +
          '<pre class="sms-modal-preview" id="smsModalBody" tabindex="0"></pre>' +
        '</div>' +
        '<div class="sms-modal-actions">' +
          '<button type="button" class="sms-modal-btn sms-modal-copy" id="smsModalCopy">' + T.copyBtn + '</button>' +
          '<a class="sms-modal-btn sms-modal-kakao" id="smsModalKakao" href="' + KAKAO + '" target="_blank" rel="noopener">' + T.kakaoBtn + '</a>' +
        '</div>' +
        '<p class="sms-modal-status" id="smsModalStatus" role="status" aria-live="polite"></p>' +
        '<p class="sms-modal-note" id="smsModalNote">' + T.note + '</p>' +
      '</div>';
    document.body.appendChild(modal);

    el.dialog = modal.querySelector('.sms-modal-dialog');
    el.tel = modal.querySelector('#smsModalTel');
    el.copyTel = modal.querySelector('#smsModalCopyTel');
    el.body = modal.querySelector('#smsModalBody');
    el.count = modal.querySelector('#smsModalCount');
    el.copy = modal.querySelector('#smsModalCopy');
    el.kakao = modal.querySelector('#smsModalKakao');
    el.status = modal.querySelector('#smsModalStatus');
    el.x = modal.querySelector('.sms-modal-x');

    modal.addEventListener('click', function (e) {
      var t = e.target;
      if (!t || !t.closest) return;
      if (t.closest('[data-sms-close]')) { closeModal(); return; }
      if (t.closest('#smsModalCopy')) { doCopyBody(); return; }
      if (t.closest('#smsModalCopyTel')) { doCopyTel(); return; }
    });

    /* 카톡을 열면서 본문도 클립보드에 넣어 바로 붙여넣기(Ctrl+V)만 하면 되게 */
    el.kakao.addEventListener('click', function () {
      copyText(current.body, function (ok) {
        if (ok) setStatus(T.kakaoCopied);
      });
    });

    return modal;
  }

  function setStatus(msg) {
    if (el.status) el.status.textContent = msg || '';
  }

  function copyText(text, cb) {
    var done = cb || function () {};
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-999px';
      ta.style.left = '-999px';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      try { ta.setSelectionRange(0, text.length); } catch (e) {}
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(ta);
      done(ok);
    }
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      try {
        navigator.clipboard.writeText(text).then(function () { done(true); }, fallback);
      } catch (e) {
        fallback();
      }
    } else {
      fallback();
    }
  }

  function selectBody() {
    try {
      var range = document.createRange();
      range.selectNodeContents(el.body);
      var sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    } catch (e) {}
  }

  function doCopyBody() {
    copyText(current.body, function (ok) {
      if (ok) {
        setStatus(T.copied);
        el.copy.textContent = T.copyBtnDone;
        el.copy.classList.add('is-done');
      } else {
        setStatus(T.copyFail);
        selectBody();
      }
      if (copyTimer) clearTimeout(copyTimer);
      copyTimer = setTimeout(function () {
        el.copy.textContent = T.copyBtn;
        el.copy.classList.remove('is-done');
        if (el.status && el.status.textContent === T.copied) setStatus('');
      }, 2200);
    });
  }

  function doCopyTel() {
    copyText(formatTel(current.tel), function (ok) {
      setStatus(ok ? T.copiedTel : T.copyFail);
      if (ok) {
        el.copyTel.textContent = T.copyTelDone;
        if (telTimer) clearTimeout(telTimer);
        telTimer = setTimeout(function () { el.copyTel.textContent = T.copyTel; }, 1800);
      }
    });
  }

  function openModal(href, trigger) {
    build();
    var data = parseSms(href);
    current = data;
    lastFocus = trigger || document.activeElement;
    el.tel.textContent = formatTel(data.tel);
    el.body.textContent = data.body;
    el.count.textContent = data.body.length + T.countUnit;
    el.copy.textContent = T.copyBtn;
    el.copy.classList.remove('is-done');
    el.copyTel.textContent = T.copyTel;
    setStatus('');
    modal.hidden = false;
    document.documentElement.classList.add('sms-modal-open');
    try { if (el.x && el.x.focus) el.x.focus(); } catch (e) {}
  }

  function closeModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.documentElement.classList.remove('sms-modal-open');
    if (lastFocus && lastFocus.focus) { try { lastFocus.focus(); } catch (e) {} }
    lastFocus = null;
  }

  function focusables() {
    if (!el.dialog) return [];
    var nodes = el.dialog.querySelectorAll('button, a[href], [tabindex]:not([tabindex="-1"])');
    var out = [];
    for (var i = 0; i < nodes.length; i++) {
      if (!nodes[i].disabled && nodes[i].offsetParent !== null) out.push(nodes[i]);
    }
    return out;
  }

  document.addEventListener('keydown', function (e) {
    if (!modal || modal.hidden) return;
    var key = e.key || '';
    if (key === 'Escape' || key === 'Esc' || e.keyCode === 27) {
      e.preventDefault();
      closeModal();
      return;
    }
    if (key === 'Tab' || e.keyCode === 9) {
      var list = focusables();
      if (!list.length) return;
      var first = list[0];
      var last = list[list.length - 1];
      var active = document.activeElement;
      var inside = el.dialog.contains(active);
      if (e.shiftKey && (active === first || !inside)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (active === last || !inside)) {
        e.preventDefault();
        first.focus();
      }
    }
  }, false);

  /* 모든 sms: 링크에 일괄 적용 — document 위임 */
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (typeof e.button === 'number' && e.button !== 0) return;
    var t = e.target;
    var a = t && t.closest ? t.closest('a[href]') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (href.slice(0, 4).toLowerCase() !== 'sms:') return;
    if (isMobileLike()) return; /* 모바일/태블릿은 기존처럼 문자 앱이 바로 열린다 */
    e.preventDefault();
    openModal(href, a);
  }, false);

  window.SmsModal = {
    open: openModal,
    close: closeModal,
    parse: parseSms,
    isMobileLike: isMobileLike
  };
})();
/* ===== SMS-PC-MODAL END ===== */

/* ===== QA-FIX 2026-12-24 START: 모바일·인앱 브라우저 n-telecom 새 탭(_blank) 차단 방지 ===== */
(function () {
  'use strict';
  var UA_RE = /Mobi|Android|iPhone|iPad|KAKAOTALK|NAVER|Instagram|FBAN|FBAV|Line|WebView|wv/i;
  var LINK_SEL = 'a[href*="n-telecom.co.kr"]';

  function isMobileOrInApp() {
    if (UA_RE.test(navigator.userAgent || '')) return true;
    return (window.innerWidth || document.documentElement.clientWidth || 0) <= 900;
  }

  function toSelf(a) {
    var t = (a.getAttribute('target') || '').toLowerCase();
    if (t && t !== '_self') a.setAttribute('target', '_self');
  }

  function patchAll() {
    if (!isMobileOrInApp()) return;
    var links = document.querySelectorAll(LINK_SEL);
    for (var i = 0; i < links.length; i++) toSelf(links[i]);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', patchAll);
  } else {
    patchAll();
  }
  window.addEventListener('load', patchAll);
  window.addEventListener('resize', patchAll);
  window.addEventListener('orientationchange', patchAll);

  /* 동적인 href/target 변경(퀴즈 결과 CTA 등)까지 클릭 시점 캡처 단계에서 _self로 보정 */
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (typeof e.button === 'number' && e.button !== 0) return;
    if (!isMobileOrInApp()) return;
    var t = e.target;
    var a = t && t.closest ? t.closest('a[href]') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    if (href.indexOf('n-telecom.co.kr') === -1) return;
    toSelf(a);
  }, true);
})();
/* ===== QA-FIX 2026-12-24 END ===== */
