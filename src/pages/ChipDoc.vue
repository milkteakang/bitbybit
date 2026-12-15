<script setup>
import { ref } from 'vue'
import DocPage from '../components/doc/DocPage.vue'
import DocH2 from '../components/doc/DocH2.vue'
import DocExample from '../components/doc/DocExample.vue'
import PropsTable from '../components/doc/PropsTable.vue'
import { COLORS } from '../components/doc/palette.js'
import WChip from '../components/ui/WChip.vue'

const on = ref(true)
const cat = ref('all')
const cats = [{ value: 'all', label: '전체' }, { value: 'a', label: '디자인' }, { value: 'b', label: '개발' }, { value: 'c', label: '마케팅' }]
const variants = `<WChip>Solid</WChip>
<WChip active>Solid Active</WChip>
<WChip variant="outlined">Outlined</WChip>
<WChip variant="outlined" active>Outlined Active</WChip>
<WChip disabled>Disabled</WChip>`
const colors = `<WChip active color="blue">blue</WChip>
<WChip active color="red">red</WChip>
<WChip active variant="outlined" color="green">green</WChip>
<!-- active 일 때 color 적용, COLORS 12색 모두 동일 -->`
const group = `<div class="flex gap-2 overflow-x-auto wds-scroll">
    <WChip v-for="o in cats" :key="o.value" :active="cat === o.value" @click="cat = o.value">{{ o.label }}</WChip>
</div>`
const sizes = `<WChip size="large">Large 40</WChip>
<WChip size="medium">Medium 36</WChip>
<WChip size="small">Small 32</WChip>
<WChip size="xsmall">XSmall 24</WChip>`
const rows = [
    { name: 'variant', type: "'solid' | 'outlined'", default: 'solid', desc: '스타일' }
    , { name: 'size', type: "'large' | 'medium' | 'small' | 'xsmall'", default: 'small', desc: '40 / 36 / 32 / 24px' }
    , { name: 'color', type: "'blue' | 'sky' | ... | 'gray'", default: 'blue', desc: '선택(active) 상태의 팔레트 색' }
    , { name: 'active', type: 'boolean', default: 'false', desc: '선택 상태' }
    , { name: 'disabled', type: 'boolean', default: 'false', desc: '비활성' }
]
</script>

<template>
    <DocPage title="Chip" lead="상호작용으로 정보를 분류하거나 상태를 표시합니다. (Figma: Action / Chip)">
        <DocH2>Variants</DocH2>
        <DocExample :code="variants"><WChip>Solid</WChip><WChip active>Solid Active</WChip><WChip variant="outlined">Outlined</WChip><WChip variant="outlined" active>Outlined Active</WChip><WChip disabled>Disabled</WChip></DocExample>
        <DocH2>Single select (Category)</DocH2>
        <p class="typo-body2 text-fg-neutral-secondary">별도 Category 컴포넌트 없이 Chip 을 나열하고 <code class="font-mono">active</code> 를 하나만 켜서 카테고리 선택을 만듭니다. 가로로 넘치면 <code class="font-mono">overflow-x-auto wds-scroll</code> 을 붙입니다.</p>
        <DocExample :code="group"><div class="w-full flex gap-2 overflow-x-auto wds-scroll"><WChip v-for="o in cats" :key="o.value" :active="cat === o.value" @click="cat = o.value">{{ o.label }}</WChip></div></DocExample>
        <DocH2>Colors</DocH2>
        <DocExample :code="colors">
            <div v-for="v in ['solid', 'outlined']" :key="v" class="w-full flex flex-wrap items-center gap-3">
                <WChip v-for="c in COLORS" :key="c" active :variant="v" :color="c">{{ c }}</WChip>
            </div>
        </DocExample>
        <DocH2>Sizes</DocH2>
        <DocExample :code="sizes"><WChip size="large">Large 40</WChip><WChip size="medium">Medium 36</WChip><WChip size="small">Small 32</WChip><WChip size="xsmall">XSmall 24</WChip></DocExample>
        <PropsTable :rows="rows" />
    </DocPage>
</template>
