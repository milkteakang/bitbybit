<script setup>
import WTextButton from '../ui/WTextButton.vue'
import { ref, watchEffect } from 'vue'

const dark = ref(matchMedia('(prefers-color-scheme: dark)').matches)
watchEffect(() => {
    document.documentElement.classList.toggle('dark', dark.value)
})
</script>

<template>
    <header class="sticky top-0 z-40 h-10 flex items-center gap-3 px-4 border-b border-line-neutral-secondary bg-bg-neutral-primary/90 backdrop-blur">
        <RouterLink to="/" class="typo-heading3 typo-bold">WDS <span class="text-fg-brand-primary">Vue</span></RouterLink>
        <div class="ml-auto flex items-center gap-2">
            <WTextButton size="small" @click="dark = !dark">{{ dark ? 'Light' : 'Dark' }}</WTextButton>
        </div>
    </header>
</template>
