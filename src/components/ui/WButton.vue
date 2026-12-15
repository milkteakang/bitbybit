<script setup>
import { computed } from 'vue'

const props = defineProps({
    variant: { type: String, default: 'solid' }        // solid | outlined | text
    , color: { type: String, default: 'blue' }         // 팔레트 색 이름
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
// color = 팔레트 색 이름(blue, sky, cyan, green, lime, orange, vermilion, red, pink, purple, violet, gray)
const TONE = {
    solid: c => `bg-${c}-500 text-white hover:bg-${c}-600 active:bg-${c}-700`
    , outlined: c => `border border-${c}-500 text-${c}-600 hover:bg-${c}-050`
    , text: c => `text-${c}-600 hover:bg-${c}-050`
}
const cls = computed(() => [
    'inline-flex items-center justify-center whitespace-nowrap transition-colors cursor-pointer select-none'
    , 'disabled:bg-surface-disable-primary disabled:text-fg-disable-primary disabled:border-transparent disabled:cursor-not-allowed'
    , SIZE[props.size], TONE[props.variant](props.color), props.block && 'w-full'
])
</script>

<template>
    <button :class="cls" :disabled="disabled || loading">
        <span v-if="loading" class="size-4 rounded-full border-2 border-current border-t-transparent animate-spin" />
        <slot />
    </button>
</template>
