<script setup>
import { computed } from 'vue'

const props = defineProps({
    variant: { type: String, default: 'solid' }   // solid | outlined
    , size: { type: String, default: 'small' }   // large | medium | small | xsmall
    , color: { type: String, default: 'blue' }   // 팔레트 색 이름 (active 일 때 적용)
    , active: Boolean
    , disabled: Boolean
})
// Figma: Chip 40/36/32/24px, 알약형(rounded-full), text 14/13/12/11 medium
const SIZE = {
    large: 'h-10 px-3 rounded-full typo-label1'
    , medium: 'h-9 px-2.5 rounded-full typo-label2'
    , small: 'h-8 px-2 rounded-full typo-caption1'
    , xsmall: 'h-6 px-1.5 rounded-full typo-caption2'
}
const cls = computed(() => [
    'inline-flex items-center justify-center whitespace-nowrap typo-medium transition-colors cursor-pointer select-none'
    , SIZE[props.size]
    , props.disabled
        ? 'bg-surface-disable-primary text-fg-disable-primary cursor-not-allowed ' + (props.variant === 'outlined' ? 'bg-transparent border border-line-neutral-primary' : '')
        : props.active
            ? `bg-${props.color}-050 text-${props.color}-600 ` + (props.variant === 'outlined' ? `border border-${props.color}-500` : '')
            : props.variant === 'outlined'
                ? 'border border-line-neutral-primary text-fg-neutral-primary hover:bg-surface-neutral-tertiary'
                : 'bg-surface-neutral-tertiary text-fg-neutral-primary hover:bg-surface-neutral-secondary'
])
</script>

<template><button :class="cls" :disabled="disabled" :aria-pressed="active"><slot /></button></template>
