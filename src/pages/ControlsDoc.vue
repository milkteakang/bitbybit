<script setup>
import { ref } from 'vue'
import DocPage from '../components/doc/DocPage.vue'
import DocH2 from '../components/doc/DocH2.vue'
import DocExample from '../components/doc/DocExample.vue'
import PropsTable from '../components/doc/PropsTable.vue'
import { COLORS } from '../components/doc/palette.js'
import WCheckbox from '../components/ui/WCheckbox.vue'
import WRadio from '../components/ui/WRadio.vue'
import WSwitch from '../components/ui/WSwitch.vue'
import WSegmentedControl from '../components/ui/WSegmentedControl.vue'

const c = ref(true), r = ref('a'), s = ref(false)
const seg = ref('day'), segC = ref('day')
const segOpts = [{ value: 'day', label: '일' }, { value: 'week', label: '주' }, { value: 'month', label: '월' }]
const sg = `<WSegmentedControl v-model="range" :options="[{ value: 'day', label: '일' }, { value: 'week', label: '주' }]" />`
const sgRows = [{ name: 'v-model', type: 'any', desc: '선택된 value' }, { name: 'options', type: '{ value, label }[]', desc: '(필수)' }, { name: 'size', type: "'large' | 'medium' | 'small'", default: 'small', desc: '48 / 40 / 32px (Figma 상세 수치 미확인)' }]
const cb = `<WCheckbox v-model="checked">약관 동의</WCheckbox>
<WCheckbox disabled>비활성</WCheckbox>`
const cbc = `<WCheckbox v-model="checked" color="green">green</WCheckbox>
<!-- Radio, Switch 도 color 로 COLORS 12색 지정 -->`
const rd = `<WRadio v-model="pick" value="a">A</WRadio>
<WRadio v-model="pick" value="b">B</WRadio>`
const sw = `<WSwitch v-model="on">알림</WSwitch>`
const rows = [
    { name: 'v-model', type: 'boolean | any', desc: 'Checkbox/Switch: boolean, Radio: 선택된 value' }
    , { name: 'color', type: "'blue' | 'sky' | ... | 'gray'", default: 'blue', desc: '선택 상태의 팔레트 색' }
    , { name: 'value', type: 'string | number', desc: 'Radio 전용 값' }
    , { name: 'size', type: "'medium' | 'small'", default: 'small', desc: 'Checkbox/Radio 24·20px, Switch 52×32 / 39×24 (Figma)' }
    , { name: 'disabled', type: 'boolean', default: 'false', desc: '비활성' }
]
</script>

<template>
    <DocPage title="Checkbox · Radio · Switch · Segmented Control" lead="선택 컨트롤. 모두 v-model 지원.">
        <DocH2>Checkbox</DocH2>
        <DocExample :code="cb"><WCheckbox v-model="c">약관 동의</WCheckbox><WCheckbox disabled>비활성</WCheckbox></DocExample>
        <DocH2>Radio</DocH2>
        <DocExample :code="rd"><WRadio v-model="r" value="a">A</WRadio><WRadio v-model="r" value="b">B</WRadio><WRadio v-model="r" value="c" disabled>C</WRadio></DocExample>
        <DocH2>Switch</DocH2>
        <DocExample :code="sw"><WSwitch v-model="s">알림</WSwitch><WSwitch disabled>비활성</WSwitch></DocExample>
        <DocH2>Segmented Control</DocH2>
        <DocExample :code="sg"><WSegmentedControl v-model="seg" :options="segOpts" /></DocExample>
        <PropsTable :rows="sgRows" />
        <DocH2>Colors</DocH2>
        <DocExample code='<WSegmentedControl v-model="seg" :options="segOpts" color="blue" />  <!-- 미지정 시 흑백, COLORS 12색 -->'><WSegmentedControl v-for="k in COLORS" :key="k" v-model="segC" :options="segOpts" :color="k" /></DocExample>
        <DocExample :code="cbc">
            <div class="w-full flex flex-wrap items-center gap-4"><WCheckbox v-for="k in COLORS" :key="k" :model-value="true" :color="k">{{ k }}</WCheckbox></div>
            <div class="w-full flex flex-wrap items-center gap-4"><WRadio v-for="k in COLORS" :key="k" :model-value="k" :value="k" :color="k">{{ k }}</WRadio></div>
            <div class="w-full flex flex-wrap items-center gap-4"><WSwitch v-for="k in COLORS" :key="k" :model-value="true" :color="k">{{ k }}</WSwitch></div>
        </DocExample>
        <PropsTable :rows="rows" />
    </DocPage>
</template>
