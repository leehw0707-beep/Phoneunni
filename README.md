# 개통하는 언니 — 랜딩페이지

미납·정지·유심 고민 상담부터 비대면 개통까지 한 페이지에서 이어지는 `개통하는 언니`의 랜딩페이지입니다.


## 2026-12-23 (3) 맞춤요금제 퀵아이콘 1개만 체크리스트 클립보드로 교체 (`ic-plans.webp` · `index.html`)

기존 `맞춤요금제` 퀵아이콘(로열 블루 시트 + 돋보기)이 가까이서 보면 평면도/설계도처럼 보여 **딱 1개 아이콘만** 교체했습니다 (커밋 `0a62a9d`).

- **새 `ic-plans.webp`** (320×320 RGBA WebP q90, 13,344B, md5 `fc114cfeeef3a7d67e08208397ba55cc`): 로열 블루 클립보드 클레이 + 흰 종이 위 **3줄 체크리스트(흰 라운드 바 + 작은 초록 체크)** + 우하단에 겹치는 **실버/스카이블루 돋보기**. 평면도·격자·글자 없음. 오브젝트가 원 지름의 76%(H 75.9% / W 70.9%) 채움, 흰 배경 플러드필 제거 + 흰 프린지 디컨타미네이션.
- **캐시 버스팅**: `index.html`의 `ic-plans.webp?v=2` → `?v=3` 한 곳만 변경. 나머지 5개 아이콘(`?v=2`)·`preview.css?v=2`·배너 4장·링크·CF 비콘 무변경.
- **롤백**: 직전 커밋 `6b26a8d` · 백업 `/workspace/.tmp/icons3/orig-ic-plans-v2.webp` (md5 `d4397d7e3c33d1c542083b63786c4b62`).
- **검증**: `saebom/phoneunni-feedback-preview/verify_live_plans_icon_v3_2026-12-23.py` → `live-verify-2026-12-23/multicolor-icons/live-desktop-icons-crop-v3.png` · `live-mobile-icons-crop-v3.png` · `live-verification-plans-icon-v3-2026-12-23.json` — PC 1440×900·모바일 390×844: HTTP 200 · 콘솔 0 · 가로 넘침 0 · 아이콘 6/6(320×320) · 라이브 md5 6/6 로컬 일치 · CF 비콘 1.


## 2026-12-23 (2) 원형 3D 퀵아이콘 6칸 멀티컬러 교체 (`index.html` · `preview.css` · `assets/quick-icons/*.webp`)

피치-온-피치로 뭉개져 보이던 6개 퀵아이콘을 **선명한 멀티컬러 3D 클레이** + **쿨 라벤더/스카이 블루 디스크**로 교체했습니다 (커밋 `2e424a0`, 사용자 승인 "바로 멀티컬러로 교체해줘").

- **아이콘 6종** (`assets/quick-icons/*.webp`, 320×320 RGBA WebP q90, 8~17KB — `images` CLI로 새로 만든 3D 클레이, 흰 배경 플러드필 제거 + 흰 프린지 디컨타미네이션, 오브젝트가 원 지름의 76% 채움):
  | 메뉴 | 아이콘 |
  |---|---|
  | `셀프개통` | 딥 코랄-레드 스마트폰 + 에메랄드 그린 체크 배지 |
  | `맞춤요금제` | 로열 블루 요금제 시트 + 스카이블루 돋보기 |
  | `유심구매` | 민트/에메랄드 SIM 카드 + 메탈릭 골드 칩 |
  | `방문센터` | 딥 네이비/인디고 지붕 매장 + 레드 위치 핀 |
  | `요금충전` | 골든 앰버 지갑 + 금화 스택·번개 마크 |
  | `자주묻는질문` | 바이올렛 퍼플 말풍선 + 순백 물음표 |
- **디스크 배경** `.pn-ico-disc`: `radial-gradient(circle at 32% 24%, #FFFFFF 0%, #EAF0FF 46%, #D6E0FF 100%)` + 인셋 링 `rgba(99,102,241,.26)` + 인디고 글로우 섀도. 아이콘 `img`에 `drop-shadow(0 3px 3px rgba(30,41,59,.22))`로 접지 그림자. 호버 시 링·섀도 강화.
- **라벨** `.pn-ico-label`: `clamp(13px,1.08vw,14px)` / 800 / `#1E293B` (모바일 390 13px, 380 이하 12px).
- **캐시 버스팅**: 아이콘 `img src` 6개 모두 `?v=2`, `preview.css?v=2`.
- **보존**: 배너 4장·캐러셀·STEP 1/2·링크 6개·FAQ·헤더·Cloudflare 비콘 변경 없음.
- **롤백**: git tag `backup-before-multicolor-icons-2026-12-23` (커밋 `585e43e`) · `saebom/phoneunni-feedback-preview/backup-live-index-before-multicolor-icons-2026-12-23.html` (md5 `291adbb2bb2a38395d394fedee2717f8`).
- **검증**: `saebom/phoneunni-feedback-preview/verify_live_multicolor_icons_2026-12-23.py` → `live-verify-2026-12-23/multicolor-icons/` (`live-desktop-hero.png` · `live-desktop-icons-crop.png` · `live-mobile-hero.png` · `live-mobile-icons-crop.png` · JSON) — PC 1440×900·모바일 390×844: HTTP 200 · 콘솔 0 · 가로 넘침 0 · 아이콘 6/6(320×320) · 배너 4/4 · 비콘 1 · `/saebom` 0.


## 2026-12-23 히어로 배너 캐러셀 4장 + 원형 3D 퀵아이콘 6칸 (`index.html` · `preview.css` · `preview.js`)

N플랫폼 `개통언니` 페이지에서 고른 추천 배너 4장과 6개 빠른 메뉴를 **개통언니 코랄-피치 톤**으로 홈 최상단에 적용했습니다 (커밋 `da64fd0` → `43fd74a` → `141c58d`, 라이브 커밋 `141c58d`).

