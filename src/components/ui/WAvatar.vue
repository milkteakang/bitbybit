<script setup>
import { computed } from 'vue'

const props = defineProps({ name: { type: String, default: '' }, size: { type: Number, default: 40 } })
const initial = computed(() => props.name.trim().slice(0, 1))
</script>

<template>
    <span class="inline-grid place-items-center rounded-full bg-surface-brand-subtle text-fg-brand-primary typo-label1 typo-bold select-none"
        :style="{ width: size + 'px', height: size + 'px' }">{{ initial }}</span>
</template>
