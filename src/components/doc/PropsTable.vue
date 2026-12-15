<script setup>
defineProps({ rows: { type: Array, required: true } })   // [{ name, type, default, desc }]
</script>

<template>
    <div class="my-6 overflow-x-auto rounded-wds-10 border border-line-neutral-secondary">
        <table class="w-full text-left typo-label2">
            <thead class="bg-bg-neutral-secondary text-fg-neutral-tertiary">
                <tr><th class="px-4 py-2.5">Prop</th><th class="px-4 py-2.5">Type</th><th class="px-4 py-2.5">Default</th><th class="px-4 py-2.5">Description</th></tr>
            </thead>
            <tbody>
                <tr v-for="r in rows" :key="r.name" class="border-t border-line-neutral-secondary align-top">
                    <td class="px-4 py-2.5 font-mono text-fg-brand-primary">{{ r.name }}</td>
                    <td class="px-4 py-2.5 font-mono text-fg-neutral-secondary">{{ r.type }}</td>
                    <td class="px-4 py-2.5 font-mono text-fg-neutral-tertiary">{{ r.default ?? '—' }}</td>
                    <td class="px-4 py-2.5 text-fg-neutral-secondary">{{ r.desc }}</td>
                </tr>
            </tbody>
        </table>
    </div>
</template>
