<script setup>
import { computed } from 'vue'

const props = defineProps({
    color: { type: String, default: 'primary' }   // primary | assistive | negative
    , size: { type: String, default: 'small' }    // large | medium | small
    , disabled: Boolean
})
const SIZE = { large: 'typo-body2 h-8', medium: 'typo-label1 h-7', small: 'typo-label2 h-6' }
const TONE = {
    primary: 'text-fg-brand-primary'
    , assistive: 'text-fg-neutral-tertiary'
    , negative: 'text-fg-negative-primary'
}
const cls = computed(() => [
    'inline-flex items-center gap-1 typo-bold cursor-pointer hover:opacity-70 transition-opacity disabled:text-fg-disable-primary disabled:cursor-not-allowed'
    , SIZE[props.size], TONE[props.color]
])
</script>

<template><button :class="cls" :disabled="disabled"><slot /></button></template>
