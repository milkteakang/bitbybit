<script setup>
import DocPage from '../components/doc/DocPage.vue'
import DocH2 from '../components/doc/DocH2.vue'
import meta from '../tokens-meta.json'
</script>

<template>
    <DocPage title="Spacing · Radius · Shadow" lead="간격은 Tailwind 기본 4px 스케일(p-1=4px), 라운드·그림자는 Montage 토큰.">
        <DocH2>Radius — rounded-wds-{n}</DocH2>
        <div class="mt-4 flex flex-wrap gap-4">
            <div v-for="(v, k) in meta.radius" :key="k" class="text-center">
                <div class="size-16 bg-surface-brand-subtle border border-line-brand-primary" :style="{ borderRadius: v }" />
                <code class="typo-caption2 font-mono">{{ k }}</code>
            </div>
        </div>
        <DocH2>Shadow — shadow-wds-{size}</DocH2>
        <div class="mt-4 flex flex-wrap gap-6 p-6 rounded-wds-14 bg-bg-neutral-secondary">
            <div v-for="s in meta.shadow" :key="s" class="size-24 rounded-wds-10 bg-bg-neutral-primary grid place-items-center typo-caption1 font-mono" :class="`shadow-wds-${s}`">{{ s }}</div>
        </div>
        <DocH2>Spacing</DocH2>
        <div class="mt-4 space-y-1.5">
            <div v-for="(v, k) in meta.spacing" :key="k" class="flex items-center gap-3">
                <code class="w-12 typo-caption2 font-mono">{{ k }}</code>
                <div class="h-3 rounded-[2px] bg-fg-brand-primary" :style="{ width: v }" />
            </div>
        </div>
        <DocH2>Breakpoints</DocH2>
        <p class="mt-3 typo-body2 text-fg-neutral-secondary"><code class="font-mono" v-for="(v, k) in meta.breakpoint" :key="k">{{ k }}:{{ v }}&nbsp;&nbsp;</code></p>
    </DocPage>
</template>
