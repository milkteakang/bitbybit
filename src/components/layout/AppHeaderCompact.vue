<script setup>
import WSegmentedControl from '../ui/WSegmentedControl.vue'
import { ref, watchEffect } from 'vue'
import { Bars3Icon } from '@heroicons/vue/24/outline'

const menu = defineModel('menu', { type: Boolean, default: false })

const THEMES = [{ value: 'light', label: 'Light' }, { value: 'dark', label: 'Dark' }]
const theme = ref(matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
watchEffect(() => {
    document.documentElement.classList.toggle('dark', theme.value === 'dark')
})
</script>

<template>
    <header class="sticky top-0 z-40 h-10 flex items-center gap-3 px-4 border-b border-line-neutral-secondary bg-bg-neutral-primary/90 backdrop-blur">
        <button class="size-7 grid place-items-center rounded-[6px] hover:bg-surface-neutral-tertiary cursor-pointer" @click="menu = !menu" aria-label="menu"><Bars3Icon class="size-5" /></button>
        <RouterLink to="/" class="typo-heading3 typo-bold">bit<span class="text-fg-brand-primary">by</span>bit</RouterLink>
        <div class="ml-auto flex items-center gap-2">
            <WSegmentedControl v-model="theme" :options="THEMES" />
        </div>
    </header>
</template>