- **배너 4장** `assets/hero-banners/*.webp` (1280×550, 34~121KB, 전부 즉시 로드)
  | 슬라이드 | 배너 | 링크 | 하단 캡션 |
  |---|---|---|---|
  | 1 | 선불 최초 5G · L망 5G 선불 464 20GB+ (`banner-02-5g-prepaid.webp`) | `https://www.n-telecom.co.kr/phoneunni` (새 창) | L망 5G 선불 464(20GB+) · 5G 지원 휴대폰 필요 |
  | 2 | KT망 네이버페이 후불 요금제 · 매달 5,000P (`banner-04-naverpay-postpaid.webp`) | `https://www.n-telecom.co.kr/phoneunni/view/plan/phone_plan.aspx` (새 창) | KT망 후불 네이버페이 요금제 · 매달 5,000P |
  | 3 | L망 후불 100분 / 300분 15GB+ (`banner-05-lg-postpaid.webp`) | `https://www.n-telecom.co.kr/phoneunni/view/open/lg/step4.aspx` (새 창) | L망 후불 100분 · 300분 15GB+ |
  | 4 | 안면인증으로 지키는 내 폰 (`banner-01-face-auth.webp`) | `/guide/face-auth/` | 안면인증으로 지키는 내 폰 · 7단계 가이드 |
- **커서 제거**: 원본 캡처(`saebom/nplatform-banners-2026-12-23/banner-0*.png`) 우하단에 찍힌 마우스 커서(x 1204~1215, y 466~483)를 ①②④는 OpenCV Telea 인페인트, ⑤는 세로 폰 프레임 라인을 살리는 세로 복사로 제거 후 WebP(q86)로 저장.
- **캐러셀**: `aspect-ratio:1280/550` · 5초 자동 넘김 · `‹ 1/4 › ❚❚` 컨트롤(배너 아래 별도 바, 아트 가림 없음) · 터치 스와이프(40px↑) · ←/→ 키 · 키보드 포커스(`:focus-visible`)에서만 일시정지 · 슬라이드별 캡션 `aria-live` · 비활성 슬라이드는 `aria-hidden`+`tabindex=-1`.
- **원형 3D 퀵아이콘 6칸** `assets/quick-icons/*.webp` (320×320, 9~12KB, 오리지널 3D 클레이 6종 — 배경 제거 후 원형 그라데이션 디스크): `셀프개통`(N플랫폼 `/phoneunni`) · `맞춤요금제`(`/plans`) · `유심구매`(`#usim`) · `방문센터`(`/centers`) · `요금충전`(카톡 1:1 — 공개 계좌번호 노출 없음, N플랫폼 충전 페이지는 404 확인) · `자주묻는질문`(`#faq`). PC 6열(디스크 98px) · 모바일 390 3×2(78px).
- **기존 4칸 퀵타일 → 2칸 보완**(`.pn-quick-2`: `10초 계산` · `언니 카톡 1:1`) — 위 6아이콘과 겹치던 요금제·유심 타일 제거.
- **보존**: 헤더 4메뉴·카톡 버튼 · STEP 1/2 2선택 카드 · 접수시간 타임라인 · 75곳 마키 · 요금제·FAQ·접기 카드 · Cloudflare Web Analytics 비콘(자동 주입) · `/saebom` 링크 0 · `tel:` 0 · 금지어 0 · `n-telecom.co.kr/phoneunni` 링크 13곳.
- **롤백**: git tag `backup-before-banner-icons-2026-12-23` (커밋 `a737b66`) · 백업 파일 `saebom/phoneunni-feedback-preview/backup-live-index-before-banner-icons-2026-12-23.html` (md5 `ba4f5080e5c3b69845f5886d3c457fda`).
- **검증**: `saebom/phoneunni-feedback-preview/verify_live_banner_icons_2026-12-23.py` → `live-verify-2026-12-23/banner-icons/` — PC 1440×900 · 모바일 390×844: 콘솔 0 · 가로 넘침 0 · 이미지 10/10 · 자동 넘김 1/4→2/4 · 다음/이전 · 일시정지 5.7초 유지 · 스와이프 1/4→2/4 · STEP 네/아뇨 정상 · 비콘 1개.


## 2026-12-23 0.5초 탐색형 리뉴얼 (index.html만 교체)

전우석(17년차 웹개발자) 피드백("텍스트만 많아서 읽기 힘들다 · 고객이 보고 싶은 정보만 첫 화면에 간결하게")을 반영해 **홈 `index.html`의 헤더·히어로·요금제 영역만 재구성**했습니다. 하위 페이지(`/plans`·`/centers`·`/blog/*`·`/guide/*`), `_redirects`, `netlify.toml`, 기존 CSS/JS(`styles.css`·`script.js`·`bp-finder.*`·`lead-reviews.*` 등)는 변경 없음.

- **새 파일**: `preview.css`(시안 레이어 스타일) · `preview.js`(2선택 질문박스 토글) · `assets/unni-avatar.png` · `assets/unni-avatar-photo.png`
- **헤더**: 9메뉴 → 4메뉴(`요금제`·`방문센터`·`셀프개통`·`1:1 문의`) + `카톡 상담` 버튼. 나머지 메뉴는 모바일 메뉴·푸터에 그대로 보존
- **히어로**: 엠블럼 + 2줄 헤드라인 + 핵심숫자 칩 + **`간편인증서가 있으세요?` 2선택 질문박스**(`네, 있어요` → 셀프개통 결과 / `아뇨, 없어요` → 방문센터 75곳 결과 / `← 다시 고르기`) + 4칸 퀵타일
- **아래 섹션**: 접수·상담 시간 타임라인 바 · 혜택 숫자 카드 3장 · 유심 카드 2장 · 요금제 3장 + `요금제 20종 더 보기` 접기 · `더 자세히` 접기 3개. 원문은 `<details>` 안에 그대로 보존
- **주의**: 시안은 로컬 검색 노출 차단용 `noindex, nofollow` + `https://phoneunni.pages.dev/...` 절대 링크였음 → 라이브 반영 시 `index, follow` + 상대 경로(`/centers#list` 등)로 되돌림(`saebom/phoneunni-feedback-preview/prepare-live-index-2026-12-23.py`)
- **채널톡**: 라이브에서 401을 내던 Channel.io 외부 로더 스크립트만 빠지고, `#ch-custom-launcher` 버튼·`channelio.css`는 유지(클릭 시 `__chBooted`가 false라 카톡 채널로 엶 — 라이브에서 이미 그렇게 동작하던 폴백)
- **직전 상태(복구용)**: 커밋 `a5b85ee2900e8368b6bc07bce67f8ebfe581d200` · 백업 `saebom/phoneunni-feedback-preview/backup-live-index-before-deploy-2026-12-23.html`(md5 `2b0c0b12f52a8aca60d7a74fb2bcbbe9`)


