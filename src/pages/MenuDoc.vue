<script setup>
import { ref } from 'vue'
import DocPage from '../components/doc/DocPage.vue'
import DocH2 from '../components/doc/DocH2.vue'
import DocExample from '../components/doc/DocExample.vue'
import PropsTable from '../components/doc/PropsTable.vue'
import WMenu from '../components/ui/WMenu.vue'
import WNavMenu from '../components/ui/WNavMenu.vue'
import WTreeMenu from '../components/ui/WTreeMenu.vue'
import { FolderIcon, DocumentTextIcon } from '@heroicons/vue/24/outline'

const r = ref('a'), c = ref(['a'])
const opts = [{ value: 'a', label: '서울' }, { value: 'b', label: '부산' }, { value: 'c', label: '대구' }, { value: 'd', label: '제주' }, { value: 'e', label: '광주' }]
const mn = `<WMenu v-model="v" :options="opts" />
<WMenu v-model="v" :options="opts" variant="radio" />
<WMenu v-model="list" :options="opts" variant="checkbox" :padding="12" />`
const items = [
    { key: 'design', label: '디자인', icon: FolderIcon, children: [
        { key: 'tokens', label: '토큰', icon: DocumentTextIcon }
        , { key: 'components', label: '컴포넌트', icon: FolderIcon, children: [
            { key: 'button', label: 'Button', icon: DocumentTextIcon }
            , { key: 'chip', label: 'Chip', icon: DocumentTextIcon }
            , { key: 'toast', label: 'Toast', icon: DocumentTextIcon, disabled: true }
        ] }
    ] }
    , { key: 'dev', label: '개발', icon: FolderIcon, children: [
        { key: 'vue', label: 'Vue', icon: DocumentTextIcon }
        , { key: 'tailwind', label: 'Tailwind', icon: DocumentTextIcon }
    ] }
    , { key: 'about', label: '소개', icon: DocumentTextIcon }
]
const sel = ref('button')
const open = ref(['design', 'components'])
const treeCode = `<script setup>
import { ref } from 'vue'
const selected = ref('button')
const expanded = ref(['design', 'components'])
const items = [
    { key: 'design', label: '디자인', children: [
        { key: 'tokens', label: '토큰' }
        , { key: 'components', label: '컴포넌트', children: [{ key: 'button', label: 'Button' }] }
    ] }
    , { key: 'about', label: '소개' }
]
<\/script>

<WTreeMenu v-model="selected" v-model:expanded="expanded" :items="items" />`
const sizes = `<WTreeMenu :items="items" size="large" />
<WTreeMenu :items="items" size="medium" />
<WTreeMenu :items="items" size="small" />   <!-- 기본 -->`
const parents = `<WTreeMenu v-model="selected" :items="items" select-parents />`
const treeRows = [
    { name: 'items', type: '{ key, label, icon?, disabled?, children? }[]', desc: '(필수) key 는 트리 전체에서 유일' }
    , { name: 'v-model', type: 'string | null', default: 'null', desc: '선택된 key' }
    , { name: 'v-model:expanded', type: 'string[]', default: '[]', desc: '펼쳐진 부모 key 목록' }
    , { name: 'size', type: "'large' | 'medium' | 'small'", default: 'small', desc: '행 높이 48 / 40 / 32px' }
    , { name: 'select-parents', type: 'boolean', default: 'false', desc: '부모 노드도 선택 가능 (기본은 펼침/접힘만)' }
    , { name: 'label', type: 'string', default: 'tree', desc: 'aria-label' }
]
const keys = [
    ['↓ / ↑', '다음 / 이전 보이는 노드로 이동']
    , ['→', '접힌 부모는 펼침, 펼친 부모는 첫 자식으로 이동']
    , ['←', '펼친 부모는 접음, 그 외는 부모로 이동']
    , ['Home / End', '처음 / 마지막 노드']
    , ['Enter / Space', '선택 (부모는 펼침/접힘)']
]
const navGroups = [
    { label: 'Foundations', items: [{ to: '/manual/colors', label: 'Colors' }, { to: '/manual/typography', label: 'Typography' }] }
    , { label: 'Components', items: [{ to: '/manual/c/button', label: 'Button' }, { to: '/manual/c/menu', label: 'Menu · Tree Menu' }, { to: '/manual/c/chip', label: 'Chip' }] }
]
const navCode = `<WNavMenu :groups="[
    { label: 'Foundations', items: [{ to: '/manual/colors', label: 'Colors' }] }
    , { label: 'Components', items: [{ to: '/manual/c/button', label: 'Button' }, { to: '/manual/c/menu', label: 'Menu' }] }
]" color="blue" />
<!-- RouterLink 기반. 현재 경로 항목이 color 로 강조됨 (사이드바에 사용) -->`
const navRows = [
    { name: 'groups', type: '{ label, items: { to, label }[] }[]', desc: '(필수) label 이 비어 있으면 그룹 제목 생략' }
    , { name: 'color', type: "'blue' | 'sky' | ... | 'gray'", default: 'blue', desc: '현재 항목 팔레트 색 이름' }
]
const rows = {
    mn: [{ name: 'v-model', type: 'any | any[]', desc: 'checkbox는 배열' }, { name: 'options', type: '{ value, label, disabled? }[]', desc: '(필수)' }, { name: 'variant', type: "'normal' | 'radio' | 'checkbox'", default: 'normal', desc: '' }, { name: 'padding', type: '8 | 12', default: '8', desc: 'Cell padding' }]
}
import { ref as demoRef } from 'vue'
import { COLORS } from '../components/doc/palette.js'
const mR = demoRef('a'), selC = demoRef('button')
</script>

