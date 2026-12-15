<script setup>
import { provide, ref, toRef, onMounted } from 'vue'
import WTreeNode from './WTreeNode.vue'

// items: [{ key, label, icon?, disabled?, children?: [...] }]
const props = defineProps({
    items: { type: Array, required: true }
    , size: { type: String, default: 'small' }          // large 48 | medium 40 | small 32
    , color: { type: String, default: 'blue' }          // 선택 항목 팔레트 색 이름
    , selectParents: Boolean                            // 부모 노드도 선택 가능하게 (기본: 펼침/접힘만)
    , label: { type: String, default: 'tree' }
})
const selected = defineModel({ type: String, default: null })               // 선택된 key
const expanded = defineModel('expanded', { type: Array, default: () => [] }) // 펼쳐진 key 목록
const focusKey = ref(null)
const root = ref(null)

const rows = () => [...root.value.querySelectorAll('[data-tree-row]')]
const keyOf = el => el?.dataset.key
const setFocus = k => { focusKey.value = k }
function toggle(k) { expanded.value = expanded.value.includes(k) ? expanded.value.filter(x => x !== k) : [...expanded.value, k] }

provide('wds-tree', { selected, expanded, focusKey, size: toRef(props, 'size'), color: toRef(props, 'color'), selectParents: toRef(props, 'selectParents'), select: k => (selected.value = k), toggle, setFocus })

function focusRow(el) {
    if (!el) return
    setFocus(keyOf(el))
    el.focus()
}
function onKeydown(e) {
    const cur = e.target.closest('[data-tree-row]')
    if (!cur) return
    const list = rows(), i = list.indexOf(cur), k = keyOf(cur)
    const isOpen = cur.getAttribute('aria-expanded') === 'true'
    const isParent = cur.hasAttribute('aria-expanded')
    const handled = {
        ArrowDown: () => focusRow(list[i + 1])
        , ArrowUp: () => focusRow(list[i - 1])
        , Home: () => focusRow(list[0])
        , End: () => focusRow(list.at(-1))
        , ArrowRight: () => { if (isParent && !isOpen) toggle(k); else if (isOpen) focusRow(list[i + 1]) }
        , ArrowLeft: () => {
            if (isOpen) toggle(k)
            else focusRow(cur.closest('ul')?.closest('li')?.querySelector('[data-tree-row]'))
        }
        , Enter: () => cur.click()
        , ' ': () => cur.click()
    }[e.key]
    if (handled) { e.preventDefault(); handled() }
}
onMounted(() => { if (!focusKey.value) focusKey.value = selected.value ?? keyOf(rows()[0]) ?? null })
function onFocusin(e) { const k = keyOf(e.target.closest?.('[data-tree-row]')); if (k) setFocus(k) }
</script>

<template>
    <ul ref="root" role="tree" :aria-label="label" class="flex flex-col gap-0.5" @keydown="onKeydown" @focusin="onFocusin">
        <WTreeNode v-for="n in items" :key="n.key" :node="n" />
    </ul>
</template>
