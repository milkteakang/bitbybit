<script setup>
import { ref } from 'vue'
import DocPage from '../components/doc/DocPage.vue'
import DocH2 from '../components/doc/DocH2.vue'
import DocExample from '../components/doc/DocExample.vue'
import PropsTable from '../components/doc/PropsTable.vue'
import WSelect from '../components/ui/WSelect.vue'
import WAutoComplete from '../components/ui/WAutoComplete.vue'

const sel = ref(null), ac = ref(null), acC = ref(null)
const opts = [{ value: 'a', label: '서울' }, { value: 'b', label: '부산' }, { value: 'c', label: '대구', disabled: true }, { value: 'd', label: '제주' }]

const au = `<WAutoComplete v-model="city" :options="opts" placeholder="도시 검색" />`
const se = `<WSelect v-model="city" :options="[{ value: 'a', label: '서울' }, { value: 'b', label: '부산' }]" placeholder="도시 선택" />`
const rows = {
    au: [{ name: 'v-model', type: 'any', desc: '선택된 value' }, { name: 'options', type: '{ value, label }[]', desc: '(필수), 입력으로 필터링' }, { name: 'size', type: "'large' | 'medium' | 'small'", default: 'small', desc: '' }]
    , se: [{ name: 'v-model', type: 'any', desc: '선택된 value' }, { name: 'options', type: '{ value, label, disabled? }[]', desc: '(필수)' }, { name: 'size', type: "'large' | 'medium' | 'small'", default: 'small', desc: '48 / 40 / 32px' }, { name: 'placeholder / error / disabled', type: '—', desc: '' }]
}

import { ref as demoRef } from 'vue'
import { COLORS } from '../components/doc/palette.js'
const selC = demoRef(null)
</script>

<template>
    <DocPage title="Select · Auto Complete" lead="Figma Selection and Input 영역의 나머지 입력류.">
        <DocH2>Select</DocH2>
        <DocExample :code="se"><div class="w-full max-w-xs min-h-60"><WSelect v-model="sel" :options="opts" placeholder="도시 선택" /></div></DocExample>
        <PropsTable :rows="rows.se" />
        <DocH2>Auto Complete</DocH2>
        <DocExample :code="au"><div class="w-full max-w-xs min-h-56"><WAutoComplete v-model="ac" :options="opts" placeholder="도시 검색" /></div></DocExample>
        <PropsTable :rows="rows.au" />
        <DocH2>Colors</DocH2>
        <DocExample code='<WSelect v-model="sel" :options="opts" color="green" />  <!-- 지정하면 포커스 없이도 테두리 색 표시, COLORS 12색 -->'>
            <div class="w-full grid grid-cols-2 sm:grid-cols-3 gap-3"><WSelect v-for="c in COLORS" :key="c" v-model="selC" :options="opts" :color="c" :placeholder="c" /></div>
        </DocExample>
        <DocExample code='<WAutoComplete v-model="city" :options="opts" color="green" placeholder="green" />  <!-- 지정하면 포커스 없이도 테두리 색 표시, COLORS 12색 -->'>
            <div class="w-full grid grid-cols-2 sm:grid-cols-3 gap-3"><WAutoComplete v-for="c in COLORS" :key="c" v-model="acC" :options="opts" :color="c" :placeholder="c" /></div>
        </DocExample>
    </DocPage>
</template>
