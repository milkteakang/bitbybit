<script setup>
import { computed } from 'vue'

const props = defineProps({
    variant: { type: String, default: 'solid' }        // solid | outlined | text
    , color: { type: String, default: 'primary' }      // primary | assistive | negative
    , size: { type: String, default: 'small' }        // large | medium | small
    , disabled: Boolean
    , loading: Boolean
    , block: Boolean
})

const SIZE = {
    large: 'h-12 px-5 rounded-ctl-lg typo-body2 typo-bold gap-1.5'
    , medium: 'h-10 px-4 rounded-ctl-md typo-label1 typo-bold gap-1.5'
    , small: 'h-8 px-3 rounded-ctl-sm typo-caption1 typo-bold gap-1'
}
const TONE = {
    'solid-primary': 'bg-surface-brand-primary text-white hover:bg-surface-brand-strong active:bg-surface-brand-heavy'
    , 'solid-assistive': 'bg-surface-neutral-secondary text-fg-neutral-primary hover:bg-surface-neutral-strong'
    , 'solid-negative': 'bg-surface-negative-strong text-fg-negative-strong hover:bg-fg-negative-primary/20'
    , 'outlined-primary': 'border border-line-neutral-primary text-fg-brand-primary hover:bg-surface-brand-subtle'
    , 'outlined-assistive': 'border border-line-neutral-primary text-fg-neutral-primary hover:bg-surface-neutral-tertiary'
    , 'outlined-negative': 'border border-line-neutral-primary text-fg-negative-strong hover:bg-surface-negative-primary'
    , 'text-primary': 'text-fg-brand-primary hover:bg-surface-brand-subtle'
    , 'text-assistive': 'text-fg-neutral-secondary hover:bg-surface-neutral-tertiary'
    , 'text-negative': 'text-fg-negative-primary hover:bg-surface-negative-primary'
}
const cls = computed(() => [
    'inline-flex items-center justify-center whitespace-nowrap transition-colors cursor-pointer select-none'
    , 'disabled:bg-surface-disable-primary disabled:text-fg-disable-primary disabled:border-transparent disabled:cursor-not-allowed'
    , SIZE[props.size], TONE[`${props.variant}-${props.color}`], props.block && 'w-full'
])
</script>

<template>
    <button :class="cls" :disabled="disabled || loading">
        <span v-if="loading" class="size-4 rounded-full border-2 border-current border-t-transparent animate-spin" />
        <slot />
    </button>
</template>
