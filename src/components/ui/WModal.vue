<script setup>
defineProps({ title: String })
const open = defineModel({ type: Boolean, default: false })
</script>

<template>
    <Teleport to="body">
        <div v-if="open" class="fixed inset-0 z-50 grid place-items-center p-4 bg-effect-dimmer-primary" @click.self="open = false" @keydown.esc="open = false">
            <div role="dialog" aria-modal="true" class="w-full max-w-md rounded-ctl-sm bg-bg-neutral-primary shadow-wds-xlarge p-5">
                <h3 v-if="title" class="typo-headline1 typo-bold mb-2">{{ title }}</h3>
                <div class="typo-body2 text-fg-neutral-secondary"><slot /></div>
                <footer class="mt-6 flex justify-end gap-2"><slot name="footer" /></footer>
            </div>
        </div>
    </Teleport>
</template>
