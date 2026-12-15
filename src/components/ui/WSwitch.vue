<script setup>
defineProps({ size: { type: String, default: 'small' }, color: { type: String, default: 'blue' }, disabled: Boolean })
const model = defineModel({ type: Boolean, default: false })
</script>

<template>
    <label class="inline-flex items-center gap-2 typo-body2" :class="disabled ? 'text-fg-disable-primary' : 'cursor-pointer'">
        <input v-model="model" type="checkbox" role="switch" :disabled="disabled" class="peer sr-only" />
        <span :class="[size === 'small' ? 'w-[39px] h-6 after:size-5 peer-checked:after:translate-x-[15px]' : 'w-[52px] h-8 after:size-7 peer-checked:after:translate-x-5', `peer-checked:bg-${color}-500 peer-focus-visible:outline-${color}-500`]" class="relative rounded-full bg-surface-neutral-strong transition-colors peer-disabled:opacity-40
            peer-focus-visible:outline-2
            after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:rounded-full after:bg-white after:shadow-wds-xsmall after:transition-transform" />
        <slot />
    </label>
</template>
