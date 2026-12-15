<script setup>
defineProps({ title: String, lead: String })
</script>

<template>
    <article class="max-w-4xl">
        <h1 class="typo-title1 typo-bold">{{ title }}</h1>
        <p v-if="lead" class="mt-2 typo-body1-reading text-fg-neutral-tertiary">{{ lead }}</p>
        <div class="mt-8"><slot /></div>
    </article>
</template>
