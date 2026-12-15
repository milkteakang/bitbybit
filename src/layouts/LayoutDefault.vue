<script setup>
import { ref } from 'vue'
import AppHeader from '../components/layout/AppHeader.vue'
import AppSidebar from '../components/layout/AppSidebar.vue'

const menu = ref(!matchMedia('(max-width: 767px)').matches)
</script>

<template>
    <AppHeader v-model:menu="menu" />
    <div class="mx-auto flex" :class="menu ? 'max-w-7xl' : 'max-w-none'">
        <AppSidebar v-model:open="menu" />
        <main class="flex-1 min-w-0 px-6 py-10 md:px-10" :class="menu ? '' : '[&_article]:max-w-none'"><slot /></main>
    </div>
</template>
