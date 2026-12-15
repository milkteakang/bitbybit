<script setup>
defineProps({ size: { type: Number, default: 24 } })
</script>

<template>
    <span class="inline-block rounded-full border-2 border-fg-brand-primary border-t-transparent animate-spin" :style="{ width: size + 'px', height: size + 'px' }" role="status" aria-label="loading" />
</template>
