<script setup>
defineProps({ title: String, elevated: Boolean })
</script>

<template>
    <section class="rounded-ctl-sm bg-bg-neutral-primary border border-line-neutral-secondary p-5" :class="elevated && 'shadow-wds-medium border-transparent'">
        <h3 v-if="title" class="typo-heading2 typo-bold mb-2">{{ title }}</h3>
        <div class="typo-body2 text-fg-neutral-secondary"><slot /></div>
        <footer v-if="$slots.footer" class="mt-4 flex gap-2"><slot name="footer" /></footer>
    </section>
</template>
