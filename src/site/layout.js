// 모든 HTML 페이지의 헤더·사이드바·푸터를 빌드 시 끼워 넣는 Vite 플러그인
const NAV = [
    ['Getting started', [['manual/index.html', 'Introduction'], ['manual/setup.html', 'Setup']]]
    , ['Foundations', [['manual/colors.html', 'Colors'], ['manual/typography.html', 'Typography'], ['manual/layout.html', 'Spacing · Radius · Shadow']]]
    , ['Components', [
        ['manual/c/button.html', 'Button'], ['manual/c/chip.html', 'Chip'], ['manual/c/badge.html', 'Badge · Push Badge']
        , ['manual/c/text-field.html', 'TextField · Textarea · Form Control'], ['manual/c/controls.html', 'Checkbox · Radio · Switch · Segmented Control']
        , ['manual/c/input-more.html', 'Select · Auto Complete'], ['manual/c/alert.html', 'Alert · Toast · Snackbar'], ['manual/c/card.html', 'Card · Content Card']
        , ['manual/c/modal.html', 'Modal'], ['manual/c/menu.html', 'Menu · Nav Menu · Tree Menu'], ['manual/c/tabs.html', 'Tabs'], ['manual/c/tooltip.html', 'Tooltip']
        , ['manual/c/scroll-bar.html', 'Scroll Bar'], ['manual/c/navigation.html', 'Page Counter · Pagination'], ['manual/c/list-cell.html', 'List Cell']
        , ['manual/c/table.html', 'Table'], ['manual/c/misc.html', 'Avatar · Spinner · Skeleton · Thumbnail · Divider']
    ]]
    , ['Examples', [['index.html', 'Sample page (root)']]]
]

export const PAGES = NAV.flatMap(([, items]) => items.map(([file]) => file))

const logo = 'bit<span class="text-fg-brand-primary">by</span>bit'

function parts(current, root, compact) {
    const header = `<header class="sticky top-0 z-40 shadow-wds-small h-10 flex items-center gap-3 px-4 border-b border-line-neutral-secondary bg-bg-neutral-primary/90 backdrop-blur">
        <button type="button" data-menu class="size-7 grid place-items-center rounded-[6px] hover:bg-surface-neutral-tertiary cursor-pointer" aria-label="menu"><svg class="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"/></svg></button>
        <a href="${root}index.html" class="typo-heading3 typo-bold">${logo}</a>
        <div class="ml-auto wds-segmented" role="radiogroup">
            <button type="button" role="radio" class="wds-segment" data-theme-value="light">Light</button>
            <button type="button" role="radio" class="wds-segment" data-theme-value="dark">Dark</button>
        </div>
    </header>`
    const groups = NAV.map(([label, items]) => `<div class="wds-nav-group"><p class="wds-nav-label">${label}</p>${items.map(([file, name]) =>
        `<a class="wds-nav-item" href="${root}${file}"${file === current ? ' aria-current="page"' : ''}>${name}</a>`).join('')}</div>`).join('')
    const pos = compact
        ? 'fixed top-10 bottom-0 left-0 z-30 border-r border-line-neutral-secondary'
        : 'border-r border-line-neutral-secondary md:sticky md:top-10 md:h-[calc(100vh-2.5rem)] max-md:fixed max-md:inset-y-10 z-30'
    // 계정정보는 예시 값이다. 메뉴만 스크롤되고 계정정보는 하단에 고정된다
    const account = `<div class="wds-list-cell shrink-0 px-4 border-t border-line-neutral-secondary">
        <span class="wds-avatar" aria-hidden="true">홍</span>
        <div class="wds-list-cell-body wds-list-cell-ellipsis">
            <p class="wds-list-cell-title truncate">홍길동</p>
            <p class="wds-list-cell-desc truncate">user@example.com</p>
        </div>
    </div>`
    const sidebar = `<aside data-sidebar hidden class="flex flex-col w-64 shrink-0 shadow-wds-small bg-bg-neutral-primary ${pos}"><nav class="wds-nav wds-scroll flex-1 min-h-0 p-4 overflow-y-auto">${groups}</nav>${account}</aside>`
    return { header, sidebar }
}

export const layout = () => ({
    name: 'bitbybit-layout'
    , transformIndexHtml: {
        order: 'pre'
        , handler(html, { path }) {
            const current = path.replace(/^\//, '') || 'index.html'
            const root = '../'.repeat(current.split('/').length - 1)
            const compact = html.includes('data-layout="compact"')
            const { header, sidebar } = parts(current, root, compact)
            const [start, end] = compact
                ? [`${header}${sidebar}<main class="flex flex-col px-4 py-8 min-h-[calc(100vh-5rem)]"><div class="flex-1">`
                    , `</div></main><footer class="h-10 flex items-center justify-between px-4 border-t border-line-neutral-secondary typo-caption1 text-fg-neutral-secondary"><span>${logo}</span><span>&copy; ${new Date().getFullYear()}</span></footer>`]
                : [`${header}<div data-shell class="mx-auto flex max-w-7xl">${sidebar}<main class="flex-1 min-w-0 px-6 py-10 md:px-10">`, '</main></div>']
            const page = html.replace('<!-- layout:start -->', () => start).replace('<!-- layout:end -->', () => end)
            // 모듈 스크립트는 첫 화면이 그려진 뒤 실행될 수 있어, 테마는 head 에서 바로 적용한다
            const children = `try { const t = localStorage.getItem('theme'); if (t === 'dark' || (!t && matchMedia('(prefers-color-scheme: dark)').matches)) document.documentElement.classList.add('dark') } catch {}`
            return { html: page, tags: [{ tag: 'script', children, injectTo: 'head-prepend' }] }
        }
    }
})
