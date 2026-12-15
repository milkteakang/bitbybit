<script setup>
import { computed } from 'vue'

const props = defineProps({
    size: { type: String, default: 'small' }   // medium | small
    , color: { type: String, default: 'gray' }   // 팔레트 색 이름
})
const TONE = c => `bg-${c}-050 text-${c}-700`
const SIZE = { medium: 'h-6 px-2 rounded-wds-4 typo-caption1', small: 'h-5 px-1.5 rounded-wds-4 typo-caption2' }
const cls = computed(() => ['inline-flex items-center', SIZE[props.size], TONE(props.color)])
</script>

<template><span :class="cls"><slot /></span></template>
