<script setup>
const props = defineProps({
    options: { type: Array, required: true }   // [{ value, label }]
    , size: { type: String, default: 'small' }  // large 48 | medium 40 | small 32
    , color: String   // 팔레트 색 이름 (미지정 시 흑백)
})
const SIZE = { large: 'h-12 typo-body2 rounded-ctl-lg', medium: 'h-10 typo-label1 rounded-ctl-md', small: 'h-8 typo-label2 rounded-ctl-sm' }
const INNER = { large: 'rounded-wds-10', medium: 'rounded-wds-8', small: 'rounded-wds-4' }
const model = defineModel()
</script>

<template>
    <div role="radiogroup" class="inline-flex p-0.5 bg-surface-neutral-secondary" :class="SIZE[size]">
        <button v-for="o in options" :key="o.value" role="radio" :aria-checked="model === o.value" @click="model = o.value"
            class="px-4 typo-bold cursor-pointer transition-colors"
            :class="[INNER[size], model === o.value ? (color ? `bg-bg-neutral-primary text-${color}-600 shadow-wds-xsmall` : 'bg-bg-neutral-primary text-fg-neutral-primary shadow-wds-xsmall') : 'text-fg-neutral-tertiary hover:text-fg-neutral-primary']">{{ o.label }}</button>
    </div>
</template>
