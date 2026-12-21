# Figma 컴포넌트 이식 현황

Wanted Design System(Community) Figma 의 컴포넌트를 Vue 3 + Tailwind v4 로 옮기는 작업의 진행 상황과 남은 일을 정리한다.

## 접속 정보

- Figma 파일: https://www.figma.com/design/4RVMEghAAHozMq9wXoFPE3/Wanted-Design-System--Community-
- 파일 키: `4RVMEghAAHozMq9wXoFPE3`
- 대상 페이지: `3 Component` (page id `16222:137705`)

## 토큰

- 프로젝트 루트 `.env` 에 `FIGMA_TOKEN`, `FIGMA_FILE_KEY` 로 저장되어 있다. `.env` 는 `.gitignore` 에 등록되어 커밋되지 않는다.
- 토큰 종류: Figma Personal access token. 필요한 권한은 `File content: Read-only` 하나다.
- 토큰이 채팅에 노출된 적이 있으므로 작업이 끝나면 Figma 설정(Settings → Security → Personal access tokens)에서 폐기하고 새로 발급한다.
- 토큰은 코드나 문서에 평문으로 쓰지 않는다. 요청 시 `X-Figma-Token` 헤더로만 전달한다.

## 읽는 방법

REST API 로 섹션 노드를 읽는다. `depth` 를 늘리면 변형(variant)별 크기, 라운드, 채우기 색까지 얻을 수 있다.

```
GET https://api.figma.com/v1/files/{FIGMA_FILE_KEY}/nodes?ids={노드ID}&depth=10
```

### 섹션 노드 ID

| 섹션 | 노드 ID | 상태 |
|---|---|---|
| 1 Layout | `16215:43042` | 읽지 못함 |
| 2 Action | `16215:35516` | 읽음, 구현 완료 |
| 3 Selection and Input | `16215:30100` | 읽음, 구현 완료 |
| 4 Content | `16215:25192` | 읽지 못함 |
| 5 Loading | `16215:24867` | 구조만 읽음, 상세 수치 미확인 |
| 6 Navigation | `16215:20255` | 읽음, 구현 완료 |
| 7 Feedback | `16215:19283` | 읽음, 구현 완료 |
| 8 Presentation | `16215:17599` | 읽음, 구현 완료 |

### Rate limit 주의

Figma starter 플랜은 한도가 매우 낮다. 요청 몇 번 만에 HTTP 429 가 나고 `retry-after` 가 수 일 단위로 내려온다.

- 2026-12-14: 첫 한도 도달 (`retry-after` 396758초, 약 4.6일)
- 2026-12-21: 새 토큰으로 Loading 구조 1회만 성공한 뒤 429 (`retry-after` 218552초, 약 2.5일). 12월 24일경 풀릴 것으로 예상한다.
- 한도는 토큰이 아니라 계정이나 플랜 단위로 걸리는 것으로 보인다. 급하면 다른 계정에서 발급한 토큰을 쓴다.
- 요청 수를 줄이려면 한 번에 `depth` 를 크게 잡고 `ids` 에 여러 노드를 콤마로 묶어 받는다.

## 남은 작업

1. Content 섹션(`16215:25192`) 읽고 컴포넌트 목록 확인, 구현
2. Layout 섹션(`16215:43042`) 읽고 컴포넌트 목록 확인, 구현
3. Loading 섹션 상세 수치(`16215:24867`) 읽고 `WSkeleton`, `WSpinner` 를 Figma 값에 맞춰 수정
4. Loading 의 `Circular/Wanted`(로고형 스피너) 구현 여부 결정
5. Selection and Input 섹션의 "Framed Style" 구현 여부 확인
6. Presentation 섹션에서 Dialog 를 `WModal` 이 대체하는지 확인
7. Segmented Control, Menu, Auto Complete, Toast 는 일부 수치가 추정이므로 Figma 와 대조해 정확히 맞춤

## 만든 컴포넌트

위치는 `src/components/ui/`. 모든 `size` 의 기본값은 `small` 이다. 문서 페이지는 `src/pages/*Doc.vue`, 메뉴는 `src/routes.js` 에서 관리한다.

| 섹션 | 컴포넌트 | 문서 페이지 |
|---|---|---|
| Action | `WButton`, `WTextButton`, `WIconButton`, `WToggleIcon`, `WChip` | Button, Chip |
| Selection and Input | `WTextField`, `WTextarea`, `WFormControl`, `WSelect`, `WAutoComplete`, `WCheckbox`, `WRadio`, `WSwitch`, `WSegmentedControl` | TextField, Controls (Segmented Control 포함), Select · Auto Complete |
| Feedback | `WAlert`, `WToast`(`action` prop 을 주면 Snackbar), `WPushBadge`, `WBadge` | Alert, Badge |
| Presentation | `WTooltip`, `WMenu`, `WNavMenu`, `WTreeMenu`, `WTreeNode`, `WCard`, `WModal`, 스크롤바 `wds-scroll` 클래스 | Tooltip, Menu, Scroll Bar, Card, Modal |
| Navigation | `WTabs`, `WPageCounter`, `WPagination`, `WPaginationDots` | Tabs, Navigation |
| Loading | `WSpinner`, `WSkeleton` | Avatar · Spinner · Skeleton |
| 기타 | `WAvatar` | Avatar · Spinner · Skeleton |

### 구현 메모

- `WSkeleton` 의 색(`gray-200`, 다크 `gray-700`)과 라운드는 Figma 수치가 아니라 추정값이다.
- `WChip` 은 Figma 의 Category 를 합친 것이다.
- `WNavMenu` 는 Figma 에 없는 컴포넌트다. 사이드바 메뉴 모양을 컴포넌트로 만든 것이다.
- `color` prop 은 `primary`/`assistive`/`negative` 대신 팔레트 색 이름(`blue`, `red`, `gray` 등)을 쓴다.
- 이전 프로젝트 `~/work/my/wds` 와 컴포넌트 구성은 같고, 이 프로젝트는 그 구조를 정리한 것이다.
