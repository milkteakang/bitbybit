export const nav = [
    { group: 'Getting started', items: [
        { path: '/', label: 'Introduction', comp: () => import('./pages/Intro.vue') }
        , { path: '/setup', label: 'Setup', comp: () => import('./pages/Setup.vue') }
    ] }
    , { group: 'Foundations', items: [
        { path: '/colors', label: 'Colors', comp: () => import('./pages/Colors.vue') }
        , { path: '/typography', label: 'Typography', comp: () => import('./pages/Typography.vue') }
        , { path: '/layout', label: 'Spacing · Radius · Shadow', comp: () => import('./pages/Layout.vue') }
    ] }
    , { group: 'Components', items: [
        { path: '/c/button', label: 'Button', comp: () => import('./pages/ButtonDoc.vue') }
        , { path: '/c/chip', label: 'Chip', comp: () => import('./pages/ChipDoc.vue') }
        , { path: '/c/badge', label: 'Badge · Push Badge', comp: () => import('./pages/BadgeDoc.vue') }
        , { path: '/c/text-field', label: 'TextField · Textarea · Form Control', comp: () => import('./pages/TextFieldDoc.vue') }
        , { path: '/c/controls', label: 'Checkbox · Radio · Switch · Segmented Control', comp: () => import('./pages/ControlsDoc.vue') }
        , { path: '/c/input-more', label: 'Select · Auto Complete', comp: () => import('./pages/InputMoreDoc.vue') }
        , { path: '/c/alert', label: 'Alert · Toast · Snackbar', comp: () => import('./pages/AlertDoc.vue') }
        , { path: '/c/card', label: 'Card', comp: () => import('./pages/CardDoc.vue') }
        , { path: '/c/modal', label: 'Modal', comp: () => import('./pages/ModalDoc.vue') }
        , { path: '/c/menu', label: 'Menu · Nav Menu · Tree Menu', comp: () => import('./pages/MenuDoc.vue') }
        , { path: '/c/tabs', label: 'Tabs', comp: () => import('./pages/TabsDoc.vue') }
        , { path: '/c/tooltip', label: 'Tooltip', comp: () => import('./pages/TooltipDoc.vue') }
        , { path: '/c/scroll-bar', label: 'Scroll Bar', comp: () => import('./pages/ScrollBarDoc.vue') }
        , { path: '/c/navigation', label: 'Page Counter · Pagination', comp: () => import('./pages/NavigationDoc.vue') }
        , { path: '/c/misc', label: 'Avatar · Spinner · Skeleton', comp: () => import('./pages/MiscDoc.vue') }
    ] }
    , { group: 'Examples', items: [
        { path: '/examples/compact', label: 'Compact layout', layout: 'layoutcompact', comp: () => import('./pages/examples/CompactExample.vue') }
    ] }
]
export const routes = nav.flatMap(g => g.items).map(i => ({ path: i.path, component: i.comp, meta: { layout: i.layout } }))

// nav 항목에 layout: 'layoutblank' 처럼 지정하면 해당 URL 만 다른 레이아웃(src/layouts/index.js)을 사용한다.
