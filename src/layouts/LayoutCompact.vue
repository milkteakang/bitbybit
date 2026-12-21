<script setup>
import { ref } from 'vue'
import AppHeaderCompact from '../components/layout/AppHeaderCompact.vue'
import AppFooterCompact from '../components/layout/AppFooterCompact.vue'
import AppSidebar from '../components/layout/AppSidebar.vue'

const menu = ref(false)
</script>

<template>
    <AppHeaderCompact v-model:menu="menu" />
    <AppSidebar v-model:open="menu" overlay top="2.5rem" />
    <main class="flex flex-col px-4 py-8 min-h-[calc(100vh-5rem)]">
        <div class="flex-1"><slot /></div>
    </main>
    <AppFooterCompact />
</template>
