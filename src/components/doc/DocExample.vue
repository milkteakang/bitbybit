<script setup>
import { ref } from 'vue'

defineProps({ code: { type: String, required: true }, title: String })
const copied = ref(false)
const tab = ref('preview')
async function copy(text) {
    await navigator.clipboard.writeText(text)
    copied.value = true
    setTimeout(() => (copied.value = false), 1200)
}
</script>

<template>
    <figure class="my-6 rounded-wds-14 border border-line-neutral-secondary overflow-hidden">
        <header class="flex items-center justify-between px-4 h-11 bg-bg-neutral-secondary border-b border-line-neutral-secondary">
            <span class="typo-label2 typo-medium text-fg-neutral-tertiary">{{ title || 'Example' }}</span>
            <div class="flex gap-1">
                <button v-for="t in ['preview', 'code']" :key="t" @click="tab = t"
                    class="px-2.5 h-7 rounded-[6px] typo-caption1 typo-bold cursor-pointer capitalize"
                    :class="tab === t ? 'bg-surface-neutral-primary text-fg-neutral-primary' : 'text-fg-neutral-tertiary'">{{ t }}</button>
            </div>
        </header>
        <div v-show="tab === 'preview'" class="p-6 flex flex-wrap items-center gap-3"><slot /></div>
        <div v-show="tab === 'code'" class="relative bg-neutral-10 text-neutral-95">
            <button @click="copy(code)" class="absolute top-2 right-2 px-2 h-7 rounded-[6px] typo-caption1 bg-white/10 hover:bg-white/20 text-white cursor-pointer">{{ copied ? 'Copied' : 'Copy' }}</button>
            <pre class="p-4 overflow-x-auto typo-caption1 font-mono leading-6"><code>{{ code }}</code></pre>
        </div>
    </figure>
</template>