## 2026-12-18 최종 마감 업그레이드 (v5)

- **모바일 햄버거 메뉴**: 1200px 이하에서 상단 메뉴 대신 `#navToggle` + `#mobileMenu` 패널이 열립니다(9개 메뉴 + 문자·카톡 CTA + 접수 시간). 배경 클릭·Escape·링크 이동으로 닫히고, 열려 있는 동안 배경 스크롤이 잠깁니다. 1201px 이상에서는 자동으로 닫힙니다.
- **히어로 아래 협력 네트워크 로고 띠 (2026-12-18 2차)**: `index.html` **히어로(`section.hero`) 바로 아래** `.trust-marquee`(`<!-- HERO-PARTNER-BAND START -->`) — 개통마켓처럼 첫 화면에서 스크롤 살짝만 내리면 바로 보입니다. `/centers`의 앤텔레콤 방문지점·협력센터 **75곳 전체** × 2벌이 **로고 카드**(원형 모노그램 아바타 `.tm-logo` — 지점명 첫 글자·권역 8색 `tm-r1`~`tm-r8` + 지점명 + `지역 · 대리점`)로 280초에 한 바퀴 흐릅니다(약 43px/s). 띠 상단 한 줄 헤더 = `● NATIONWIDE PARTNER NETWORK` + `전국 75개 방문지점 실시간 연결` + `전국 75개 지점 보기 →`(`centers.html#list`). 맨 앞 `75` 선두 카드. hover/focus 정지, **`prefers-reduced-motion: reduce`에서도 계속 흐름**(`75C-MARQUEE` 블록 `!important`). 생성기 `saebom/build-hero-partner-band-2026-12-18.py`(이전 `build-75centers-marquee-2026-12-18.py` 대체).
- **PC 문자 예약 안내 팝업 (2026-12-18)**: `script.js` 끝 `SMS-PC-MODAL` 블록 — document 위임 리스너로 모든 `sms:` 링크 처리. 모바일/태블릿(Android·iOS UA 또는 터치 + ≤1024px)은 기존처럼 문자 앱이 바로 열리고, **데스크톱 PC**는 `sms:` 이동을 막고 팝업(받는 번호 `010-5625-4465` · `body=` 디코딩 미리보기 · `📋 문자 내용 복사` → `복사됐어요!` · `💬 카톡으로 바로 보내기` `https://pf.kakao.com/_gTDxmX/chat` 새 창 · `×`/ESC/배경 클릭 닫기)을 띄웁니다. 검증 `saebom/verify-sms-pc-modal-2026-12-18.py`.
- **약관 3종**: `/terms`(이용약관) · `/privacy`(개인정보처리방침) · `/refund`(환불·해지 정책). 목차 칩 + 섹션별 본문, 하단 상담 CTA. 전 페이지 푸터·푸터 하단에 3링크(`.footer-legal`)가 들어갑니다.
- **방문센터(`/centers`)**: 앤텔레콤 대리점 75곳(16개 시·도)을 권역 탭 8개 + 검색으로 찾습니다. 카드의 `방문예약 문자`는 `sms:01056254465`에 `[개통언니 전국지점 방문예약] / 희망 지점: ○○`을 채워 넣고, `카톡`은 채널로 연결합니다. 지점 목록 원본은 `saebom/unni-centers-2026-12-18.tsv`.
- **셀프개통 4단계 영상**: `/guide/self-open` 안면인증 단계에 유튜브 `vTsXP8Y5JXQ`(앤텔레콤 안내·모은넷) 16:9 반응형 임베드(lazy).
- **브랜드 표기**: 사이트 전체에서 1호 브랜드명 표기를 걷어내고 `개통하는 언니` 단독 브랜드로 정리(앤텔레콤 인증 온라인 판매점 표기는 유지). 전화 `010-5625-4465` · 카카오 `_gTDxmX` · 블로그 `blog.naver.com/phoneunni` 유지.
- **검증**: `saebom/gaetong-unni-verify-v5.py` — 23페이지 × 1280/390 콘솔·에러 0, 가로 넘침 0, 메뉴 한 줄(1201/1280/1440), 햄버거 열기/닫기/Escape/배경 클릭, 롤링 띠 동작·reduced-motion, 약관 3종 목차·링크, 방문센터 75곳·탭 8개·검색·빈 결과·문자 링크, 유튜브 임베드, `tel:` 0건, 내부 링크/앵커·JSON-LD·sitemap 23 URL.


## 폴더 구성

```
gaetong-unni-site/
├─ index.html          # 메인 랜딩 (10초 자가진단 · 자격진단 신청 폼 · 준비물 체크 · 요금제 · 거점 지역 7곳 · FAQ · 파트너 배너)
├─ blog.html           # 매거진(/blog) — 개통언니 글 목록 (최신 글 + 지난 글 4편 + 지역 연결)
├─ blog/               # 글 상세 7편 (/blog/post-01-msafer ~ /blog/post-07-prepaid)
├─ partner.html        # 창업·제휴(/partner) — 대리점 창업 안내 (116만 원 구성 · 3축 · 예상 수입 시뮬레이터 · FAQ)
├─ plans.html          # 요금제 전체(/plans) — 78종 · 3단 필터 · 카드에서 자격진단 프리필
├─ guide/self-open.html # 셀프개통 13단계 실화면 가이드(/guide/self-open)
├─ guide/errors/index.html # 개통실패 해결 20종(/guide/errors) — 검색 · 탭
├─ dealers/sample.html # 창업·제휴 복제 데모(/dealers/sample) — 이름·지역·번호 넣으면 미리보기 변경
├─ paju.html           # 거점 지역 7장 — 파주 (/paju)
├─ geumchon.html       # 금촌 (/geumchon)
├─ unjeong.html        # 운정 (/unjeong)
├─ ilsan.html          # 일산 (/ilsan)
├─ goyang.html         # 고양 (/goyang)
├─ gimpo.html          # 김포 (/gimpo)
├─ eunpyeong.html      # 은평 (/eunpyeong)
├─ styles.css          # 디자인 (크림 · 코랄 · 네이비) — 모든 페이지가 같이 씀
├─ script.js           # 10초 자가진단 · 자격진단 폼(문자 본문 생성·복사·요금제 프리필) · 30초 체크 · 수입 시뮬레이터 · 탭 · FAQ 아코디언 · 요금제 필터 · 오류 검색 · 복제 데모 · 접수 시간 표시 · PC 문자 예약 안내 팝업(SMS-PC-MODAL)
├─ _redirects          # Cloudflare Pages용 — 규칙 없이 안내 주석만 (확장자 없는 clean URL은 Pages가 자동 서빙. 200 리라이트는 308 루프라 제거)
├─ sitemap.xml         # 19 URL (홈 · /blog · 글 5편 · partner · 지역 7 · plans · guide 2 · dealers 1)
├─ robots.txt          # 전체 허용 + sitemap 위치
├─ assets/
│  ├─ guide/step-01~13.webp         # 앤텔레콤 개통 화면 실캐처 13장 (13단계 가이드용)
│  ├─ unni-profile-xmas.png/.webp   # 히어로 인물 이미지 (원본 + 최적화)
│  ├─ unni-cta-banner.png/.webp     # 하단 CTA 배너 (원본 + 최적화)
│  └─ unni-post01-steps.png/.webp   # 가입제한 해제 3단계 안내
└─ README.md
```

