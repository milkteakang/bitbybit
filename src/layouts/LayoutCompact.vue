<script setup>
import { ref } from 'vue'
import AppHeaderCompact from '../components/layout/AppHeaderCompact.vue'
import AppSidebar from '../components/layout/AppSidebar.vue'

const menu = ref(false)
</script>

<template>
    <AppHeaderCompact v-model:menu="menu" />
    <AppSidebar v-model:open="menu" overlay top="2.5rem" />
    <main class="mx-auto max-w-3xl px-6 py-10"><slot /></main>
</template>
