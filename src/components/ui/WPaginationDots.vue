<script setup>
defineProps({
    total: { type: Number, required: true }
    , size: { type: String, default: 'small' }   // medium 10px | small 6px
    , white: Boolean
})
const index = defineModel({ type: Number, default: 0 })
const SIZE = { medium: 'size-2.5 gap-2.5', small: 'size-1.5 gap-1.5' }
</script>

<template>
    <div class="inline-flex" :class="SIZE[size].split(' ')[1]" role="tablist">
        <button v-for="i in total" :key="i" role="tab" :aria-selected="index === i - 1" :aria-label="`${i}`" @click="index = i - 1"
            class="rounded-full cursor-pointer transition-colors" :class="[SIZE[size].split(' ')[0], index === i - 1 ? (white ? 'bg-white' : 'bg-fg-neutral-primary') : (white ? 'bg-white/40' : 'bg-fg-neutral-quaternary')]" />
    </div>
</template>
