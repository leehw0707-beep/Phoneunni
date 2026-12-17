# 개통하는 언니 — 공식 랜딩페이지

미납·정지·유심 고민 상담부터 비대면 개통까지 한 페이지에서 이어지는 새봄통신 2호 브랜드 `개통하는 언니`의 랜딩페이지입니다.

## 폴더 구성

```
gaetong-unni-site/
├─ index.html          # 메인 랜딩 (10초 자가진단 · 자격진단 신청 폼 · 준비물 체크 · 요금제 · 거점 지역 7곳 · FAQ · 파트너 배너)
├─ blog.html           # 매거진(/blog) — 개통언니 글 목록 (최신 글 + 지난 글 4편 + 지역 연결)
├─ blog/               # 글 상세 5편 (/blog/post-01-msafer ~ /blog/post-05-esim)
├─ partner.html        # 파트너(/partner) — 대리점 창업 안내 (116만 원 구성 · 3축 · 예상 수입 시뮬레이터 · FAQ)
├─ paju.html           # 거점 지역 7장 — 파주 (/paju)
├─ geumchon.html       # 금촌 (/geumchon)
├─ unjeong.html        # 운정 (/unjeong)
├─ ilsan.html          # 일산 (/ilsan)
├─ goyang.html         # 고양 (/goyang)
├─ gimpo.html          # 김포 (/gimpo)
├─ eunpyeong.html      # 은평 (/eunpyeong)
├─ styles.css          # 디자인 (크림 · 코랄 · 네이비) — 모든 페이지가 같이 씀
├─ script.js           # 10초 자가진단 · 자격진단 폼(문자 본문 생성·복사) · 30초 체크 · 수입 시뮬레이터 · 탭 · FAQ 아코디언 · 스크롤 효과
├─ _redirects          # Netlify: /partner · 지역 7곳 · /blog · 글 5편(슬래시 포함) → 각 html (200)
├─ sitemap.xml         # 15 URL (홈 · /blog · 글 5편 · partner · 지역 7)
├─ robots.txt          # 전체 허용 + sitemap 위치
├─ assets/
│  ├─ unni-profile-xmas.png/.webp   # 히어로 인물 이미지 (원본 + 최적화)
│  ├─ unni-cta-banner.png/.webp     # 하단 CTA 배너 (원본 + 최적화)
│  └─ unni-post01-steps.png/.webp   # 가입제한 해제 3단계 안내
└─ README.md
```

빌드 과정이 없는 **정적 사이트**입니다. `index.html` 하나만 열어도 동작하고, 폴더를 그대로 올리면 됩니다.

## 배포 방법 (3가지 중 하나, 모두 무료)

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
| 개통 페이지 링크 | 모든 `https://www.n-telecom.co.kr/saebom` |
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

- 주소: `/paju` `/geumchon` `/unjeong` `/ilsan` `/goyang` `/gimpo` `/eunpyeong` (`_redirects`로 200 리라이트, 슬래시 주소 포함)
- 구성: 빵부스러기 → 지역 히어로(문자 10초 예약·카톡 1분 상담·셀프개통) → 한눈에 보기 표 → 10초 진단 → 어떤 상황이면 → 동네별로 확인할 것 → 3단계 개통 → 지역 요금제 4개 → 문자 예약 패널(지역 프리필 미리보기) → 인근 지역 카드 → 지역 FAQ 5문항 → 마무리 CTA
- 문자 버튼은 전부 `sms:01056254465?body=...`이고 본문에 `지역:파주`처럼 **지역명이 자동으로 들어갑니다**(`[개통언니 개통·상담 예약]` / 이름 / 지역 / 문의 내용 / 희망 시간).
- 지역별로 생활권·역·유심 구매처·요금제·FAQ를 다르게 썼습니다. 확인된 주소·후기·개통 건수는 넣지 않았고, 대면 상담은 "문자로 예약하면 확정된 시간·장소를 회신"으로만 안내합니다.
- 생성기: `saebom/gaetong-unni-region-pages.py` + 데이터 `saebom/gaetong-unni-region-data.py` (문구 고칠 때는 데이터 파일 → 재생성)
- 검증: `saebom/gaetong-unni-region-verify.py` (9페이지 × 데스크톱·모바일, 콘솔 에러·링크·넘침·자가진단 전 경로 확인)

## 매거진 (blog.html → /blog)

- 주소: `https://phoneunni.netlify.app/blog` (`_redirects`로 200 리라이트, `/blog/` 포함)
- 글 5편: `/blog/post-01-msafer` `/blog/post-02-sunday` `/blog/post-03-plans` `/blog/post-04-closed` `/blog/post-05-esim`
- 구성: 빵부스러기 → 글 히어로(분류·제목·리드·날짜·읽는 시간·대표사진) → **핵심 요약 표** → 목차 → 본문(소제목 앵커) → 자주 나오는 질문(아코디언 + FAQPage JSON-LD) → CTA 카드(문자 10초 예약·카톡 1분 상담·셀프개통) → 거점 지역 7곳 연결 → 이전·다음 글
- 글마다 `Article` + `BreadcrumbList`(+ `FAQPage`) JSON-LD, 목록은 `CollectionPage` + `ItemList` JSON-LD
- 본문 출처: 1·2호는 `saebom/unni-post-01.txt`·`unni-post-02.txt`, 3·4·5호는 `saebom/unni-post-0N-body.html` (네이버 인라인 서식을 사이트 클래스로 변환)
- 상단 메뉴·푸터에 `매거진` 링크 추가(모든 페이지), 지역 페이지 생성기(`gaetong-unni-region-pages.py`) 템플릿에도 반영
- 생성기: `saebom/build-unni-blog.py` (글 정보·요약·사진은 스크립트 상단 `POSTS`에서 수정) → `python3 build-unni-blog.py`
- 검증: `saebom/gaetong-unni-blog-verify.py` (15페이지 × 데스크톱·모바일, 콘솔 에러·4xx·넘침·tel: 0건·JSON-LD·아코디언·_redirects·sitemap)
- 새 글을 추가할 때: `POSTS`에 항목 추가 → 스크립트 실행 → `_redirects`·`sitemap.xml`에 URL 추가 → zip 재압축

