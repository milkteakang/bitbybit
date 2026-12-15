<script setup>
defineProps({
    text: { type: String, required: true }
    , position: { type: String, default: 'top' }   // top | bottom | left | right
})
const POS = {
    top: 'bottom-full left-1/2 -translate-x-1/2 mb-2'
    , bottom: 'top-full left-1/2 -translate-x-1/2 mt-2'
    , left: 'right-full top-1/2 -translate-y-1/2 mr-2'
    , right: 'left-full top-1/2 -translate-y-1/2 ml-2'
}
</script>

<template>
    <span class="relative inline-flex group">
        <slot />
        <span role="tooltip" class="pointer-events-none absolute z-30 whitespace-nowrap rounded-ctl-sm bg-surface-neutral-inverse text-fg-neutral-inverse px-3 py-2 typo-label1 typo-medium opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity" :class="POS[position]">{{ text }}</span>
    </span>
</template>
