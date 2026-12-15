<script setup>
defineProps({
    options: { type: Array, required: true }   // [{ value, label }]
    , variant: { type: String, default: 'normal' }   // normal | alternative
})
const model = defineModel()
</script>

<template>
    <div class="flex gap-2 overflow-x-auto wds-scroll" role="tablist">
        <button v-for="o in options" :key="o.value" role="tab" :aria-selected="model === o.value" @click="model = o.value"
            class="h-8 px-3 rounded-full typo-caption1 typo-medium whitespace-nowrap cursor-pointer transition-colors"
            :class="model === o.value
                ? (variant === 'alternative' ? 'bg-surface-brand-subtle text-fg-brand-primary' : 'bg-surface-neutral-inverse text-fg-neutral-inverse')
                : 'bg-surface-neutral-tertiary text-fg-neutral-secondary hover:bg-surface-neutral-secondary'">{{ o.label }}</button>
    </div>
</template>
