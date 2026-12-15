<script setup>
import { computed } from 'vue'

const props = defineProps({
    variant: { type: String, default: 'normal' }   // normal | background | outlined | solid
    , color: { type: String, default: 'gray' }     // 팔레트 색 이름
    , size: { type: String, default: 'small' }     // large | medium | small
    , label: { type: String, required: true }      // aria-label
    , disabled: Boolean
})
const SIZE = { large: 'size-12 rounded-ctl-lg [&_svg]:size-6', medium: 'size-10 rounded-ctl-md [&_svg]:size-5', small: 'size-8 rounded-ctl-sm [&_svg]:size-4' }
const TONE = {
    normal: c => `text-${c}-600 hover:bg-${c}-050`
    , background: c => `bg-${c}-050 text-${c}-700 hover:bg-${c}-100`
    , outlined: c => `border border-${c}-500 text-${c}-600 hover:bg-${c}-050`
    , solid: c => `bg-${c}-500 text-white hover:bg-${c}-600`
}
const cls = computed(() => [
    'inline-grid place-items-center transition-colors cursor-pointer disabled:text-fg-disable-primary disabled:bg-surface-disable-primary disabled:border-transparent disabled:cursor-not-allowed'
    , SIZE[props.size], TONE[props.variant](props.color)
])
</script>

<template><button :class="cls" :disabled="disabled" :aria-label="label"><slot /></button></template>