빌드 과정이 없는 **정적 사이트**입니다. `index.html` 하나만 열어도 동작하고, 폴더를 그대로 올리면 됩니다.

## 배포 방법 (3가지 중 하나, 모두 무료)

> **현재 운영(2026-12-18~)**: **Cloudflare Pages** — https://phoneunni.pages.dev
> GitHub `leehw0707-beep/Phoneunni` `main` 브랜치에 연결되어 있어 `git push`하면 20~30초 뒤 자동 배포됩니다.
> (빌드 명령 없음 · 출력 디렉터리 `/` · `_redirects`는 안내 주석만 — 확장자 없는 clean URL은 Pages가 자동 서빙)

### 1) Cloudflare Pages — 드래그 앤 드롭 (가장 빠름)
1. https://dash.cloudflare.com → **Workers & Pages → Create → Pages → Upload assets**
2. 프로젝트 이름 입력(예: `gaetong-unni`)
3. `gaetong-unni-site` 폴더(=zip을 푼 폴더)를 통째로 끌어다 놓고 **Deploy**
4. `https://프로젝트이름.pages.dev` 주소가 바로 생깁니다.
5. 나중에 주소를 바꾸려면 **Custom domains**에서 `gaetong-unni.com` 같은 도메인을 연결하면 됩니다.

### 2) Netlify Drop
1. https://app.netlify.com/drop 접속
2. `gaetong-unni-site` 폴더를 끌어다 놓기 → 즉시 배포
3. Site settings → Domain management에서 주소 변경 가능

### 3) GitHub Pages
1. 새 저장소를 만들고 이 폴더의 파일을 그대로 업로드
2. Settings → Pages → Branch `main` / root 선택 → Save
3. `https://아이디.github.io/저장소이름/` 으로 공개

> 세 방법 모두 상대경로(`./assets/...`)를 쓰기 때문에 하위 폴더에 올려도 이미지가 깨지지 않습니다.

## 내용 수정 위치 (index.html)

| 바꾸고 싶은 것 | 위치 |
| --- | --- |
| 요금제 카드 가격·데이터 | `#plans` 안의 `.plan-card` (K망은 `#grid-k`, L망은 `#grid-l`) |
| 30초 체크 항목·문구 | `#checkForm` 체크박스 + `script.js`의 `ITEMS`, `ALMOST` |
| 유심 가격·구매처 | `#usim` 안의 `.price-tag`, `.store-list` |
| 이벤트 기간·혜택 | `#panel-kt` 안의 `.callout.event` |
| FAQ | `#accordion` 안의 `.acc-item` |
| 카카오톡 링크 | 모든 `https://pf.kakao.com/_gTDxmX/chat` |
| 개통 페이지 링크 | 모든 `https://www.n-telecom.co.kr/phoneunni` |
| 10초 자가진단 문항·판정 | `index.html`의 `#diag` 마크업 + `script.js`의 `initDiag` (질문·판정 문구) |
| 거점 지역 카드 | `index.html`의 `#regions` 안 `.region-card` 7장 |
| 지역 페이지 문구·동네·FAQ | `saebom/gaetong-unni-region-data.py` 수정 후 `python3 gaetong-unni-region-pages.py` 재생성 |

## 10초 개통 자가진단기 (2026-12-17 추가)

- 위치: `index.html` `#diag` + 지역 7장 각각의 `#diag` (마크업 동일, `data-sms`만 지역별로 다름)
- 3문항 클릭형: ① 폰 상태(정상·미납/정지·가입제한·모름) ② 번호 유지(번호이동·새 번호·모름) ③ 준비물(인증서+유심·인증서만·유심만·없음)
- 결과 카드: 판정 배지(셀프개통 가능 / 조건부 가능 / 해제 먼저 / 확인 필요) + 제목·설명 + 확인할 것 3줄 + **1클릭 CTA 2~3개**
  - CTA는 `셀프개통`(비대면 개통 페이지) · `문자 10초 예약`(sms, 지역 프리필) · `카톡 1분 상담` · `엠세이퍼 안내` 네 가지에서 판정에 맞춰 나옵니다.
- `tel:` 링크는 쓰지 않습니다. 진단 값은 저장·전송하지 않고 새로고침하면 사라집니다(안내 문구 노출).

## 거점 지역 7장 (2026-12-17 추가)

- 주소: `/paju` `/geumchon` `/unjeong` `/ilsan` `/goyang` `/gimpo` `/eunpyeong` (확장자 없는 주소 — Cloudflare Pages가 자동 서빙, 슬래시 주소 포함)
- 구성: 빵부스러기 → 지역 히어로(문자 10초 예약·카톡 1분 상담·셀프개통) → 한눈에 보기 표 → 10초 진단 → 어떤 상황이면 → 동네별로 확인할 것 → 3단계 개통 → 지역 요금제 4개 → 문자 예약 패널(지역 프리필 미리보기) → 인근 지역 카드 → 지역 FAQ 5문항 → 마무리 CTA
- 문자 버튼은 전부 `sms:01056254465?body=...`이고 본문에 `지역:파주`처럼 **지역명이 자동으로 들어갑니다**(`[개통언니 개통·상담 예약]` / 이름 / 지역 / 문의 내용 / 희망 시간).
- 지역별로 생활권·역·유심 구매처·요금제·FAQ를 다르게 썼습니다. 확인된 주소·후기·개통 건수는 넣지 않았고, 대면 상담은 "문자로 예약하면 확정된 시간·장소를 회신"으로만 안내합니다.
- 생성기: `saebom/gaetong-unni-region-pages.py` + 데이터 `saebom/gaetong-unni-region-data.py` (문구 고칠 때는 데이터 파일 → 재생성)
- 검증: `saebom/gaetong-unni-region-verify.py` (9페이지 × 데스크톱·모바일, 콘솔 에러·링크·넘침·자가진단 전 경로 확인)

