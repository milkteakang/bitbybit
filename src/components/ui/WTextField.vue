<script setup>
const props = defineProps({
    size: { type: String, default: 'small' }   // large 48 | medium 40 | small 32
    , label: String
    , placeholder: String
    , helper: String
    , color: String   // 팔레트 색 이름. 지정하면 포커스 없이도 테두리에 항상 표시, 미지정 시 회색 테두리 + 포커스 시 blue
    , error: Boolean
    , disabled: Boolean
})
const SIZE = {
    large: 'h-12 px-4 rounded-ctl-lg typo-body2'
    , medium: 'h-10 px-4 rounded-ctl-md typo-label1'
    , small: 'h-8 px-3 rounded-ctl-sm typo-label2'
}
const model = defineModel({ type: String, default: '' })
</script>

<template>
    <label class="flex flex-col gap-1.5">
        <span v-if="label" class="typo-label2 typo-medium text-fg-neutral-secondary">{{ label }}</span>
        <input
            v-model="model" :placeholder="placeholder" :disabled="disabled"
            class="bg-bg-neutral-primary text-fg-neutral-primary placeholder:text-fg-inactive-primary border transition-colors outline-none disabled:bg-surface-disable-primary disabled:text-fg-disable-primary"
            :class="[SIZE[size], error ? 'border-red-500 focus:border-red-500' : color ? `border-${color}-500` : 'border-line-neutral-primary focus:border-blue-500']"
        />
        <span v-if="helper" class="typo-caption1" :class="error ? 'text-red-600' : 'text-fg-neutral-tertiary'">{{ helper }}</span>
    </label>
</template>
