<script setup>
defineProps({ size: { type: String, default: 'small' }, value: [String, Number], disabled: Boolean })
const model = defineModel()
</script>

<template>
    <label class="inline-flex items-center gap-2" :class="[size === 'small' ? 'typo-label1' : 'typo-body2', disabled ? 'text-fg-disable-primary' : 'cursor-pointer']">
        <input v-model="model" type="radio" :value="value" :disabled="disabled" class="peer sr-only" />
        <span :class="size === 'small' ? 'size-5' : 'size-6'" class="rounded-full border border-line-neutral-primary grid place-items-center transition-colors
            peer-checked:border-6 peer-checked:border-fg-brand-primary peer-focus-visible:outline-2 peer-focus-visible:outline-fg-brand-primary peer-disabled:bg-surface-disable-primary" />
        <slot />
    </label>
</template>