<template>
    <DocPage title="Menu · Nav Menu · Tree Menu" lead="목록에서 항목을 고르는 Menu 와, 계층 구조를 펼치고 접으며 선택하는 Tree Menu.">
        <DocH2>Menu</DocH2>
        <DocExample :code="mn"><div class="w-full grid gap-4 sm:grid-cols-3"><WMenu v-model="r" :options="opts" /><WMenu v-model="r" :options="opts" variant="radio" /><WMenu v-model="c" :options="opts" variant="checkbox" :padding="12" /></div></DocExample>
        <PropsTable :rows="rows.mn" />
        <DocH2>Nav Menu</DocH2>
        <DocExample :code="navCode"><div class="w-full max-w-xs"><WNavMenu :groups="navGroups" /></div></DocExample>
        <PropsTable :rows="navRows" />
        <DocH2>Tree Menu · Basic</DocH2>
        <DocExample :code="treeCode">
            <div class="w-full max-w-xs">
                <WTreeMenu v-model="sel" v-model:expanded="open" :items="items" />
                <p class="mt-3 typo-caption1 text-fg-neutral-tertiary font-mono">selected: {{ sel }} · expanded: {{ open.join(', ') || '—' }}</p>
            </div>
        </DocExample>
        <DocH2>Tree Menu · Sizes</DocH2>
        <DocExample :code="sizes">
            <div class="w-full grid gap-6 sm:grid-cols-3">
                <WTreeMenu :items="items.slice(0, 1)" size="large" :expanded="['design']" />
                <WTreeMenu :items="items.slice(0, 1)" size="medium" :expanded="['design']" />
                <WTreeMenu :items="items.slice(0, 1)" size="small" :expanded="['design']" />
            </div>
        </DocExample>
        <DocH2>Tree Menu · Select parents</DocH2>
        <DocExample :code="parents"><div class="w-full max-w-xs"><WTreeMenu :items="items" select-parents /></div></DocExample>
        <DocH2>Tree Menu · Props</DocH2>
        <PropsTable :rows="treeRows" />
        <DocH2>Tree Menu · Keyboard</DocH2>
        <div class="my-6 rounded-wds-12 border border-line-neutral-secondary divide-y divide-line-neutral-secondary">
            <div v-for="[k, d] in keys" :key="k" class="flex gap-4 px-4 py-2.5 typo-label2"><kbd class="w-32 shrink-0 font-mono text-fg-brand-primary">{{ k }}</kbd><span class="text-fg-neutral-secondary">{{ d }}</span></div>
        </div>
        <DocH2>Colors</DocH2>
        <DocExample code='<WMenu v-model="v" :options="opts" color="green" />  <!-- 선택 항목 색, COLORS 12색. WSelect, WAutoComplete 도 color 지원 -->'>
            <div class="w-full grid grid-cols-2 lg:grid-cols-4 gap-3"><WMenu v-for="c in COLORS" :key="c" v-model="mR" :options="opts" variant="radio" :color="c" /></div>
        </DocExample>
        <DocExample code='<WTreeMenu v-model="selected" :items="items" color="green" />  <!-- 선택 항목 색, COLORS 12색 -->'>
            <div class="w-full grid sm:grid-cols-3 gap-3"><WTreeMenu v-for="c in ['blue', 'green', 'red']" :key="c" v-model="selC" :items="items" :expanded="['design', 'components']" :color="c" /></div>
        </DocExample>
    </DocPage>
</template>
