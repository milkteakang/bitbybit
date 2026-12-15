<script setup>
import { computed } from 'vue'
import { CheckCircleIcon, ExclamationCircleIcon, XCircleIcon } from '@heroicons/vue/20/solid'

const props = defineProps({
    variant: { type: String, default: 'normal' }   // normal | positive | cautionary | negative
    , action: String                                // 있으면 Snackbar (액션 버튼 표시)
})
defineEmits(['action'])
const ICON = { normal: 'text-white', positive: 'text-fg-positive-primary', cautionary: 'text-fg-cautionary-primary', negative: 'text-fg-negative-primary' }
const ICONS = { positive: CheckCircleIcon, cautionary: ExclamationCircleIcon, negative: XCircleIcon }
const cls = computed(() => ICON[props.variant])
</script>

<template>
    <div role="status" class="flex items-center gap-3 rounded-ctl-sm bg-surface-neutral-inverse text-white px-4 py-3 typo-body2 typo-bold shadow-wds-large w-full max-w-sm">
        <component :is="ICONS[variant]" v-if="variant !== 'normal'" class="size-5 shrink-0" :class="cls" />
        <span class="flex-1"><slot /></span>
        <button v-if="action" class="typo-bold text-fg-brand-inverse cursor-pointer ml-4 shrink-0" @click="$emit('action')">{{ action }}</button>
    </div>
</template>
