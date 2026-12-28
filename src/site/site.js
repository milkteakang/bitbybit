// 문서 사이트 공통: 테마, 사이드바, Preview/Code 탭, 팔레트 복사
import 'pretendard/dist/web/variable/pretendardvariable.css'
import './site.css'
import '../lib/behavior.js'
import { format } from './format.js'

const $ = (sel, root = document) => root.querySelector(sel)
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)]

// 테마: 선택을 기억해 페이지를 옮겨도 유지한다
const setTheme = theme => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
    $$('[data-theme-value]').forEach(b => b.setAttribute('aria-checked', String(b.dataset.themeValue === theme)))
}
let saved = null
try { saved = localStorage.getItem('theme') } catch { /* 저장소가 막힌 환경 */ }
setTheme(saved ?? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'))

// 사이드바: default 레이아웃은 넓은 화면에서 열린 채 시작, compact 는 서랍형
const sidebar = $('[data-sidebar]')
const compact = document.body.dataset.layout === 'compact'
const mobile = matchMedia('(max-width: 767px)')
const setMenu = open => {
    sidebar.hidden = !open
    if (compact) return
    $('[data-shell]').classList.toggle('max-w-7xl', open)
    $('main article')?.classList.toggle('max-w-4xl', open)
}
if (sidebar) setMenu(!compact && !mobile.matches)

document.addEventListener('click', async e => {
    const theme = e.target.closest('[data-theme-value]')
    if (theme) {
        setTheme(theme.dataset.themeValue)
        try { localStorage.setItem('theme', theme.dataset.themeValue) } catch { /* 저장소가 막힌 환경 */ }
    }
    if (e.target.closest('[data-menu]')) setMenu(sidebar.hidden)
    else if (sidebar && !sidebar.hidden && (compact || mobile.matches) && (!sidebar.contains(e.target) || e.target.closest('a'))) setMenu(false)

    const tab = e.target.closest('[data-doc] [data-tab]')
    if (tab) {
        const fig = tab.closest('[data-doc]'), code = tab.dataset.tab === 'code'
        $$('[data-tab]', fig).forEach(b => b.setAttribute('aria-pressed', String(b === tab)))
        $('[data-preview]', fig).hidden = code
        $('[data-code]', fig).hidden = !code
        const out = $('[data-code] code', fig)
        // data-source 가 있으면 그 내용을, 없으면 Preview 의 현재 HTML 을 보여준다
        if (code && !fig.hasAttribute('data-source')) out.textContent = [...$('[data-preview]', fig).children].map(c => format(c)).join('')
    }
    const copy = e.target.closest('[data-doc-copy]')
    if (copy) {
        await navigator.clipboard.writeText($('code', copy.parentElement).textContent)
        copy.textContent = 'Copied'
        setTimeout(() => (copy.textContent = 'Copy'), 1200)
    }
    // 팔레트 칸: title="blue-500 #0066ff"
    const swatch = e.target.closest('main button[title]')
    if (swatch && /^[a-z]+-\d{3} #/.test(swatch.title)) {
        const name = swatch.title.split(' ')[0]
        await navigator.clipboard.writeText(name)
        bitbybit.toast(`${name} 복사`)
    }
})

document.addEventListener('wds-tab', e => {
    const out = e.target.parentElement.querySelector('[data-tab-value]')
    if (out) out.textContent = e.detail.value
})
