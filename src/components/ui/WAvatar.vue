<script setup>
import { computed } from 'vue'

const props = defineProps({ name: { type: String, default: '' }, size: { type: Number, default: 40 }, color: { type: String, default: 'blue' } })
const initial = computed(() => props.name.trim().slice(0, 1))
</script>

<template>
    <span class="inline-grid place-items-center rounded-full typo-label1 typo-bold select-none"
        :class="`bg-${color}-050 text-${color}-700`" :style="{ width: size + 'px', height: size + 'px' }">{{ initial }}</span>
</template>
