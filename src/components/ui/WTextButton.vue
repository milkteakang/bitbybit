<script setup>
import { computed } from 'vue'

const props = defineProps({
    color: { type: String, default: 'blue' }      // 팔레트 색 이름
    , size: { type: String, default: 'small' }    // large | medium | small
    , disabled: Boolean
})
const SIZE = { large: 'typo-body2 h-8', medium: 'typo-label1 h-7', small: 'typo-label2 h-6' }
const cls = computed(() => [
    'inline-flex items-center gap-1 typo-bold cursor-pointer hover:opacity-70 transition-opacity disabled:text-fg-disable-primary disabled:cursor-not-allowed'
    , SIZE[props.size], `text-${props.color}-600`
])
</script>

<template><button :class="cls" :disabled="disabled"><slot /></button></template>
