<script setup>
import { nav } from '../../routes.js'
import WNavMenu from '../ui/WNavMenu.vue'

const groups = nav.map(g => ({ label: g.group, items: g.items.map(i => ({ to: i.path, label: i.label })) }))
const open = defineModel('open', { type: Boolean, default: true })
const props = defineProps({ overlay: Boolean, top: { type: String, default: '2.5rem' } })   // overlay: 항상 화면 위에 뜨는 서랍형 (compact)
const mobile = matchMedia('(max-width: 767px)')
</script>

<template>
    <aside class="w-64 shrink-0 p-4 overflow-y-auto bg-bg-neutral-primary"
        :class="[open ? 'block' : 'hidden', overlay ? 'fixed bottom-0 left-0 z-30 border-r border-line-neutral-secondary' : 'md:sticky md:top-10 md:h-[calc(100vh-2.5rem)] max-md:fixed max-md:inset-y-10 max-md:z-30 max-md:border-r max-md:border-line-neutral-secondary']"
        :style="overlay ? { top } : undefined" @click="(overlay || mobile.matches) && (open = false)">
        <WNavMenu :groups="groups" />
    </aside>
</template>