## 매거진 (blog.html → /blog)

- 주소: `https://phoneunni.pages.dev/blog` (확장자 없는 주소 — Cloudflare Pages가 자동 서빙, `/blog/` 포함)
- 글 7편: `/blog/post-01-msafer` `/blog/post-02-sunday` `/blog/post-03-plans` `/blog/post-04-closed` `/blog/post-05-esim` `/blog/post-06-postoffice` `/blog/post-07-prepaid`
- 구성: 빵부스러기 → 글 히어로(분류·제목·리드·날짜·읽는 시간·대표사진) → **핵심 요약 표** → 목차 → 본문(소제목 앵커) → 자주 나오는 질문(아코디언 + FAQPage JSON-LD) → CTA 카드(문자 10초 예약·카톡 1분 상담·셀프개통) → 거점 지역 7곳 연결 → 이전·다음 글
- 글마다 `Article` + `BreadcrumbList`(+ `FAQPage`) JSON-LD, 목록은 `CollectionPage` + `ItemList` JSON-LD
- 본문 출처: 1·2호는 `saebom/unni-post-01.txt`·`unni-post-02.txt`, 3·4·5호는 `saebom/unni-post-0N-body.html` (네이버 인라인 서식을 사이트 클래스로 변환)
- 상단 메뉴·푸터에 `매거진` 링크 추가(모든 페이지), 지역 페이지 생성기(`gaetong-unni-region-pages.py`) 템플릿에도 반영
- 생성기: `saebom/build-unni-blog.py` (글 정보·요약·사진은 스크립트 상단 `POSTS`에서 수정) → `python3 build-unni-blog.py`
- 검증: `saebom/gaetong-unni-blog-verify.py` (15페이지 × 데스크톱·모바일, 콘솔 에러·4xx·넘침·tel: 0건·JSON-LD·아코디언·_redirects·sitemap)
- 새 글을 추가할 때: `POSTS`에 항목 추가 → 스크립트 실행 → `sitemap.xml`에 URL 추가 → zip 재압축 (확장자 없는 주소는 Cloudflare Pages가 자동 서빙하므로 `_redirects` 규칙은 필요 없음)

## 파트너 페이지 (partner.html → /partner)

- 주소: `https://phoneunni.pages.dev/partner` (Cloudflare Pages가 `partner.html`을 `/partner`로 자동 서빙)
- 구성: 히어로(116만 원 · KT·LG · 온·오프라인) → 01 핵심 조건 4장 → 02 맞는 사람 4장 → 03 업무 흐름 4단계 → **04 세 가지 축(통신·아이몰세븐·엠보임) + 통신 단일 대리점 비교표** → 05 지원 범위 → 06 비용 구조(66만 원 + 50만 원 = 116만 원) → **07 예상 수입 시뮬레이터** → 08 FAQ 7문항 → 마무리 CTA
- 문의: 카카오톡 `https://pf.kakao.com/_gTDxmX/chat` 에 **'창업 문의'**, 문자 `010-5625-4465` (2026-12-17부터 전화 버튼 제거 · 문자 예약 버튼으로 전환, 상담·답변은 매일 09:00~23:59(연중무휴))
- 문구 원칙: “15년 경력” 같은 확인되지 않은 경력, 수익 보장, 다단계식 표현은 넣지 않았습니다. 수익은 **고객의 실제 개통·충전 + 앤텔레콤/NRC 정산 기준**에 따른다고만 적고, 쇼핑몰(아이몰세븐)·화상교육(엠보임)은 **연계 준비 단계**로 표시했습니다.
- 금액·조건은 2026년 12월 기준 안내이며, 세부 제공 범위·계약 조건·정산 구간은 상담·계약에서 서면 확인하도록 안내문을 붙였습니다.
- 수정 위치: `partner.html`의 `#cost`(116만 원 구성), `#pillars`(3축 카드·비교표), `#faq`(아코디언), `styles.css`의 `PARTNER PAGE` 블록

## 개통 자격진단 신청 폼 (2026-12-18 추가)

- 위치: `index.html` `#apply` (상단 메뉴 `자격진단`, 10초 진단 결과 아래 링크에서도 이동)
- 입력 7칸: 이름 · 지역 · 현재 통신사 · 간편인증서 · 엠세이퍼 가입제한 · 미납·스패머 여부 · 희망 시간대(오전/오후/저녁/상관없어요)
- 입력값은 **문자 본문으로만** 쓰입니다. `[문자 10초 접수]` 버튼의 `sms:01056254465?body=`가 입력할 때마다 갱신되고, 오른쪽(모바일은 아래) 미리보기와 같은 내용이 담깁니다.
- `요약 복사` 버튼: 같은 본문을 클립보드로 복사(`navigator.clipboard` → 실패 시 `execCommand` 폴백), 버튼 아래 상태 문구로 결과 안내
- 서버 전송·저장 없음(폼 `action` 없음, 값은 메모리에만). `tel:` 링크는 여전히 0건입니다.
- 수정 위치: `index.html`의 `#applyForm` 필드 + `script.js`의 `initApply`(본문 라인 순서·문구). 라디오 `name="aptime"` 값이 그대로 문자에 들어갑니다.

## 파트너 예상 수입 시뮬레이터 (2026-12-18 추가)

