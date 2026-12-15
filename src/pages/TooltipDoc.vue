<script setup>
import DocPage from '../components/doc/DocPage.vue'
import DocH2 from '../components/doc/DocH2.vue'
import DocExample from '../components/doc/DocExample.vue'
import PropsTable from '../components/doc/PropsTable.vue'
import WTooltip from '../components/ui/WTooltip.vue'
import WButton from '../components/ui/WButton.vue'

const tt = `<WTooltip text="툴팁" position="top"><WButton>top</WButton></WTooltip>`
const rows = {
    tt: [{ name: 'text', type: 'string', desc: '(필수)' }, { name: 'position', type: "'top' | 'bottom' | 'left' | 'right'", default: 'top', desc: '표시 위치' }]
}
</script>

<template>
    <DocPage title="Tooltip" lead="요소에 마우스를 올리거나 포커스하면 보조 설명을 띄웁니다.">
        <DocH2>Tooltip</DocH2>
        <DocExample :code="tt"><div class="flex gap-6 py-8"><WTooltip text="툴팁 top" position="top"><WButton>top</WButton></WTooltip><WTooltip text="툴팁 bottom" position="bottom"><WButton>bottom</WButton></WTooltip><WTooltip text="툴팁 left" position="left"><WButton>left</WButton></WTooltip><WTooltip text="툴팁 right" position="right"><WButton>right</WButton></WTooltip></div></DocExample>
        <PropsTable :rows="rows.tt" />
    </DocPage>
</template>
