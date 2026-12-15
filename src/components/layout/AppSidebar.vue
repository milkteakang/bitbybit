<script setup>
import { nav } from '../../routes.js'

const open = defineModel('open', { type: Boolean, default: true })
const mobile = matchMedia('(max-width: 767px)')
</script>

<template>
    <aside class="w-64 shrink-0 p-4 md:sticky md:top-14 md:h-[calc(100vh-3.5rem)] overflow-y-auto bg-bg-neutral-primary max-md:fixed max-md:inset-y-14 max-md:z-30 max-md:border-r max-md:border-line-neutral-secondary"
        :class="open ? 'block' : 'hidden'" @click="mobile.matches && (open = false)">
        <nav v-for="g in nav" :key="g.group" class="mb-6">
            <p class="px-3 mb-1 typo-caption1 typo-bold text-fg-neutral-tertiary uppercase">{{ g.group }}</p>
            <RouterLink v-for="i in g.items" :key="i.path" :to="i.path"
                class="block px-3 py-1.5 rounded-[6px] typo-label1 text-fg-neutral-secondary hover:bg-surface-neutral-tertiary"
                active-class="!bg-surface-brand-subtle !text-fg-brand-primary typo-bold">{{ i.label }}</RouterLink>
        </nav>
    </aside>
</template>