## 파트너 페이지 (partner.html → /partner)

- 주소: `https://phoneunni.netlify.app/partner` (Netlify는 `partner.html`을 `/partner`로도 열어주고, `_redirects`로 한 번 더 고정했습니다)
- 구성: 히어로(116만 원 · KT·LG · 온·오프라인) → 01 핵심 조건 4장 → 02 맞는 사람 4장 → 03 업무 흐름 4단계 → **04 세 가지 축(통신·아이몰세븐·엠보임) + 통신 단일 대리점 비교표** → 05 지원 범위 → 06 비용 구조(66만 원 + 50만 원 = 116만 원) → **07 예상 수입 시뮬레이터** → 08 FAQ 7문항 → 마무리 CTA
- 문의: 카카오톡 `https://pf.kakao.com/_gTDxmX/chat` 에 **'창업 문의'**, 문자 `010-5625-4465` (2026-12-17부터 전화 버튼 제거 · 문자 예약 버튼으로 전환, 답변은 평일 09:30~18:30, 점심 12:30~14:30 제외)
- 문구 원칙: “15년 경력” 같은 확인되지 않은 경력, 수익 보장, 다단계식 표현은 넣지 않았습니다. 수익은 **고객의 실제 개통·충전 + 앤텔레콤/NRC 공식 정산 기준**에 따른다고만 적고, 쇼핑몰(아이몰세븐)·화상교육(엠보임)은 **연계 준비 단계**로 표시했습니다.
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
- 전제: 매월 같은 건수로 개통하고, 개통 고객이 계속 같은 금액을 충전한다고 가정. 해지·미충전은 유지율(기본 85%)로 반영. 정산율·유지율은 **계산용 임의 가정값**이며, 화면 하단에 “가정치 시뮬레이션, 실제 정산율·프로모션·구간 기준은 본사·센터 정책 / 어떤 수익도 보장하지 않음”을 명시했습니다.
- 초기 진입 116만 원은 수입 숫자에 더하지 않고 **회수 시점 계산에만** 씁니다.
- 기본값 예시: 20건 · 30,000원 · 8% · 85% → 1개월 48,000원 / 12개월 274,483원(114회선) / 36개월 누적 9,711,885원 / 회수 8개월차
- 수정 위치: `partner.html`의 `#sim` 마크업(기본값 = JS 없이도 보이는 값) + `script.js`의 `initSim`(슬라이더 범위·계산식)
- 검증: `saebom/gaetong-unni-verify-v3.py` — index·partner·paju × 1280/390에서 콘솔·페이지 에러 0, 넘침 0, `tel:` 0건, 폼 문자 본문·복사, 시뮬레이터 재계산(50건·40,000원·10% → 12개월 2,400,000원) 확인

## 링크 정리 (2026-12-18)

- 거점 7장·index 푸터에 남아 있던 `https://blog.naver.com/saebomtelecom`을 `https://blog.naver.com/phoneunni`로 통일했습니다(생성기 `gaetong-unni-region-pages.py`의 `BLOG` 상수도 함께 수정).
- 상단 메뉴가 10개가 되면서 데스크톱 메뉴가 두 줄로 접히지 않도록 링크 좌우 여백을 10px로 줄이고, 메뉴가 숨는 폭을 1080px → **1200px**로 올렸습니다.

## 확인한 공식 자료 (2026.12.12 기준)

- 앤텔레콤 인증 온라인 판매점(새봄통신) 메인: https://www.n-telecom.co.kr/saebom
  - 추천 요금제 6종, 진행 중 이벤트 3건
- 전체 요금제: https://www.n-telecom.co.kr/saebom/view/plan/phone_plan.aspx (K망 63종 / L망 15종)
- 유심 구매·바로유심 판매처: https://www.n-telecom.co.kr/saebom/view/buyusim/buyusim_step1.aspx
  - 바로배송유심 5,500원 / 일반유심 6,600원 / NFC유심 8,800원, NFC 유심 3G 미지원

## 페이지에 넣은 사실과 주의점

- 개통 접수: **신규 매일 08:00~21:50 / 번호이동 월~토 10:00~19:50** (일·신정·설날·추석 당일 번호이동 제외)
- 상담 접수: **문자·카카오톡 24시간 접수**(사이트에 `tel:` 링크 없음), 답변은 **평일 09:30~18:30, 점심 12:30~14:30 제외**
- 유심: KT 바로유심 **8,800원**(CU·GS25·이마트24·세븐일레븐), LG 모두의 원칩 **8,800원**(이마트24·스토리웨이)
  - L망 원칩은 공식 페이지에 금액 표기가 없어 **매장별 가격·재고가 다를 수 있다는 안내**를 함께 넣었습니다.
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
