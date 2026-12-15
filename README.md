# bitbybit

WDS(Montage 테마 기반) 디자인 시스템 Vue 가이드 사이트입니다.  
컴포넌트와 컬러 토큰 문서를 한 곳에서 확인할 수 있습니다.

## 스택

Vue 3, Vue Router, Vite, Tailwind CSS v4, `@montage-ui/theme`, Pretendard, Heroicons

## 실행

```bash
npm install
npm run dev      # http://localhost:5432
npm run build
npm run preview
```

`dev`/`build` 시 `scripts/gen-tokens.mjs`가 `@montage-ui/theme`에서 컬러 토큰(`--wds-*`)을 생성합니다.

## 구조

- `src/pages` — 컴포넌트·토큰 문서 페이지
- `src/components` — 문서용(`doc`)·레이아웃(`layout`)·UI(`ui`) 컴포넌트
- `src/layouts` — 페이지 레이아웃
- `src/styles` — 스타일
- `src/routes.js` — 라우트 정의
