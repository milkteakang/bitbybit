<script setup>
defineProps({
    size: { type: String, default: 'small' }   // large | medium | small (글자 15 / 14 / 13px)
    , label: String, placeholder: String, helper: String, error: Boolean, disabled: Boolean
    , rows: { type: Number, default: 3 }
})
const SIZE = { large: 'typo-body2 p-4 rounded-ctl-lg', medium: 'typo-label1 p-3.5 rounded-ctl-md', small: 'typo-label2 p-3 rounded-ctl-sm' }
const model = defineModel({ type: String, default: '' })
</script>

<template>
    <label class="flex flex-col gap-1.5">
        <span v-if="label" class="typo-label2 typo-medium text-fg-neutral-secondary">{{ label }}</span>
        <textarea v-model="model" :rows="rows" :placeholder="placeholder" :disabled="disabled"
            class="bg-bg-neutral-primary text-fg-neutral-primary placeholder:text-fg-inactive-primary border transition-colors outline-none resize-y disabled:bg-surface-disable-primary disabled:text-fg-disable-primary"
            :class="[SIZE[size], error ? 'border-line-negative-primary focus:border-fg-negative-primary' : 'border-line-neutral-primary focus:border-fg-brand-primary']" />
        <span v-if="helper" class="typo-caption1" :class="error ? 'text-fg-negative-primary' : 'text-fg-neutral-tertiary'">{{ helper }}</span>
    </label>
</template>
