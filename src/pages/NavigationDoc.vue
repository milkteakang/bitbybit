<script setup>
import { ref } from 'vue'
import DocPage from '../components/doc/DocPage.vue'
import DocH2 from '../components/doc/DocH2.vue'
import DocExample from '../components/doc/DocExample.vue'
import PropsTable from '../components/doc/PropsTable.vue'
import WPageCounter from '../components/ui/WPageCounter.vue'
import WPaginationDots from '../components/ui/WPaginationDots.vue'
import WPagination from '../components/ui/WPagination.vue'

const dot = ref(1), pg = ref(3), pg2 = ref(2)
const c2 = `<WPageCounter :current="2" :total="10" />
<WPageCounter :current="2" :total="10" size="medium" alternative />`
const c3 = `<WPaginationDots v-model="idx" :total="5" />
<WPaginationDots v-model="idx" :total="5" size="medium" />`
const c4 = `<WPagination v-model="page" :total="7" />
<WPagination v-model="page" :total="7" variant="compact" />
<WPagination v-model="page" :total="7" variant="minimize" />`
const rows = {
    pc: [{ name: 'current / total', type: 'number', desc: '(필수)' }, { name: 'size', type: "'medium' | 'small'", default: 'small', desc: '34 / 26px' }, { name: 'alternative', type: 'boolean', default: 'false', desc: '흰 글자' }]
    , pd: [{ name: 'v-model', type: 'number', default: '0', desc: '현재 인덱스' }, { name: 'total', type: 'number', desc: '(필수)' }, { name: 'size', type: "'medium' | 'small'", default: 'small', desc: '10 / 6px' }, { name: 'white', type: 'boolean', default: 'false', desc: '어두운 배경용' }]
    , pg: [{ name: 'v-model', type: 'number', default: '1', desc: '현재 페이지' }, { name: 'total', type: 'number', desc: '(필수)' }, { name: 'variant', type: "'extended' | 'compact' | 'minimize'", default: 'extended', desc: 'Figma Pagination/Navigation 3종' }]
}
import { ref as demoRef } from 'vue'
import { COLORS } from '../components/doc/palette.js'
const pgC = demoRef(2)
</script>

<template>
    <DocPage title="Page Counter · Pagination" lead="Figma Navigation 영역. Tab은 Tabs 페이지를 참고하세요.">
        <DocH2>Page Counter</DocH2>
        <DocExample :code="c2"><div class="flex gap-4 p-4 rounded-wds-10 bg-neutral-40"><WPageCounter :current="2" :total="10" /><WPageCounter :current="2" :total="10" size="medium" alternative /></div></DocExample>
        <PropsTable :rows="rows.pc" />
        <DocH2>Pagination Dots</DocH2>
        <DocExample :code="c3"><WPaginationDots v-model="dot" :total="5" /><WPaginationDots v-model="dot" :total="5" size="medium" /></DocExample>
        <PropsTable :rows="rows.pd" />
        <DocH2>Pagination</DocH2>
        <DocExample :code="c4"><div class="w-full grid gap-3"><WPagination v-model="pg" :total="7" /><WPagination v-model="pg" :total="7" variant="compact" /><WPagination v-model="pg2" :total="7" variant="minimize" /></div></DocExample>
        <PropsTable :rows="rows.pg" />
        <DocH2>Colors</DocH2>
        <DocExample code='<WPagination v-model="page" :total="7" color="green" />  <!-- 미지정 시 흑백, COLORS 12색 -->'>
            <div class="w-full grid gap-3"><WPagination v-for="c in COLORS" :key="c" v-model="pgC" :total="5" :color="c" /></div>
        </DocExample>
    </DocPage>
</template>
