<script setup>
import { computed } from 'vue'

const props = defineProps({
    variant: { type: String, default: 'text' }   // dot | text
    , count: { type: Number, default: 0 }
    , max: { type: Number, default: 99 }
})
const label = computed(() => props.count > props.max ? `${props.max}+` : String(props.count))
</script>

<template>
    <span class="relative inline-flex">
        <slot />
        <span v-if="variant === 'dot'" class="absolute -top-0.5 -right-0.5 size-2 rounded-full bg-fg-negative-primary" />
        <span v-else-if="count > 0" class="absolute -top-1.5 -right-2 min-w-4 h-4 px-1 rounded-full bg-fg-negative-primary text-white typo-caption2 typo-bold grid place-items-center">{{ label }}</span>
    </span>
</template>
