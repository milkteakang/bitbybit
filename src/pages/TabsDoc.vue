<script setup>
import { ref } from 'vue'
import DocPage from '../components/doc/DocPage.vue'
import DocExample from '../components/doc/DocExample.vue'
import PropsTable from '../components/doc/PropsTable.vue'
import WTabs from '../components/ui/WTabs.vue'

const tab = ref('a')
const tabs = [{ key: 'a', label: '개요' }, { key: 'b', label: '상세' }, { key: 'c', label: '설정' }]
const code = `<script setup>
const tab = ref('a')
const tabs = [{ key: 'a', label: '개요' }, { key: 'b', label: '상세' }, { key: 'c', label: '설정' }]
<\/script>

<WTabs v-model="tab" :tabs="tabs" />
<p v-if="tab === 'a'">개요 내용</p>`
const rows = [
    { name: 'v-model', type: 'string', desc: '선택된 탭 key' }
    , { name: 'size', type: "'large' | 'medium' | 'small'", default: 'small', desc: '높이 56 / 48 (Figma) / 36px(small은 확장)' }
    , { name: 'tabs', type: '{ key: string, label: string }[]', desc: '탭 목록 (필수)' }
]
</script>

<template>
    <DocPage title="Tabs" lead="콘텐츠 영역 전환.">
        <DocExample :code="code"><div class="w-full"><WTabs v-model="tab" :tabs="tabs" /><p class="mt-4 typo-body2">선택: {{ tab }}</p></div></DocExample>
        <PropsTable :rows="rows" />
    </DocPage>
</template>
