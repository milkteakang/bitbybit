import 'pretendard-gov/dist/web/variable/pretendardvariable-gov-dynamic-subset.css'
import '../src/bitbybit.css'
import '../src/icons.css'

// sample-site only helpers (library itself is CSS only)
document.addEventListener('click', (e) => {
    e.target.closest('[data-dismiss="alert"]')?.closest('.alert')?.remove()
    const open = e.target.closest('[data-modal-open]')
    if (open) document.getElementById(open.dataset.modalOpen)?.showModal()
    const close = e.target.closest('[data-modal-close]')
    if (close) close.closest('dialog')?.close()
    document.querySelectorAll('details.dropdown[open]').forEach((d) => {
        if (!d.contains(e.target)) d.removeAttribute('open')
    })
    const tab = e.target.closest('[data-tab]')
    if (tab) {
        const group = tab.closest('[data-tabs]')
        group.querySelectorAll('[data-tab]').forEach((t) => t.classList.toggle('active', t === tab))
        document.querySelectorAll(`[data-tabpanel^="${group.dataset.tabs}:"]`).forEach((p) => {
            p.hidden = p.dataset.tabpanel !== `${group.dataset.tabs}:${tab.dataset.tab}`
        })
    }
})
