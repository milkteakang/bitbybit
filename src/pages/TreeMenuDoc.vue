<script setup>
import { ref } from 'vue'
import DocPage from '../components/doc/DocPage.vue'
import DocH2 from '../components/doc/DocH2.vue'
import DocExample from '../components/doc/DocExample.vue'
import PropsTable from '../components/doc/PropsTable.vue'
import WTreeMenu from '../components/ui/WTreeMenu.vue'
import { FolderIcon, DocumentTextIcon } from '@heroicons/vue/24/outline'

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
const code = `<script setup>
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
const rows = [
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
</script>

<template>
    <DocPage title="Tree Menu" lead="계층 구조를 펼치고 접으며 항목을 선택합니다. ARIA tree 패턴과 키보드 탐색을 지원합니다.">
        <DocH2>Basic</DocH2>
        <DocExample :code="code">
            <div class="w-full max-w-xs">
                <WTreeMenu v-model="sel" v-model:expanded="open" :items="items" />
                <p class="mt-3 typo-caption1 text-fg-neutral-tertiary font-mono">selected: {{ sel }} · expanded: {{ open.join(', ') || '—' }}</p>
            </div>
        </DocExample>
        <DocH2>Sizes</DocH2>
        <DocExample :code="sizes">
            <div class="w-full grid gap-6 sm:grid-cols-3">
                <WTreeMenu :items="items.slice(0, 1)" size="large" :expanded="['design']" />
                <WTreeMenu :items="items.slice(0, 1)" size="medium" :expanded="['design']" />
                <WTreeMenu :items="items.slice(0, 1)" size="small" :expanded="['design']" />
            </div>
        </DocExample>
        <DocH2>Select parents</DocH2>
        <DocExample :code="parents"><div class="w-full max-w-xs"><WTreeMenu :items="items" select-parents /></div></DocExample>
        <DocH2>Props</DocH2>
        <PropsTable :rows="rows" />
        <DocH2>Keyboard</DocH2>
        <div class="my-6 rounded-wds-12 border border-line-neutral-secondary divide-y divide-line-neutral-secondary">
            <div v-for="[k, d] in keys" :key="k" class="flex gap-4 px-4 py-2.5 typo-label2"><kbd class="w-32 shrink-0 font-mono text-fg-brand-primary">{{ k }}</kbd><span class="text-fg-neutral-secondary">{{ d }}</span></div>
        </div>
    </DocPage>
</template>
