// 순수 HTML 용 동작 스크립트. data 속성으로 선언하면 별도 코드 없이 동작한다.
const $ = (sel, root = document) => root.querySelector(sel)
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)]
const select = (list, on, attr) => list.forEach(el => el.setAttribute(attr, String(el === on)))

// toast('저장했습니다', { color: 'green', duration: 3000 })
export function toast(message, { color, duration = 3000 } = {}) {
    let region = $('.wds-toast-region')
    if (!region) {
        region = Object.assign(document.createElement('div'), { className: 'wds-toast-region' })
        region.popover = 'manual'
        document.body.append(region)
    }
    // 모달 <dialog> 는 top layer 라 z-index 로 못 넘는다. popover 를 다시 열어 그 위에 올린다
    if (region.matches(':popover-open')) region.hidePopover()
    region.showPopover()
    const el = Object.assign(document.createElement('div'), { className: 'wds-toast' })
    el.setAttribute('role', 'status')
    if (color) {
        const dot = Object.assign(document.createElement('span'), { className: `wds-toast-icon wds-${color}`, textContent: '●' })
        el.append(dot)
    }
    el.append(Object.assign(document.createElement('span'), { className: 'wds-toast-message', textContent: message }))
    region.append(el)
    setTimeout(() => el.remove(), duration)
    return el
}

function sortTable(th) {
    const table = th.closest('table'), body = table.tBodies[0], i = th.cellIndex
    const dir = th.getAttribute('aria-sort') === 'ascending' ? 'descending' : 'ascending'
    $$('th[data-wds-sort]', table).forEach(h => h.removeAttribute('aria-sort'))
    th.setAttribute('aria-sort', dir)
    const value = tr => tr.cells[i]?.textContent.trim().replaceAll(',', '') ?? ''
    const m = dir === 'ascending' ? 1 : -1
    // 둘 다 숫자면 값으로 비교한다. localeCompare 의 numeric 은 소수·음수 순서가 틀린다
    const compare = (x, y) => x && y && Number.isFinite(x - y) ? x - y : x.localeCompare(y, 'ko', { numeric: true })
    body.append(...[...body.rows].sort((a, b) => compare(value(a), value(b)) * m))
}

// 커스텀 셀렉트 · 자동완성 · 메뉴의 항목 선택
function pickItem(el) {
    const menu = el.closest('.wds-menu')
    if (menu.getAttribute('aria-multiselectable') === 'true') el.setAttribute('aria-selected', String(el.getAttribute('aria-selected') !== 'true'))
    else if (el.hasAttribute('aria-selected')) select($$('.wds-menu-item', menu), el, 'aria-selected')
    const label = el.textContent.trim()
    const dropdown = menu.closest('details.wds-dropdown')
    const shown = dropdown && $('[data-wds-value]', dropdown)
    if (shown) {
        shown.textContent = label
        shown.parentElement.classList.remove('wds-placeholder')
    }
    dropdown?.removeAttribute('open')
    const auto = menu.closest('[data-wds-autocomplete]')
    if (auto) {
        $('input', auto).value = label
        $('.wds-dropdown-panel', auto).hidden = true
    }
    menu.dispatchEvent(new CustomEvent('wds-select', { bubbles: true, detail: { value: el.dataset.value ?? label } }))
}

function filterAuto(input) {
    const auto = input.closest('[data-wds-autocomplete]'), panel = $('.wds-dropdown-panel', auto)
    const q = input.value.toLowerCase()
    const items = $$('.wds-menu-item', panel)
    items.forEach(i => { i.hidden = !i.textContent.toLowerCase().includes(q) })
    panel.hidden = items.every(i => i.hidden)
}

// 페이지네이션: n 번째(1부터) 페이지로 이동
function goPage(nav, n) {
    const nums = $$('.wds-page:not([aria-label])', nav), status = $('[data-total]', nav)
    const total = status ? Number(status.dataset.total) : nums.length
    const page = Math.min(total, Math.max(1, n))
    nums.forEach((p, i) => p.setAttribute('aria-current', String(i === page - 1)))
    if (status) {
        status.dataset.page = page
        status.innerHTML = status.classList.contains('wds-page-status') ? `<b class="typo-bold">${page}</b> / ${total}` : `${page}/${total}`
    }
    $('[aria-label="prev"]', nav).disabled = page <= 1
    $('[aria-label="next"]', nav).disabled = page >= total
    nav.dispatchEvent(new CustomEvent('wds-page', { bubbles: true, detail: { page } }))
}
const currentPage = nav => Number($('[data-total]', nav)?.dataset.page ?? $$('.wds-page:not([aria-label])', nav).findIndex(p => p.getAttribute('aria-current') === 'true') + 1)

