<script setup>
import { computed } from 'vue'

const props = defineProps({
    variant: { type: String, default: 'solid' }   // solid | outlined
    , size: { type: String, default: 'small' }   // large | medium | small | xsmall
    , active: Boolean
    , disabled: Boolean
})
// Figma: Chip 40/36/32/24px, radius 12/10/10/8, text 14/13/12/11 medium
const SIZE = {
    large: 'h-10 px-3 rounded-ctl-lg typo-label1'
    , medium: 'h-9 px-2.5 rounded-ctl-md typo-label2'
    , small: 'h-8 px-2 rounded-ctl-sm typo-caption1'
    , xsmall: 'h-6 px-1.5 rounded-[6px] typo-caption2'
}
const cls = computed(() => [
    'inline-flex items-center justify-center whitespace-nowrap typo-medium transition-colors cursor-pointer select-none'
    , SIZE[props.size]
    , props.disabled
        ? 'bg-surface-disable-primary text-fg-disable-primary cursor-not-allowed ' + (props.variant === 'outlined' ? 'bg-transparent border border-line-neutral-primary' : '')
        : props.active
            ? 'bg-surface-brand-subtle text-fg-brand-primary ' + (props.variant === 'outlined' ? 'border border-fg-brand-primary' : '')
            : props.variant === 'outlined'
                ? 'border border-line-neutral-primary text-fg-neutral-primary hover:bg-surface-neutral-tertiary'
                : 'bg-surface-neutral-tertiary text-fg-neutral-primary hover:bg-surface-neutral-secondary'
])
</script>

<template><button :class="cls" :disabled="disabled" :aria-pressed="active"><slot /></button></template>
