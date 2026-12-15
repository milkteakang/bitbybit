# bitbybit

WDS(Montage 테마 기반) 디자인 시스템 Vue 가이드 사이트입니다.  
컴포넌트와 컬러 팔레트·토큰 문서를 한 곳에서 확인할 수 있습니다.

## 스택

Vue 3, Vue Router, Vite, Tailwind CSS v4, `@montage-ui/theme`, Pretendard, Heroicons

## 실행

```bash
npm install
npm run dev      # http://localhost:5432
npm run build
npm run preview
```

`dev`/`build` 시 `scripts/gen-tokens.mjs`가 `@montage-ui/theme`에서 토큰을 생성합니다.

- 시맨틱·atomic 토큰: `--wds-*`
- 색상 팔레트: `--color-{이름}-{단계}` (이름 12색 × 단계 `025 ~ 975`, 예: `bg-blue-500`). WDS atomic 색에서 파생하며 없는 단계는 보간합니다.

## 색상 사용

컴포넌트의 `color` prop 에 팔레트 색 이름을 지정합니다.

```vue
<WButton color="blue">확인</WButton>
<WBadge color="green">완료</WBadge>
<WTextField color="red" />
```

색 이름: `blue` `sky` `cyan` `green` `lime` `orange` `vermilion` `red` `pink` `purple` `violet` `gray`

동적으로 조합하는 클래스(`bg-${color}-500` 등)는 `gen-tokens.mjs`가 `@source inline`으로 함께 생성합니다. 새 변형(예: `focus:ring`)을 쓰려면 그 목록에 추가하세요.

## 구조

- `src/pages` — 컴포넌트·색상 문서 페이지
- `src/components` — 문서용(`doc`)·레이아웃(`layout`)·UI(`ui`) 컴포넌트
- `src/layouts` — 페이지 레이아웃
- `src/styles` — 스타일
- `src/routes.js` — 라우트 정의
