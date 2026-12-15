<script setup>
import { ref } from 'vue'
import DocPage from '../components/doc/DocPage.vue'
import DocH2 from '../components/doc/DocH2.vue'
import DocExample from '../components/doc/DocExample.vue'
import PropsTable from '../components/doc/PropsTable.vue'
import WChip from '../components/ui/WChip.vue'

const on = ref(true)
const variants = `<WChip>Solid</WChip>
<WChip active>Solid Active</WChip>
<WChip variant="outlined">Outlined</WChip>
<WChip variant="outlined" active>Outlined Active</WChip>
<WChip disabled>Disabled</WChip>`
const sizes = `<WChip size="large">Large 40</WChip>
<WChip size="medium">Medium 36</WChip>
<WChip size="small">Small 32</WChip>
<WChip size="xsmall">XSmall 24</WChip>`
const rows = [
    { name: 'variant', type: "'solid' | 'outlined'", default: 'solid', desc: '스타일' }
    , { name: 'size', type: "'large' | 'medium' | 'small' | 'xsmall'", default: 'small', desc: '40 / 36 / 32 / 24px' }
    , { name: 'active', type: 'boolean', default: 'false', desc: '선택 상태(브랜드 색)' }
    , { name: 'disabled', type: 'boolean', default: 'false', desc: '비활성' }
]
</script>

<template>
    <DocPage title="Chip" lead="상호작용으로 정보를 분류하거나 상태를 표시합니다. (Figma: Action / Chip)">
        <DocH2>Variants</DocH2>
        <DocExample :code="variants"><WChip>Solid</WChip><WChip active>Solid Active</WChip><WChip variant="outlined">Outlined</WChip><WChip variant="outlined" active>Outlined Active</WChip><WChip disabled>Disabled</WChip></DocExample>
        <DocH2>Sizes</DocH2>
        <DocExample :code="sizes"><WChip size="large">Large 40</WChip><WChip size="medium">Medium 36</WChip><WChip size="small">Small 32</WChip><WChip size="xsmall">XSmall 24</WChip></DocExample>
        <PropsTable :rows="rows" />
    </DocPage>
</template>
