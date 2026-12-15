<script setup>
import DocPage from '../components/doc/DocPage.vue'
import DocExample from '../components/doc/DocExample.vue'

const sc = `<div class="wds-scroll h-40 overflow-y-auto">…</div>`
</script>

<template>
    <DocPage title="Scroll Bar" lead="Figma Presentation 영역.">
        <p class="typo-body2 text-fg-neutral-secondary">스크롤 영역에 <code class="font-mono">wds-scroll</code> 클래스를 붙이면 Figma 스크롤바(thumb 7px, 둥근 모서리)가 적용됩니다.</p>
        <DocExample :code="sc"><div class="wds-scroll h-32 w-full overflow-y-auto rounded-wds-10 border border-line-neutral-secondary p-3"><p v-for="i in 20" :key="i" class="typo-label1">스크롤 항목 {{ i }}</p></div></DocExample>
    </DocPage>
</template>
