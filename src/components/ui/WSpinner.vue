<script setup>
defineProps({
    size: { type: Number, default: 24 }
    , color: { type: String, default: 'blue' }   // 팔레트 색 이름
})
</script>

<template>
    <span :class="`inline-block rounded-full border-2 border-${color}-500 border-t-transparent animate-spin`" :style="{ width: size + 'px', height: size + 'px' }" role="status" aria-label="loading" />
</template>
