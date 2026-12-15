<script setup>
import { ref } from 'vue'
import DocPage from '../components/doc/DocPage.vue'
import DocH2 from '../components/doc/DocH2.vue'
import meta from '../tokens-meta.json'

const copied = ref('')
async function copy(n) { await navigator.clipboard.writeText(n); copied.value = n; setTimeout(() => (copied.value = ''), 1000) }
const usage = { fg: 'text-', bg: 'bg-', surface: 'bg-', line: 'border-', effect: 'bg-' }
</script>

<template>
    <DocPage title="Colors" lead="표시된 이름이 그대로 Tailwind 클래스입니다(fg는 text-, bg·surface·effect는 bg-, line은 border-; bg-/border- 로 바꿔 써도 됩니다). 칩을 클릭하면 복사됩니다. Semantic은 라이트/다크 자동 전환.">
        <template v-for="(names, group) in meta.semantic" :key="group">
            <DocH2>Semantic · {{ group }}</DocH2>
            <div class="mt-4 grid gap-3 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
                <button v-for="n in names" :key="n" @click="copy(usage[group] + n)" class="text-left cursor-pointer">
                    <span class="block h-14 rounded-wds-10 border border-line-neutral-secondary"
                        :style="{ background: `var(--wds-${n})` }" />
                    <span class="block mt-1 typo-caption1 font-mono truncate">{{ copied === usage[group] + n ? 'copied' : usage[group] + n }}</span>
                </button>
            </div>
        </template>
        <DocH2>Atomic</DocH2>
        <div v-for="(steps, name) in meta.atomic" :key="name" class="mt-4">
            <p class="typo-label2 typo-bold mb-1">{{ name }} <span class="typo-caption1 typo-medium font-mono text-fg-neutral-tertiary">bg-{{ name }}-{단계} · 칸을 클릭하면 복사</span></p>
            <div class="flex rounded-[6px] overflow-hidden">
                <button v-for="s in steps" :key="s" :title="`bg-${name}-${s}`" @click="copy(`bg-${name}-${s}`)"
                    class="h-8 flex-1 cursor-pointer" :style="{ background: `var(--wds-atomic-${name}-${s})` }" />
            </div>
        </div>
    </DocPage>
</template>
