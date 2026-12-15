<script setup>
import { useId } from 'vue'

defineProps({ label: String, message: String, error: Boolean, required: Boolean })
const id = useId()
</script>

<template>
    <div class="flex flex-col gap-1.5" role="group" :aria-labelledby="`${id}-l`" :aria-describedby="`${id}-m`">
        <span v-if="label" :id="`${id}-l`" class="typo-label2 typo-medium text-fg-neutral-secondary">
            {{ label }}<span v-if="required" class="text-fg-negative-primary ml-0.5">*</span>
        </span>
        <slot />
        <span v-if="message" :id="`${id}-m`" class="typo-caption1" :class="error ? 'text-fg-negative-primary' : 'text-fg-neutral-tertiary'">{{ message }}</span>
    </div>
</template>
