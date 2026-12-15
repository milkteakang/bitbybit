<script setup>
import { ref, onMounted } from 'vue'
import DocPage from '../components/doc/DocPage.vue'
import DocH2 from '../components/doc/DocH2.vue'
import WButton from '../components/ui/WButton.vue'
import meta from '../tokens-meta.json'

const palette = ref({})
const copied = ref('')
async function copy(n) { await navigator.clipboard.writeText(n); copied.value = n; setTimeout(() => (copied.value = ''), 1000) }

const hex2rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
const lum = h => {
    const [r, g, b] = hex2rgb(h).map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4 })
    return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05) }
// 글씨색은 모든 색에서 흰색 고정
const pickFg = bg => ({ fg: '#ffffff', name: 'white', ratio: ratio(bg, '#ffffff') })

onMounted(() => {
    palette.value = Object.fromEntries(Object.entries(meta.palette).map(([name, steps]) => [name, { steps, on: pickFg(steps[6].hex) }]))
})
</script>

<template>
    <DocPage title="Colors" lead="WDS 색 값을 Bootstrap 6 방식의 이름·단계(025~975)로 정리한 팔레트입니다. 표시된 이름이 그대로 Tailwind 클래스(bg-blue-500, text-red-600 …)입니다. 점 표시가 있는 칸은 WDS에 없는 단계를 보간한 값입니다. 칸을 클릭하면 복사됩니다.">
        <DocH2>Palette</DocH2>
        <div v-for="(p, name) in palette" :key="name" class="mt-4">
            <p class="typo-label2 typo-bold mb-1">{{ name }} <span class="typo-caption1 typo-medium font-mono text-fg-neutral-tertiary">{{ name }}-500 위 글씨 {{ p.on.name }} ({{ p.on.ratio.toFixed(1) }}:1)</span></p>
            <div class="flex rounded-[6px] overflow-hidden">
                <button v-for="s in p.steps" :key="s.step" :title="`${name}-${s.step} ${s.hex}`" @click="copy(`${name}-${s.step}`)"
                    class="h-12 flex-1 cursor-pointer relative" :style="{ background: s.hex }">
                    <span v-if="!s.exact" class="absolute top-1 right-1 size-1 rounded-full bg-white/70 mix-blend-difference" />
                </button>
            </div>
            <div class="flex">
                <span v-for="s in p.steps" :key="s.step" class="flex-1 text-center typo-caption1 font-mono text-fg-neutral-tertiary">{{ copied === `${name}-${s.step}` ? 'copied' : s.step }}</span>
            </div>
        </div>

        <DocH2>Button</DocH2>
        <p class="typo-body2 text-fg-neutral-secondary mt-2">solid = 500 배경 · 흰 글씨 · hover 600 · active 700 / outlined = 500 테두리 · 600 글씨 · hover 050 배경 / text = 600 글씨 · hover 050 배경</p>
        <div v-for="v in ['solid', 'outlined', 'text']" :key="v" class="mt-4 flex flex-wrap gap-3">
            <WButton v-for="(p, name) in palette" :key="name" :variant="v" :color="name">{{ name }}</WButton>
        </div>
    </DocPage>
</template>
