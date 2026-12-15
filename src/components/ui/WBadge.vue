<script setup>
import { computed } from 'vue'

const props = defineProps({
    size: { type: String, default: 'small' }   // medium | small
    , color: { type: String, default: 'neutral' }   // neutral | brand | positive | cautionary | negative
})
const TONE = {
    neutral: 'bg-surface-neutral-secondary text-fg-neutral-secondary'
    , brand: 'bg-surface-brand-subtle text-fg-brand-primary'
    , positive: 'bg-surface-positive-primary text-fg-positive-primary'
    , cautionary: 'bg-surface-cautionary-primary text-fg-cautionary-primary'
    , negative: 'bg-surface-negative-primary text-fg-negative-primary'
}
const SIZE = { medium: 'h-6 px-2 rounded-wds-4 typo-caption1', small: 'h-5 px-1.5 rounded-wds-4 typo-caption2' }
const cls = computed(() => ['inline-flex items-center typo-bold', SIZE[props.size], TONE[props.color]])
</script>

<template><span :class="cls"><slot /></span></template>
