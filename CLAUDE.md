# CLAUDE.md — common_manual_global

## 수정 범위 규칙

- 작업 시작 시 사용자가 **국가(US/CA/AU/KR/JP)**를 지정하면, 해당 국가에 포함된 메뉴만 수정 또는 추가할 것
- 국가 지정 없이 작업 요청이 오면 먼저 어떤 국가인지 확인할 것

## 문서 작업 규칙

- **sidebar_label 변경 시 H1 제목도 반드시 동일하게 맞출 것** (이모지 제외)
- sidebar_label, H1, _category_.json 변경 시 해당 `-ca.md`, `-au.md` stub 파일도 함께 수정
- 문서 삭제 시 원본 + `-ca.md`, `-au.md` stub 파일 모두 삭제
- 대량 파일 수정은 Node.js 스크립트로 일괄 처리 (Edit 반복 금지)

## 국가별 문서 구조

- `docs/` 원본 = US 버전 (`countries: [us]`)
- `-ca.md` = CA stub (`countries: [ca]`)
- `-au.md` = AU stub (`countries: [au]`)
- `-kr.md` = KR stub (`countries: [kr]`) — KR은 **Common, Report, Store Management 메뉴만** 운영 (나머지 navbar는 `navbar-hide-kr`로 숨김)
- `-jp.md` = JP 문서 (`countries: [jp]`) — JP는 IIC BO가 아닌 **IPOS** 기준, **IPOS 메뉴만** 운영 (`docs/ipos/`, navbar `navbar-only-jp` · 나머지는 `navbar-hide-jp`로 숨김). US 원본 없이 `-jp.md`만 둠
- 국가 지정 URL: `/<국가>/<경로>` (예: `/jp/docs/ipos/maersk-wms-integration-jp`, `/au/docs/inventory/adjustment`) → vercel.json 리다이렉트로 `?country=` 전달 → `src/clientModules/countryFromUrl.js`가 국가 저장. 주소창에는 항상 `?country=<국가>`가 붙어 있어(드롭다운 변경·메뉴 이동 시 갱신) 그대로 복사해 전달 가능. 경로는 US 원본 경로를 써도 해당 국가 문서로 자동 이동
- stub 기본 내용: `> 이 문서는 준비 중입니다.`

## i18n 구조

- 기본 locale: `ko` (한국어) — `docs/` 및 config 라벨이 한국어
- 영문 전환: `i18n/en/` — navbar, category, docs 영문 번역
- 문서 영문: `i18n/en/docusaurus-plugin-content-docs/current/<docs와 같은 경로>.md` (없으면 영어 모드에서 한국어 원문이 표시됨)
- 사이드바 카테고리 영문: `i18n/en/docusaurus-plugin-content-docs/current.json` (`_category_.json` 라벨 변경 시 키도 갱신)
- navbar 라벨 변경 시 `i18n/en/docusaurus-theme-classic/navbar.json`도 업데이트

## 영문 번역 동기화 규칙 (필수)

- **한국어 문서(`docs/`)를 수정하면, 영문 번역이 있는 문서는 같은 작업에서 영문도 함께 수정**하고 `npm run i18n:stamp -- <docs 경로>`로 표시할 것
- 새 문서를 추가하면 해당 국가의 영문 번역 대상인지 확인 (현재 대상: AU)
- 배포 전 `npm run i18n:check -- --country au`로 누락(`No EN translation`) · 미반영(`KO changed after translation`) 확인
- 번역 규칙: 영문 문서는 `sidebar_label` · H1을 영어만, `label-sub` 한글 보조 표기 삭제, 이미지는 `@site/docs/<경로>/img/...`로 참조, 용어는 BO 영문 UI 라벨 그대로

## 일본어 번역 (ja)

- 대상: **JP 문서(`docs/ipos/*-jp.md`)만** — `i18n/ja/docusaurus-plugin-content-docs/current/<같은 경로>.md`. 나머지 문서는 일본어 모드에서 한국어 원문 표시
- 언어 메뉴의 `日本語`는 국가가 JP일 때만 보임 (`custom.css`의 `.dropdown__link[lang='ja']`)
- JP 한국어 문서를 수정하면 일본어도 함께 수정하고 `npm run i18n:stamp -- --locale ja <docs 경로>`, 확인은 `npm run i18n:check -- --locale ja`
- 번역 규칙: sidebar_label · H1은 일본어만, IPOS 화면 메뉴 · 버튼 · 메시지는 영어 라벨 그대로, 한글 보조 표기 삭제
- 로컬 확인: `npx docusaurus start --port 3335 --locale ja` → `/ja/docs/...`
