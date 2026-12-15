<script setup>
import { computed } from 'vue'

const props = defineProps({
    type: { type: String, default: 'info' }   // info | success | warning | error
    , title: String
})
const TONE = {
    info: 'bg-surface-brand-subtle border-line-brand-primary text-fg-brand-primary'
    , success: 'bg-surface-positive-primary border-line-positive-primary text-fg-positive-primary'
    , warning: 'bg-surface-cautionary-primary border-line-cautionary-primary text-fg-cautionary-primary'
    , error: 'bg-surface-negative-primary border-line-negative-primary text-fg-negative-primary'
}
const cls = computed(() => ['rounded-ctl-sm border px-4 py-3', TONE[props.type]])
</script>

<template>
    <div :class="cls" role="alert">
        <p v-if="title" class="typo-label1 typo-bold">{{ title }}</p>
        <p class="typo-body2 text-fg-neutral-primary"><slot /></p>
    </div>
</template>
