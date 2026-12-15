<script setup>
import { computed } from 'vue'

const props = defineProps({
    variant: { type: String, default: 'normal' }   // normal | background | outlined | solid
    , size: { type: String, default: 'small' }     // large | medium | small
    , label: { type: String, required: true }      // aria-label
    , disabled: Boolean
})
const SIZE = { large: 'size-12 rounded-ctl-lg [&_svg]:size-6', medium: 'size-10 rounded-ctl-md [&_svg]:size-5', small: 'size-8 rounded-ctl-sm [&_svg]:size-4' }
const TONE = {
    normal: 'text-fg-neutral-secondary hover:bg-surface-neutral-tertiary'
    , background: 'bg-surface-neutral-secondary text-fg-neutral-primary hover:bg-surface-neutral-strong'
    , outlined: 'border border-line-neutral-primary text-fg-neutral-primary hover:bg-surface-neutral-tertiary'
    , solid: 'bg-surface-brand-primary text-white hover:bg-surface-brand-strong'
}
const cls = computed(() => [
    'inline-grid place-items-center transition-colors cursor-pointer disabled:text-fg-disable-primary disabled:bg-surface-disable-primary disabled:border-transparent disabled:cursor-not-allowed'
    , SIZE[props.size], TONE[props.variant]
])
</script>

<template><button :class="cls" :disabled="disabled" :aria-label="label"><slot /></button></template>
