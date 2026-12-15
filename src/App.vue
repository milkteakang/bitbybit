<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { layouts } from './layouts/index.js'

const route = useRoute()
const layout = computed(() => layouts[route.meta.layout] ?? layouts.layoutdefault)
</script>

<template>
    <component :is="layout"><RouterView /></component>
</template>
