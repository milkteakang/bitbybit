// DOM → 들여쓴 HTML 문자열. 문서의 Code 탭에서 Preview 를 그대로 보여줄 때 쓴다
const VOID = new Set(['input', 'img', 'br', 'hr', 'meta', 'link'])
export function format(node, depth = 0) {
    const pad = '    '.repeat(depth)
    if (node.nodeType === 3) return node.textContent.trim() ? pad + node.textContent.trim() + '\n' : ''
    if (node.nodeType !== 1) return ''
    const tag = node.tagName.toLowerCase()
    const attrs = [...node.attributes].map(a => a.value === '' ? ` ${a.name}` : ` ${a.name}="${a.value.replaceAll('"', '&quot;')}"`).join('')
    // 아이콘 path 는 길기만 해서 줄인다
    if (tag === 'svg') return `${pad}<svg${node.getAttribute('class') ? ` class="${node.getAttribute('class')}"` : ''}>…</svg>\n`
    if (VOID.has(tag)) return `${pad}<${tag}${attrs}>\n`
    const kids = [...node.childNodes].filter(c => c.nodeType === 1 || (c.nodeType === 3 && c.textContent.trim()))
    if (!kids.length) return `${pad}<${tag}${attrs}></${tag}>\n`
    if (kids.length === 1 && kids[0].nodeType === 3) return `${pad}<${tag}${attrs}>${kids[0].textContent.trim()}</${tag}>\n`
    return `${pad}<${tag}${attrs}>\n${kids.map(c => format(c, depth + 1)).join('')}${pad}</${tag}>\n`
}
