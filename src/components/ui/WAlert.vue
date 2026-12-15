<script setup>
import { computed } from 'vue'

const props = defineProps({
    color: { type: String, default: 'blue' }   // 팔레트 색 이름
    , title: String
})
const cls = computed(() => [`rounded-ctl-sm border px-4 py-3 bg-${props.color}-050 border-${props.color}-200 text-${props.color}-700`])
</script>

<template>
    <div :class="cls" role="alert">
        <p v-if="title" class="typo-label1 typo-bold">{{ title }}</p>
        <p class="typo-body2 text-fg-neutral-primary"><slot /></p>
    </div>
</template>
