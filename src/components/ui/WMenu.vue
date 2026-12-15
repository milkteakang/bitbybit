<script setup>
// options: [{ value, label, disabled? }]. variant: normal | radio | checkbox

import { CheckIcon } from '@heroicons/vue/20/solid'

const props = defineProps({
    options: { type: Array, required: true }
    , variant: { type: String, default: 'normal' }
    , padding: { type: Number, default: 8 }   // cell padding 8 | 12
    , color: { type: String, default: 'blue' }   // 선택 항목 팔레트 색 이름
})
const model = defineModel()
function isOn(v) { return props.variant === 'checkbox' ? (model.value || []).includes(v) : model.value === v }
function pick(o) {
    if (o.disabled) return
    if (props.variant === 'checkbox') {
        const cur = model.value || []
        model.value = cur.includes(o.value) ? cur.filter(x => x !== o.value) : [...cur, o.value]
    } else model.value = o.value
}
</script>

<template>
    <ul role="listbox" class="w-full min-w-48 rounded-ctl-sm bg-bg-neutral-primary shadow-wds-large border border-line-neutral-secondary p-2 max-h-80 overflow-y-auto wds-scroll">
        <li v-for="o in options" :key="o.value" role="option" :aria-selected="isOn(o.value)" @click="pick(o)"
            class="flex items-center gap-2 rounded-ctl-sm typo-label1 cursor-pointer hover:bg-surface-neutral-tertiary"
            :class="[padding === 12 ? 'px-3 py-3' : 'px-2 py-2', o.disabled && 'text-fg-disable-primary cursor-not-allowed', isOn(o.value) && `typo-bold text-${color}-600`]">
            <span v-if="variant === 'radio'" class="size-4 rounded-full border grid place-items-center" :class="isOn(o.value) ? `border-${color}-500` : 'border-line-neutral-primary'">
                <span v-if="isOn(o.value)" class="size-2 rounded-full" :class="`bg-${color}-500`" />
            </span>
            <span v-else-if="variant === 'checkbox'" class="size-4 rounded-[2px] border grid place-items-center" :class="isOn(o.value) ? `bg-${color}-500 border-transparent` : 'border-line-neutral-primary'">
                <CheckIcon v-if="isOn(o.value)" class="size-3.5 text-white" />
            </span>
            <span class="flex-1">{{ o.label }}</span>
        </li>
    </ul>
</template>
