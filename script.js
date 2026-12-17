/* =========================================================
   개통하는 언니 — interactions
   ========================================================= */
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
    var OPEN = 'https://www.n-telecom.co.kr/saebom';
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
    var OPEN_D = 'https://www.n-telecom.co.kr/saebom';
    var MSAFER_D = 'https://www.msafer.or.kr';
    var SMS_DEFAULT = 'sms:01056254465?body=' + encodeURIComponent(
      '[개통언니 개통·상담 예약]\n이름:\n문의 내용(신규/번호이동/미납·정지):\n희망 시간:'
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

    function fieldValue(key) {
      var el = form.querySelector('[data-apply="' + key + '"]');
      return el ? String(el.value || '').trim() : '';
    }

    function timeValue() {
      var picked = form.querySelector('input[name="aptime"]:checked');
      return picked ? picked.value : '';
    }

    function buildBody() {
      return [
        '[개통언니 개통 자격진단]',
        '이름: ' + fieldValue('name'),
        '지역: ' + fieldValue('area'),
        '현재 통신사: ' + fieldValue('telco'),
        '간편인증서: ' + fieldValue('cert'),
        '엠세이퍼 가입제한: ' + fieldValue('msafer'),
        '미납·스패머: ' + fieldValue('unpaid'),
        '희망 시간: ' + timeValue()
      ].join('\n');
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
