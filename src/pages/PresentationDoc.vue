<script setup>
import { ref } from 'vue'
import DocPage from '../components/doc/DocPage.vue'
import DocH2 from '../components/doc/DocH2.vue'
import DocExample from '../components/doc/DocExample.vue'
import PropsTable from '../components/doc/PropsTable.vue'
import WTooltip from '../components/ui/WTooltip.vue'
import WMenu from '../components/ui/WMenu.vue'
import WAutoComplete from '../components/ui/WAutoComplete.vue'
import WButton from '../components/ui/WButton.vue'

const r = ref('a'), c = ref(['a']), ac = ref(null)
const opts = [{ value: 'a', label: '서울' }, { value: 'b', label: '부산' }, { value: 'c', label: '대구' }, { value: 'd', label: '제주' }, { value: 'e', label: '광주' }]
const tt = `<WTooltip text="툴팁" position="top"><WButton>top</WButton></WTooltip>`
const mn = `<WMenu v-model="v" :options="opts" />
<WMenu v-model="v" :options="opts" variant="radio" />
<WMenu v-model="list" :options="opts" variant="checkbox" :padding="12" />`
const au = `<WAutoComplete v-model="city" :options="opts" placeholder="도시 검색" />`
const sc = `<div class="wds-scroll h-40 overflow-y-auto">…</div>`
const rows = {
    tt: [{ name: 'text', type: 'string', desc: '(필수)' }, { name: 'position', type: "'top' | 'bottom' | 'left' | 'right'", default: 'top', desc: '표시 위치' }]
    , mn: [{ name: 'v-model', type: 'any | any[]', desc: 'checkbox는 배열' }, { name: 'options', type: '{ value, label, disabled? }[]', desc: '(필수)' }, { name: 'variant', type: "'normal' | 'radio' | 'checkbox'", default: 'normal', desc: '' }, { name: 'padding', type: '8 | 12', default: '8', desc: 'Cell padding' }]
    , au: [{ name: 'v-model', type: 'any', desc: '선택된 value' }, { name: 'options', type: '{ value, label }[]', desc: '(필수), 입력으로 필터링' }, { name: 'size', type: "'large' | 'medium' | 'small'", default: 'small', desc: '' }]
}
</script>

<template>
    <DocPage title="Tooltip · Menu · Auto Complete · Scroll Bar" lead="Figma Presentation 영역.">
        <DocH2>Tooltip</DocH2>
        <DocExample :code="tt"><div class="flex gap-6 py-8"><WTooltip text="툴팁 top" position="top"><WButton>top</WButton></WTooltip><WTooltip text="툴팁 bottom" position="bottom"><WButton>bottom</WButton></WTooltip><WTooltip text="툴팁 left" position="left"><WButton>left</WButton></WTooltip><WTooltip text="툴팁 right" position="right"><WButton>right</WButton></WTooltip></div></DocExample>
        <PropsTable :rows="rows.tt" />
        <DocH2>Menu</DocH2>
        <DocExample :code="mn"><div class="w-full grid gap-4 sm:grid-cols-3"><WMenu v-model="r" :options="opts" /><WMenu v-model="r" :options="opts" variant="radio" /><WMenu v-model="c" :options="opts" variant="checkbox" :padding="12" /></div></DocExample>
        <PropsTable :rows="rows.mn" />
        <DocH2>Auto Complete</DocH2>
        <DocExample :code="au"><div class="w-full max-w-xs min-h-56"><WAutoComplete v-model="ac" :options="opts" placeholder="도시 검색" /></div></DocExample>
        <PropsTable :rows="rows.au" />
        <DocH2>Scroll Bar</DocH2>
        <p class="typo-body2 text-fg-neutral-secondary">스크롤 영역에 <code class="font-mono">wds-scroll</code> 클래스를 붙이면 Figma 스크롤바(thumb 7px, 둥근 모서리)가 적용됩니다.</p>
        <DocExample :code="sc"><div class="wds-scroll h-32 w-full overflow-y-auto rounded-wds-10 border border-line-neutral-secondary p-3"><p v-for="i in 20" :key="i" class="typo-label1">스크롤 항목 {{ i }}</p></div></DocExample>
    </DocPage>
</template>
