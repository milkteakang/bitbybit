<script setup>
import WButton from '../ui/WButton.vue'
import { ref, watchEffect } from 'vue'
import { Bars3Icon } from '@heroicons/vue/24/outline'

const menu = defineModel('menu', { type: Boolean, default: false })
const dark = ref(matchMedia('(prefers-color-scheme: dark)').matches)
watchEffect(() => {
    document.documentElement.classList.toggle('dark', dark.value)
})
</script>

<template>
    <header class="sticky top-0 z-40 h-14 flex items-center gap-3 px-4 border-b border-line-neutral-secondary bg-bg-neutral-primary/90 backdrop-blur">
        <button class="size-9 grid place-items-center rounded-[6px] hover:bg-surface-neutral-tertiary cursor-pointer" @click="menu = !menu" aria-label="menu"><Bars3Icon class="size-5" /></button>
        <RouterLink to="/" class="typo-heading2 typo-bold">WDS <span class="text-fg-brand-primary">Vue</span></RouterLink>
        <div class="ml-auto flex items-center gap-2">
            <WButton size="small" variant="outlined" color="assistive" @click="dark = !dark">{{ dark ? 'Light' : 'Dark' }}</WButton>
        </div>
    </header>
</template>