// 트리 (ul.wds-tree[data-wds-tree])
function toggleRow(row, open = row.getAttribute('aria-expanded') !== 'true') {
    row.setAttribute('aria-expanded', String(open))
    const sub = row.parentElement.querySelector(':scope > ul')
    if (sub) sub.hidden = !open
}
function activateRow(row) {
    if (row.getAttribute('aria-disabled') === 'true') return
    const tree = row.closest('[data-wds-tree]'), parent = row.hasAttribute('aria-expanded')
    const rows = $$('[role=treeitem]', tree)
    rows.forEach(r => { r.tabIndex = r === row ? 0 : -1 })
    if (parent) toggleRow(row)
    if (!parent || tree.hasAttribute('data-wds-select-parents')) select(rows, row, 'aria-selected')
}
function treeKey(e, row) {
    const list = $$('[role=treeitem]', row.closest('[data-wds-tree]')).filter(r => r.offsetParent)
    const i = list.indexOf(row), open = row.getAttribute('aria-expanded')
    const focus = r => { if (!r) return; list.forEach(x => { x.tabIndex = x === r ? 0 : -1 }); r.focus() }
    const run = {
        ArrowDown: () => focus(list[i + 1])
        , ArrowUp: () => focus(list[i - 1])
        , Home: () => focus(list[0])
        , End: () => focus(list.at(-1))
        , ArrowRight: () => { if (open === 'false') toggleRow(row, true); else if (open === 'true') focus(list[i + 1]) }
        , ArrowLeft: () => {
            if (open === 'true') toggleRow(row, false)
            else focus(row.closest('ul')?.closest('li')?.querySelector('[role=treeitem]'))
        }
        , Enter: () => activateRow(row)
        , ' ': () => activateRow(row)
    }[e.key]
    if (run) { e.preventDefault(); run() }
}

// 안에서 끌다가 바깥에서 놓은 것은 배경 클릭이 아니다
let pressedOn = null
const outside = (dialog, e) => {
    const r = dialog.getBoundingClientRect()
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom
}
document.addEventListener('pointerdown', e => { pressedOn = e.target.matches('dialog.wds-modal') && outside(e.target, e) ? e.target : null })

document.addEventListener('click', e => {
    const t = e.target
    // 열린 드롭다운 · 자동완성은 바깥을 누르면 닫는다
    $$('details.wds-dropdown[open]').forEach(d => d.contains(t) || d.removeAttribute('open'))
    $$('[data-wds-autocomplete]').forEach(a => { if (!a.contains(t)) $('.wds-dropdown-panel', a).hidden = true })
    // <dialog> 배경 클릭 → 닫기
    if (t.matches('dialog.wds-modal') && pressedOn === t && outside(t, e)) t.close()
    if (t.closest('summary[aria-disabled="true"]')) { e.preventDefault(); return }
    // 단일 선택 묶음: [data-wds-group] 의 자식 하나만 선택
    const group = t.closest('[data-wds-group]')
    const picked = group && [...group.children].find(c => c.contains(t))
    if (picked && !picked.disabled) {
        const list = [...group.children]
        if (picked.classList.contains('wds-list-cell')) list.forEach(c => c.classList.toggle('wds-list-cell-selected', c === picked))
        select(list, picked, 'aria-pressed')
    }
    const el = t.closest('[data-wds-open], [data-wds-close], [data-wds-toggle], [data-wds-toast], th[data-wds-sort], [data-wds-tree] [role=treeitem], .wds-tab, .wds-segment[role=radio], .wds-menu-item, .wds-dot, .wds-page')
    if (!el || el.disabled || el.getAttribute('aria-disabled') === 'true') return
    if (el.dataset.wdsOpen) $(el.dataset.wdsOpen)?.showModal()
    if (el.hasAttribute('data-wds-close')) el.closest('dialog')?.close()
    if (el.hasAttribute('data-wds-toggle')) el.setAttribute('aria-pressed', String(el.getAttribute('aria-pressed') !== 'true'))
    if (el.dataset.wdsToast) toast(el.dataset.wdsToast, { color: el.dataset.wdsColor })
    if (el.matches('th[data-wds-sort]')) sortTable(el)
    if (el.matches('[role=treeitem]') && el.closest('[data-wds-tree]')) activateRow(el)
    if (el.matches('.wds-segment')) select($$('.wds-segment', el.parentElement), el, 'aria-checked')
    if (el.matches('.wds-tab')) {
        const tabs = $$('.wds-tab', el.parentElement)
        select(tabs, el, 'aria-selected')
        tabs.forEach(tab => { const panel = tab.dataset.wdsPanel && $(tab.dataset.wdsPanel); if (panel) panel.hidden = tab !== el })
        el.parentElement.dispatchEvent(new CustomEvent('wds-tab', { bubbles: true, detail: { value: el.dataset.value ?? el.textContent.trim() } }))
    }
    if (el.matches('.wds-menu-item')) pickItem(el)
    if (el.matches('.wds-dot')) select($$('.wds-dot', el.parentElement), el, 'aria-selected')
    if (el.matches('.wds-page')) {
        const nav = el.closest('.wds-pagination'), label = el.getAttribute('aria-label')
        goPage(nav, label ? currentPage(nav) + (label === 'next' ? 1 : -1) : $$('.wds-page:not([aria-label])', nav).indexOf(el) + 1)
    }
})

// 정렬 헤더는 키보드로도 누를 수 있게 한다
const focusableSort = () => $$('th[data-wds-sort]').forEach(th => { th.tabIndex = 0 })
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', focusableSort)
else focusableSort()

document.addEventListener('keydown', e => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches?.('th[data-wds-sort]')) {
        e.preventDefault()
        sortTable(e.target)
    }
    const row = e.target.closest?.('[data-wds-tree] [role=treeitem]')
    if (row) treeKey(e, row)
    if (e.key !== 'Escape') return
    $$('details.wds-dropdown[open]').forEach(d => d.removeAttribute('open'))
    $$('[data-wds-autocomplete] .wds-dropdown-panel').forEach(p => { p.hidden = true })
})
for (const type of ['input', 'focusin']) {
    document.addEventListener(type, e => { if (e.target.matches('[data-wds-autocomplete] input')) filterAuto(e.target) })
}

window.bitbybit = { toast }