- 위치: `partner.html` `#sim` (상단 메뉴 `수입 계산`), 06 비용 구조 다음·08 FAQ 앞
- 조절: **월 개통 건수**(1~100건, 기본 20) · **평균 월 충전액**(12,100~50,000원, 30,000) · **가정 정산율**(3~15%, 8%) · **월 유지율**(70~100%, 85%) — 슬라이더를 움직이면 헤드라인·막대·표·회수 시점이 즉시 다시 계산됩니다.
- 계산식: 회선(m) = 건수 + 회선(m-1) × 유지율 / 월 예상 수입 = 회선 × 충전액 × 정산율 / 누적 예상 수입 = 1개월차부터의 합. **116만 원 회수 시점**은 누적 예상 수입이 116만 원을 넘는 달(최대 60개월까지 탐색).
- 전제: 매월 같은 건수로 개통하고, 개통 고객이 계속 같은 금액을 충전한다고 가정. 해지·미충전은 유지율(기본 85%)로 반영. 정산율·유지율은 **계산용 임의 가정값**이며, 화면 하단에 “가정치 시뮬레이션, 실제 정산율·프로모션·구간 기준은 앤텔레콤·센터 정책 / 어떤 수익도 보장하지 않음”을 명시했습니다.
- 초기 진입 116만 원은 수입 숫자에 더하지 않고 **회수 시점 계산에만** 씁니다.
- 기본값 예시: 20건 · 30,000원 · 8% · 85% → 1개월 48,000원 / 12개월 274,483원(114회선) / 36개월 누적 9,711,885원 / 회수 8개월차
- 수정 위치: `partner.html`의 `#sim` 마크업(기본값 = JS 없이도 보이는 값) + `script.js`의 `initSim`(슬라이더 범위·계산식)
- 검증: `saebom/gaetong-unni-verify-v3.py` — index·partner·paju × 1280/390에서 콘솔·페이지 에러 0, 넘침 0, `tel:` 0건, 폼 문자 본문·복사, 시뮬레이터 재계산(50건·40,000원·10% → 12개월 2,400,000원) 확인

## 2026-12-18 v4 — 요금제 전체 · 개통실패 20종 · 셀프개통 13단계 · 창업 복제 데모

개통마켓(트윈스통신) 홈페이지 해부 보고서(`saebom/benchmark/ntelact-deep-ia-teardown-2026-12-18.md`)의 개선안 중 **전환 직결 4개**를 개통언니 사이트에 넣고, 메뉴를 8개로 정리했습니다.

### 1) `/plans` (plans.html) — 요금제 전체 78종
- 데이터: `saebom/unni-plans-2026-12-18.tsv` — 2026-12-18 02:2x, 앤텔레콤 인증 온라인 판매점 요금제 페이지에서 **KT 63종 · LG 15종**을 직접 확인해 옮겼습니다(가격·데이터·통화·문자 원문 기준).
- 필터 3단: **통신망(KT/LG) · 요금방식(선불/후불) · 데이터·용도(번호·소용량 3GB 미만 / 3~15GB / 15GB 초과 / 태블릿)**. 누르면 카드가 즉시 걸러지고 카운터가 바뀝니다.
- 상단 **파란 안내 박스**: ① 기본요금제(3만 원 이하)는 본인인증·수신 위주 ② **12,100원 기본요금제로 한 달 먼저 써본 뒤 다음 달 39,600원 무제한으로 올릴 수 있음**(올리는 변경만 월 1회 · LG망은 30일 채워 잔액 0에서 · 396·459 프로모션 조건은 개통 시점 안내 우선) ③ "기본제공"도 부가·영상통화는 30~300분 한도.
- 카드마다 **용도 한 줄**("번호만 살려두고 싶을 때", "쿠팡캐쉬 혜택까지") + `이 요금제로 신청` → **`/#apply?plan=요금제명`**. 개통마켓이 UUID를 그대로 넣는 버그와 달리 **요금제 이름**이 문자 본문에 들어갑니다.
- 정렬: 선불 먼저 → 가격 오름차순(같은 스펙·다른 브랜드 혜택 요금제가 나란히 오도록).
- 생성기: `saebom/build-unni-plans.py` (데이터 파일 고치고 재실행하면 78장 재생성).

### 2) `/guide/errors` (guide/errors/index.html) — 개통실패 해결 20종
- 구성: 검색창 + 빠른 키워드 7개(미납·번호이동·안면인증·유심·시간초과·신분증·가입제한) + 탭(전체 20 / 공통 8 / 안면인증 5 / KT망 4 / LG망 3).
- 카드 형식: **증상 → 원인 → 해결 3줄** + 관련 가이드 링크. 숫자·기준일은 2026-12-18 앤텔레콤 안내 기준.
- 넣은 20종: 개통 시간, 필수항목, 180일 3회선, 미납(선불/후불), 스패머, 엠세이퍼 가입제한, 신분증 발급일자, 실명인증 / 안면인증 3분·10분 초과, 사본 신분증, 재시도 초과, 얼굴인식 실패, 미지원 신분증 / K망 USIM·미성년자·법인·보이스피싱·번호이동 사전동의 / L망 NICE 실명등록·선불 4회선·사전동의 30분.
- 생성기: `saebom/build-unni-errors.py`.

### 3) `/guide/self-open` (guide/self-open.html) — 셀프개통 13단계 실화면
- 1호 사이트(본점)의 13단계 가이드를 **개통언니 톤·번호·카톡·도메인으로 이식**했습니다(본문만 옮기고 헤더·푸터·모바일바는 개통언니 공통 조각). 캡처 13장은 `assets/guide/step-01~13.webp`.
- 상단에 **최종 수정일 2026-12-18 · 앤텔레콤 안내 기준** + **결론부터 ①②③** 박스, 히어로에 **지금 접수 가능 여부(한국 시간 기준) 카드**.
- 이식기: `saebom/port-unni-guide-dealer.py` (치환 목록 포함).

### 4) `/dealers/sample` (dealers/sample.html) — 창업·제휴 복제 데모
- 이름(상호)·담당 지역·문자 번호를 넣으면 **파트너 사이트 미리보기와 문자 버튼이 그 자리에서 바뀝니다**(서버 전송·저장 없음).
- 116만 원 구성 · 거점 7곳 · 블로그 5편 · 13단계 · **요금제 78종 · 오류해결 20종**까지 복제 범위로 안내. `partner.html` 히어로에 데모 링크를 넣었습니다.

### 5) 메뉴 정리 (전 페이지 공통)
- 상단 메뉴 8개: `요금제` · `개통 자격진단` · `셀프개통 13단계` · `오류해결` · `유심 가이드` · `거점 지역` · `매거진` · `창업·제휴`.
- `10초 진단` + `자격진단` 두 항목을 **`개통 자격진단` 하나로 통합**(홈·블로그는 `index.html#apply`, 거점 7장은 지역 자가진단 `#diag`).
- **`파트너` → `창업·제휴`** 로 이름 변경(경로 `/partner` 유지).
- 1201~1400px에서 메뉴가 두 줄로 접히지 않도록 여백·글자 크기를 미세 조정. 1200px 이하에서는 기존과 같이 메뉴가 숨고 카톡·문자 버튼만 남습니다.
- 푸터 '바로 연결'에 요금제·오류해결·13단계 링크 추가.

