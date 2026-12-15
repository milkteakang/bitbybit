<script setup>
const props = defineProps({
    tabs: { type: Array, required: true }
    , size: { type: String, default: 'small' }   // large | medium | small
    , color: String                              // 팔레트 색 이름 (미지정 시 흑백)
})
// Figma Tab: Large 56px / 20px, Medium 48px / 17px (small은 확장)
const SIZE = { large: 'h-14 px-4 typo-heading2', medium: 'h-12 px-4 typo-headline2', small: 'h-9 px-3 typo-label2' }   // [{ key, label }]
const model = defineModel({ type: String })
</script>

<template>
    <div role="tablist" class="flex gap-1 border-b border-line-neutral-secondary">
        <button
            v-for="t in tabs" :key="t.key" role="tab" :aria-selected="model === t.key" @click="model = t.key"
            class="typo-medium -mb-px border-b-2 cursor-pointer transition-colors"
            :class="[SIZE[size], model === t.key ? (color ? `border-${color}-500 text-${color}-600 typo-bold` : 'border-fg-neutral-primary text-fg-neutral-primary typo-bold') : 'border-transparent text-fg-neutral-tertiary hover:text-fg-neutral-primary']"
        >{{ t.label }}</button>
    </div>
</template>
