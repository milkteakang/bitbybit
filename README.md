# bitbybit

Wanted Design System(WDS, Montage 테마)을 기반으로, 개인적인 용도에 맞게 추가·수정해서 만든 CSS 라이브러리와 HTML 가이드 사이트입니다.  
컴포넌트와 컬러 팔레트·토큰 문서를 한 곳에서 확인할 수 있습니다.

공식 구현이 아니며, Wanted Design System 및 Montage 의 저작권은 Wanted Lab 에 있습니다.

- 데모(샘플 페이지): https://milkteakang.github.io/bitbybit/
- 매뉴얼: https://milkteakang.github.io/bitbybit/manual/

## 스택

HTML, Vite, Tailwind CSS v4, `@montage-ui/theme`, Pretendard, Heroicons(인라인 SVG)

## 실행

```bash
npm install
npm run dev      # http://localhost:5432
```

`dev`/`build` 시 `scripts/gen-tokens.mjs`가 `@montage-ui/theme`에서 토큰을 생성합니다.

- 시맨틱·atomic 토큰: `--wds-*`
- 색상 팔레트: `--color-{이름}-{단계}` (이름 12색 × 단계 `025 ~ 975`, 예: `bg-blue-500`). WDS atomic 색에서 파생하며 없는 단계는 보간합니다.

## 빌드

```bash
npm install
npm run build        # 문서 사이트(dist/) + 라이브러리(dist/lib/)
npm run build:lib    # 라이브러리만
npm run preview      # 빌드한 사이트 확인 (http://localhost:5432)
```

라이브러리 결과물:

```
dist/lib/
├── bitbybit.css     # 토큰 + 컴포넌트 클래스
├── bitbybit.js      # 모달·토스트·탭·드롭다운 등 동작
└── fonts/           # Pretendard (bitbybit.css 가 상대 경로로 참조)
```

## HTML 에서 import

`dist/lib/` 폴더를 통째로 프로젝트에 복사합니다(여기서는 `lib/`).

```html
<!doctype html>
<html lang="ko">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <link rel="stylesheet" href="lib/bitbybit.css">
    <script src="lib/bitbybit.js" defer></script>
</head>
<body>
    <button class="wds-btn">확인</button>
</body>
</html>
```

## 태그 샘플

```html
<!-- 버튼 · 배지 · 칩 -->
<button class="wds-btn">확인</button>
<button class="wds-btn wds-btn-outlined wds-red wds-lg">삭제</button>
<button class="wds-btn wds-btn-text wds-gray">취소</button>
<span class="wds-badge wds-green">완료</span>
<button class="wds-chip" aria-pressed="false" data-wds-toggle>필터</button>

<!-- 입력 -->
<label class="wds-field">
    <span class="wds-label">이름</span>
    <input class="wds-input" placeholder="이름 입력">
    <span class="wds-helper">실명을 입력하세요</span>
</label>
<textarea class="wds-textarea" rows="3"></textarea>
<select class="wds-input"><option>서울</option><option>부산</option></select>

<!-- 체크박스 · 라디오 · 스위치 -->
<label class="wds-check"><input type="checkbox" class="wds-checkbox"> 동의</label>
<label class="wds-check"><input type="radio" class="wds-radio" name="r"> 항목</label>
<label class="wds-check"><input type="checkbox" class="wds-switch" role="switch"> 알림</label>

<!-- 알림 · 카드 -->
<div class="wds-alert wds-orange" role="alert">
    <p class="wds-alert-title">알림</p>
    <p class="wds-alert-body">저장하지 않은 변경 사항이 있습니다.</p>
</div>
<section class="wds-card">
    <h3 class="wds-card-title">제목</h3>
    <div class="wds-card-body">본문</div>
    <footer class="wds-card-footer"><button class="wds-btn">확인</button></footer>
</section>

<!-- 탭 -->
<div role="tablist" class="wds-tabs">
    <button role="tab" class="wds-tab" aria-selected="true" data-wds-panel="#p1">목록</button>
    <button role="tab" class="wds-tab" aria-selected="false" data-wds-panel="#p2">설정</button>
</div>
<div id="p1">목록 내용</div>
<div id="p2" hidden>설정 내용</div>

<!-- 표 (헤더 클릭 정렬) -->
<div class="wds-table-wrap wds-table-bordered">
    <table class="wds-table wds-table-striped wds-table-hover">
        <thead><tr><th data-wds-sort>이름</th><th data-wds-sort>나이</th></tr></thead>
        <tbody><tr><td>김하나</td><td>31</td></tr></tbody>
    </table>
</div>

<!-- 모달 -->
<button class="wds-btn" data-wds-open="#modal">모달 열기</button>
<dialog class="wds-modal" id="modal">
    <h3 class="wds-modal-title">제목</h3>
    <div class="wds-modal-body">내용</div>
    <footer class="wds-modal-footer"><button class="wds-btn" data-wds-close>닫기</button></footer>
</dialog>

<!-- 토스트 -->
<button class="wds-btn" data-wds-toast="저장했습니다" data-wds-color="green">저장</button>
<script>
    // JS 로 띄울 때 (bitbybit.js 로드 이후에 호출)
    addEventListener('DOMContentLoaded', () => bitbybit.toast('불러왔습니다', { color: 'blue', duration: 3000 }))
</script>
```

### 클래스 · 속성

- 크기: `wds-lg` `wds-md` `wds-sm`(기본) `wds-xs`
- 색: `wds-{색 이름}` (아래 색 이름과 동일)
- 전체 클래스: `src/styles/components.css`, 사용 예: `examples/index.html`
- JS 는 동작이 있는 것만 필요합니다: `data-wds-open="#id"` / `data-wds-close` (모달), `data-wds-toast="메시지"`, `data-wds-toggle` (눌림 상태), `data-wds-panel="#id"` (탭), `th[data-wds-sort]` (표 정렬), `details.wds-dropdown` (커스텀 셀렉트), `data-wds-autocomplete`, `data-wds-tree`, `data-wds-group` (하나만 선택)
- 아이콘은 포함하지 않습니다. SVG 를 직접 넣으세요.
- 다크 모드: `<html class="dark">`

## 색상 사용

컴포넌트에 `wds-{색 이름}` 클래스를 붙입니다.

```html
<button class="wds-btn wds-blue">확인</button>
<span class="wds-badge wds-green">완료</span>
<input class="wds-input wds-red">
```

색 이름: `blue` `sky` `cyan` `green` `lime` `orange` `vermilion` `red` `pink` `purple` `violet` `gray`

## 구조

- `index.html` — 샘플 페이지
- `manual/` — 컴포넌트·토큰 문서 (HTML)
- `src/styles` — 테마·토큰·컴포넌트 CSS
- `src/lib` — 라이브러리 진입점과 동작 스크립트
- `src/site` — 문서 사이트 스크립트. `layout.js` 가 헤더·사이드바를 끼워 넣습니다

새 문서 페이지는 HTML 을 만들고 `src/site/layout.js` 의 `NAV` 에 추가합니다. Code 탭은 Preview 의 HTML 을 그대로 보여줍니다. Colors · Typography 페이지의 값은 정적이라 토큰이 바뀌면 직접 고쳐야 합니다.