### 6) 검증 · 배포
- `saebom/gaetong-unni-verify-v4.py` — 9페이지 × 1280/390에서 콘솔·페이지·요청 에러 0, 가로 넘침 0, `.reveal` 미노출 0 / 1201·1280·1440px 메뉴 한 줄 / 필터 4조합·초기화 / 오류 검색·빈 상태·탭·키워드 / `#apply?plan=` 프리필(미리보기·sms 링크) / 복제 데모 변경 / 접수 상태 카드 / 내부 링크·앵커 0건 / `tel:` 0건 / 1호 브랜드 번호(010-7703-4456) 0건 / 인증 메타태그 19페이지 유지 / `_redirects`·`sitemap`.
  - 실행: `LD_LIBRARY_PATH=/workspace/.tmp/libroot/usr/lib/x86_64-linux-gnu python3 gaetong-unni-verify-v4.py` → **PASS**
- CSS: 1호 사이트 CSS의 `sg-*`(13단계)·`dl-*`(복제 데모) 규칙을 개통언니 팔레트로 변환해 이식 + 신규 블록. `saebom/build-unni-css.py`가 `styles.css` 끝의 `[V4-BLOCK]`만 교체합니다(멱등).
- 메뉴·푸터 일괄 반영: `saebom/patch-unni-nav.py`(생성기 템플릿도 함께 수정되어 재생성해도 유지).


## 링크 정리 (2026-12-18)

- 거점 7장·index 푸터에 남아 있던 `https://blog.naver.com/saebomtelecom`을 `https://blog.naver.com/phoneunni`로 통일했습니다(생성기 `gaetong-unni-region-pages.py`의 `BLOG` 상수도 함께 수정).
- 상단 메뉴가 10개가 되면서 데스크톱 메뉴가 두 줄로 접히지 않도록 링크 좌우 여백을 10px로 줄이고, 메뉴가 숨는 폭을 1080px → **1200px**로 올렸습니다.

## 확인한 자료 (2026.12.12 기준)

- 앤텔레콤 인증 온라인 판매점 메인: https://www.n-telecom.co.kr/phoneunni
  - 추천 요금제 6종, 진행 중 이벤트 3건
- 전체 요금제: https://www.n-telecom.co.kr/phoneunni/view/plan/phone_plan.aspx (K망 63종 / L망 15종)
- 유심 구매·바로유심 판매처: https://www.n-telecom.co.kr/phoneunni/view/buyusim/buyusim_step1.aspx
  - 바로배송유심 5,500원 / 일반유심 6,600원 / NFC유심 8,800원, NFC 유심 3G 미지원

## 페이지에 넣은 사실과 주의점

- 개통 접수: **신규 매일 08:00~21:50 / 번호이동 월~토 10:00~19:50** (일·신정·설날·추석 당일 번호이동 제외)
- 상담 접수: **문자·카카오톡 24시간 접수**(사이트에 `tel:` 링크 없음), 상담·답변은 **매일 09:00~23:59(연중무휴)**
- 유심: KT 바로유심 **8,800원**(CU·GS25·이마트24·세븐일레븐), LG 모두의 원칩 **8,800원**(이마트24·스토리웨이)
  - L망 원칩은 앤텔레콤 안내 페이지에 금액 표기가 없어 **매장별 가격·재고가 다를 수 있다는 안내**를 함께 넣었습니다.
- 이벤트: 편의점 바로유심 구매 후 K망 RS요금제 개통 시 **최대 2만 원**(1만 원 × 2회), 2026.06.01~12.31
  - 제외: 표준·기본1·기본2·실속데이터1·패드 / 12월 개통분 지급 일정은 미공지 상태로 표기
- 가입제한 해제: 엠세이퍼·PASS·카카오뱅크, **09:00~22:00, 본인만 가능**
- 정지 요금: KT망 선불 **1일 146원**(2026.12.7부터), 후불 월 4,400원, 군입대 무료
- 개통 후: **완료 확인 → 유심 장착 → 재부팅 2~3회 → 당일 첫 충전**
- 사업자등록번호·주소는 확인된 자료가 없어 **넣지 않았습니다.** (앤텔레콤 사업자 정보는 판매점 정보가 아니므로 표기하지 않음)

## 안전 장치

- 상담·개통 링크는 모두 새 창(`target="_blank" rel="noopener"`)으로 열립니다.
- 신분증 사본·인증번호·주민등록번호를 먼저 요구하지 않는다는 안내를 푸터에 넣었습니다.
- “무조건 개통됩니다” 같은 단정 표현은 쓰지 않았습니다.

## 브라우저 지원

Chrome · Edge · Safari · Samsung Internet 최신 버전 기준으로 확인했습니다.
(`:has()` 선택자는 최신 브라우저에서만 동작하며, 없어도 체크 표시와 결과 문구는 자바스크립트로 정상 동작합니다.)

## 3대 무기 — 한 달 먼저 써보기 · 친구 추천 5,000원 · 후기 인증 첫 충전 10% (2026-12-18 · **2026-12-31 종료 → 2027 신년 K망 후불 +10GB 카드로 교체**)

- **① 12,100원 한 달 먼저 써보기 → 다음 달 39,600원 무제한**: `index.html`·`plans.html`의 `#benefits` 첫 카드(`#try-first`). 30일(12,100원·300MB·통화 50분·문자 30건) → 다음 달 충전 때 39,600원 무제한(10.3GB+3Mbps). 올리는 변경만 월 1회, LG망은 30일을 다 채워 잔액 0에서, 약정·위약금 0원. `/plans` 파란 안내 박스·`guide/errors`의 기존 '396·459 개통할 때만' 문구는 이 정책에 맞게 정정했습니다.
- **② 친구 추천 둘 다 5,000원 (3개월 유지 기준)**: `#benefits` 둘째 카드(`#refer-friend`). 친구가 개통 문의 때 카톡·문자에 소개인 이름·번호를 남기고 친구 회선이 3개월 이상 정상 유지되면 각각 5,000원(상품권 또는 다음 충전 대납). `partner.html` 히어로 아래 `.bn-partner-note`에서 창업·제휴(딜러) 수수료와 별개 제도임을 명시.
- **[종료 2026-12-31] ③ 후기 인증 + 30일 이상 개통 시 첫 충전금 10% 지원 (첫 충전 1회 한정 · 1인 1회)**: `#benefits` 셋째 카드(`#review`) — 🎉 오픈 기념 연말 한정 이벤트(2026-12-31까지). 구글 리뷰·인스타그램 스토리·카톡 후기 중 1가지 인증, 파주 개통이든 전국 75개 방문센터 개통이든 카톡으로 직접 처리.
- 스타일: `styles.css` 끝 `/* WEAPONS-2026-12-18 START */ ~ END`. 생성기 `saebom/build-weapons-2026-12-18.py`(재실행 안전, 마커 `WEAPONS:BENEFITS`·`WEAPONS:PARTNER-NOTE`), 검증 `saebom/verify-weapons-2026-12-18.py`.


