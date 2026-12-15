<script setup>
import { CheckIcon } from '@heroicons/vue/20/solid'
defineProps({ size: { type: String, default: 'small' }, color: { type: String, default: 'blue' }, disabled: Boolean })
const model = defineModel({ type: Boolean, default: false })
</script>

<template>
    <label class="inline-flex items-center gap-2" :class="[size === 'small' ? 'typo-label1' : 'typo-body2', disabled ? 'text-fg-disable-primary' : 'cursor-pointer']">
        <input v-model="model" type="checkbox" :disabled="disabled" class="peer sr-only" />
        <span :class="[size === 'small' ? 'size-5' : 'size-6', `peer-checked:bg-${color}-500 peer-focus-visible:outline-${color}-500`]" class="rounded-[2px] border border-line-neutral-primary grid place-items-center transition-colors
            peer-checked:border-transparent peer-focus-visible:outline-2
            peer-disabled:bg-surface-disable-primary [&>svg]:opacity-0 peer-checked:[&>svg]:opacity-100">
            <CheckIcon class="size-4 text-white" />
        </span>
        <slot />
    </label>
</template>
