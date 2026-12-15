<script setup>
import { computed } from 'vue'

const props = defineProps({ size: { type: String, default: 'small' }, color: { type: String, default: 'blue' }, label: { type: String, required: true }, disabled: Boolean })
const on = defineModel({ type: Boolean, default: false })
const SIZE = { large: 'size-12 rounded-ctl-lg [&_svg]:size-6', medium: 'size-10 rounded-ctl-md [&_svg]:size-5', small: 'size-8 rounded-ctl-sm [&_svg]:size-4' }
const cls = computed(() => [
    'inline-grid place-items-center transition-colors cursor-pointer disabled:text-fg-disable-primary disabled:cursor-not-allowed'
    , SIZE[props.size]
    , on.value ? `text-${props.color}-600 bg-${props.color}-050` : 'text-fg-neutral-tertiary hover:bg-surface-neutral-tertiary'
])
</script>

<template><button :class="cls" :disabled="disabled" :aria-label="label" :aria-pressed="on" @click="on = !on"><slot /></button></template>