## 방문센터 75곳 개별 페이지 `/centers/{slug}/` (2026-12-18)

- `centers.html`의 검증된 앤텔레콤 대리점 75곳을 **센터마다 개별 SEO 페이지** `/centers/{slug}/index.html`로 생성(75장, slug는 `/centers`의 영문 지점명 기반 — 3개 사이트 공통 slug: 예 `gasan-station-bp`).
- 각 페이지 구성: 센터명·시도/시군구 뱃지 → **"개통하는 언니가 전국 앤텔레콤 대리점(BP) 방문 예약을 무료로 연결해 드려요"** 정직 안내(직영 매장 아님) → 문자 10초 예약(`sms:01056254465`, 센터명 자동 프리필 + PC 모달) · 카톡 1:1 예약 → 예약 3단계 → 방문 전 준비물 체크(신분증 원본·ARC/여권·유심 8,800원·예약 코드) → 접수 시간(신규 08:00~21:50 · 번호이동 월~토 10:00~19:50) → FAQ → 같은 권역 다른 센터 3~5곳 → 전체 목록 링크. 공통 헤더·모바일 햄버거·푸터·모바일바·`styles.css`·`script.js`·Breadcrumb/LocalBusiness/FAQPage JSON-LD.
- **개통언니 사이트 규칙 유지: 75장 전체에 '새봄통신' 0건.**
- `centers.html` 카드: 제목 링크(`a.ct-link`) + `센터 안내 보기 →`(`a.ct-more`) + 카드 클릭 이동 스크립트(`CENTER-CARD-LINK 2026-12-18`). `styles.css` 끝 `/* CENTER-DETAIL-2026-12-18 START */ ~ END`.
- `sitemap.xml`에 75개 센터 URL(`/centers/{slug}/`) 추가, `_redirects`에 `/centers/ /centers 301`.
- 생성기 `saebom/build-centers-guide-2026-12-18.py`(재실행 안전) · 검증 `saebom/verify-centers-guide-2026-12-18.py`.


## 2단계 — 가이드 5종 신설 + 오류 42종 확장 + eSIM 원스톱 (2026-12-18)

- **가이드 5종 신설**(`guide/<slug>/index.html`, 주소 `/guide/<slug>/`): `face-auth`(안면인증 7단계·접속 3가지·3회 실패 건너뛰기·실패 원인 8가지 표·FAQ 9) · `line-limit`(180일 한도표 내국인 3·외국인 2·법인 4회선, credit.or.kr 조회, 엠세이퍼 가입제한 09:00~22:00 해제) · `prepaid-cancel`(잔액 0원→15일 수신 전용→30일 후 자동해지=총 45일, 해지 방식별 재개통, 일시정지 하루 146원·연 2회·90일) · `extra-services`(KT망 부가서비스 8종 단가표·LG망 차이·해외로밍·신청/해지) · `esim`(아래).
- **eSIM(`/guide/esim/`) — 현장 확인 반영**: **L망(LG U+) 선불·후불만 개통**(K망 eSIM 미지원) · 만 19세 이상 내국인 · **본인 명의 번호 보유자만**(타인 명의·타인 명의 유심 혼용 불가) · `*#06#` EID 확인 · 1폰 2번호 6대 활용 · 모델번호+OMD 일련번호 입력 + 발급비 2,750원 · Wi-Fi에서 프로파일 다운로드/QR 등록 · 주의사항(삭제≠해지, NFC 교통카드 미지원, 기변 재발급 2,750원, 동시 통화 불가 등).
  - 상단 **개통 전 필수 조건 체크 4가지** → **원스톱 4단계 플로우**(① `*#06#` EID 확인 → ② L망(LG U+) 선택 → ③ [유심보유 → 유심유형: ESIM] → ④ 발급비 2,750원 결제·프로파일 다운로드) → 바로 아래 주 CTA **`⚡ 상담 없이 바로 eSIM 셀프개통 시작하기`**(`https://www.n-telecom.co.kr/phoneunni`, 새창, 전용 링크 안내) → 보조 버튼 `막힐 때만` 카톡/문자 문의.
  - 상단·하단에 "접수 전 카톡·문자로 단말기 및 현재 망 지원 여부를 먼저 확인해 드립니다" 안내.
- **`/guide/errors/` 20종 → 42종**: 공통 12 · 안면인증 10 · K망(KT) 5 · L망(LG) 5 · K번호이동 5 · L번호이동 5. 필터 탭 7개(전체/공통/안면인증/K망(KT)/L망(LG)/K번호이동/L번호이동), 검색은 42종 전수 동작(real-time), 상단 **필독 블록**(안면인증 3분/10분, 아이폰 1회성 링크).
- **연결**: 전 페이지 푸터에 `📚 가이드 모음` 허브(7링크) · `index.html`과 `/guide/self-open/`에 **eSIM 배너**(`#esim`, 4단계·후킹·주 CTA) · 각 가이드 하단에 관련 가이드 링크 · `sitemap.xml`에 5 URL 추가(`/guide/face-auth/` `/guide/line-limit/` `/guide/prepaid-cancel/` `/guide/extra-services/` `/guide/esim/`).
- 생성기 `saebom/build-guides42-2026-12-18.py`(+`guides42_errors_data.py`·`guides42_guides_data.py`·`guides42_existing.json`) · 검증 `saebom/verify-guides42-2026-12-18.py`(831항목: 정적 479 + Playwright 로컬 352) · CSS `styles.css` 끝 `/* ==== GUIDES42-2026-12-18 START ==== */`.
