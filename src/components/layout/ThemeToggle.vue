<script setup>
import WSegmentedControl from '../ui/WSegmentedControl.vue'
import { ref, watchEffect } from 'vue'

const THEMES = [{ value: 'light', label: 'Light' }, { value: 'dark', label: 'Dark' }]
const theme = ref(matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
watchEffect(() => {
    document.documentElement.classList.toggle('dark', theme.value === 'dark')
})
</script>

<template>
    <WSegmentedControl v-model="theme" :options="THEMES" />
</template>
