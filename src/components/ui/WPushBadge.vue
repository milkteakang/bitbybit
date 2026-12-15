<script setup>
import { computed } from 'vue'

const props = defineProps({
    variant: { type: String, default: 'text' }   // dot | text
    , count: { type: Number, default: 0 }
    , max: { type: Number, default: 99 }
    , color: { type: String, default: 'red' }   // 팔레트 색 이름
})
const label = computed(() => props.count > props.max ? `${props.max}+` : String(props.count))
</script>

<template>
    <span class="relative inline-flex">
        <slot />
        <span v-if="variant === 'dot'" class="absolute -top-0.5 -right-0.5 size-2 rounded-full" :class="`bg-${color}-500`" />
        <span v-else-if="count > 0" class="absolute -top-1.5 -right-2 min-w-4 h-4 px-1 rounded-full text-white typo-caption2 typo-bold grid place-items-center" :class="`bg-${color}-500`">{{ label }}</span>
    </span>
</template>
