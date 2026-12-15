<script setup>
import DocPage from '../components/doc/DocPage.vue'
import DocExample from '../components/doc/DocExample.vue'
import PropsTable from '../components/doc/PropsTable.vue'
import WBadge from '../components/ui/WBadge.vue'

const code = `<WBadge>Neutral</WBadge>
<WBadge color="brand">Brand</WBadge>
<WBadge color="positive">Positive</WBadge>
<WBadge color="cautionary">Cautionary</WBadge>
<WBadge color="negative">Negative</WBadge>
<WBadge size="small">Small</WBadge>`
const rows = [
    { name: 'size', type: "'medium' | 'small'", default: 'small', desc: '24 / 20px' },{ name: 'color', type: "'neutral' | 'brand' | 'positive' | 'cautionary' | 'negative'", default: 'neutral', desc: '의미 색상' }]
</script>

<template>
    <DocPage title="Badge" lead="상태·카테고리를 짧게 표시합니다.">
        <DocExample :code="code"><WBadge>Neutral</WBadge><WBadge color="brand">Brand</WBadge><WBadge color="positive">Positive</WBadge><WBadge color="cautionary">Cautionary</WBadge><WBadge color="negative">Negative</WBadge><WBadge size="small">Small</WBadge></DocExample>
        <PropsTable :rows="rows" />
    </DocPage>
</template>
