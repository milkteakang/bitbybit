<script setup>
import DocPage from '../components/doc/DocPage.vue'
import meta from '../tokens-meta.json'
</script>

<template>
    <DocPage title="Typography" lead="클래스 typo-{variant} + 굵기 typo-medium / typo-bold. 폰트: Pretendard.">
        <div class="rounded-wds-14 border border-line-neutral-secondary divide-y divide-line-neutral-secondary">
            <div v-for="(t, k) in meta.typography" :key="k" class="p-4 flex flex-wrap items-baseline gap-x-6 gap-y-1">
                <code class="w-40 shrink-0 typo-caption1 font-mono text-fg-brand-primary">typo-{{ k }}</code>
                <span :class="`typo-${k} typo-bold`">가나다 Aa 123</span>
                <span class="ml-auto typo-caption2 font-mono text-fg-neutral-tertiary">{{ t.fontSize }} / {{ t.lineHeight }} / {{ t.letterSpacing }}</span>
            </div>
        </div>
    </DocPage>
</template>
