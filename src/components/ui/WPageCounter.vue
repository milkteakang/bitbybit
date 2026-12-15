<script setup>
defineProps({
    current: { type: Number, required: true }
    , total: { type: Number, required: true }
    , size: { type: String, default: 'small' }   // medium | small
    , alternative: Boolean
})
const SIZE = { medium: 'h-8.5 px-3 typo-body2', small: 'h-6.5 px-2.5 typo-label2' }
</script>

<template>
    <span class="inline-flex items-center rounded-full bg-black/50 typo-bold" :class="[SIZE[size], alternative ? 'text-white' : 'text-fg-inactive-primary']">
        <span class="text-white">{{ current }}</span><span class="mx-0.5">/</span>{{ total }}
    </span>
</template>
