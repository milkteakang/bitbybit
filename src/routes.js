export const nav = [
    { group: 'Getting started', items: [
        { path: '/manual', label: 'Introduction', comp: () => import('./pages/Intro.vue') }
        , { path: '/manual/setup', label: 'Setup', comp: () => import('./pages/Setup.vue') }
    ] }
    , { group: 'Foundations', items: [
        { path: '/manual/colors', label: 'Colors', comp: () => import('./pages/Colors.vue') }
        , { path: '/manual/typography', label: 'Typography', comp: () => import('./pages/Typography.vue') }
        , { path: '/manual/layout', label: 'Spacing · Radius · Shadow', comp: () => import('./pages/Layout.vue') }
    ] }
    , { group: 'Components', items: [
        { path: '/manual/c/button', label: 'Button', comp: () => import('./pages/ButtonDoc.vue') }
        , { path: '/manual/c/chip', label: 'Chip', comp: () => import('./pages/ChipDoc.vue') }
        , { path: '/manual/c/badge', label: 'Badge · Push Badge', comp: () => import('./pages/BadgeDoc.vue') }
        , { path: '/manual/c/text-field', label: 'TextField · Textarea · Form Control', comp: () => import('./pages/TextFieldDoc.vue') }
        , { path: '/manual/c/controls', label: 'Checkbox · Radio · Switch · Segmented Control', comp: () => import('./pages/ControlsDoc.vue') }
        , { path: '/manual/c/input-more', label: 'Select · Auto Complete', comp: () => import('./pages/InputMoreDoc.vue') }
        , { path: '/manual/c/alert', label: 'Alert · Toast · Snackbar', comp: () => import('./pages/AlertDoc.vue') }
        , { path: '/manual/c/card', label: 'Card', comp: () => import('./pages/CardDoc.vue') }
        , { path: '/manual/c/modal', label: 'Modal', comp: () => import('./pages/ModalDoc.vue') }
        , { path: '/manual/c/menu', label: 'Menu · Nav Menu · Tree Menu', comp: () => import('./pages/MenuDoc.vue') }
        , { path: '/manual/c/tabs', label: 'Tabs', comp: () => import('./pages/TabsDoc.vue') }
        , { path: '/manual/c/tooltip', label: 'Tooltip', comp: () => import('./pages/TooltipDoc.vue') }
        , { path: '/manual/c/scroll-bar', label: 'Scroll Bar', comp: () => import('./pages/ScrollBarDoc.vue') }
        , { path: '/manual/c/navigation', label: 'Page Counter · Pagination', comp: () => import('./pages/NavigationDoc.vue') }
        , { path: '/manual/c/misc', label: 'Avatar · Spinner · Skeleton', comp: () => import('./pages/MiscDoc.vue') }
    ] }
    , { group: 'Examples', items: [
        { path: '/', label: 'Sample page (root)', layout: 'layoutcompact', comp: () => import('./pages/SamplePage.vue') }
    ] }
]
export const routes = nav.flatMap(g => g.items).map(i => ({ path: i.path, component: i.comp, meta: { layout: i.layout } }))

// nav 항목에 layout: 'layoutblank' 처럼 지정하면 해당 URL 만 다른 레이아웃(src/layouts/index.js)을 사용한다.
