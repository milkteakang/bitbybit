<script setup>
import { ref, computed } from 'vue'
import WMenu from './WMenu.vue'
import { ChevronDownIcon } from '@heroicons/vue/20/solid'

const props = defineProps({
    options: { type: Array, required: true }
    , size: { type: String, default: 'small' }   // large 48 | medium 40 | small 32
    , placeholder: { type: String, default: '선택' }
    , disabled: Boolean
    , error: Boolean
    , color: String   // 팔레트 색 이름. 지정하면 닫혀 있어도 테두리에 항상 표시, 미지정 시 회색 테두리 + 열림 시 blue
})
const SIZE = { large: 'h-12 px-4 rounded-ctl-lg typo-body2', medium: 'h-10 px-4 rounded-ctl-md typo-label1', small: 'h-8 px-3 rounded-ctl-sm typo-label2' }
const model = defineModel()
const open = ref(false)
const current = computed(() => props.options.find(o => o.value === model.value))
</script>

<template>
    <div class="relative inline-block w-full" @keydown.esc="open = false">
        <button type="button" :disabled="disabled" @click="open = !open" :aria-expanded="open" aria-haspopup="listbox"
            class="w-full flex items-center justify-between gap-2 border bg-bg-neutral-primary transition-colors cursor-pointer disabled:bg-surface-disable-primary disabled:text-fg-disable-primary disabled:cursor-not-allowed"
            :class="[SIZE[size], error ? 'border-red-500' : color ? `border-${color}-500` : open ? 'border-blue-500' : 'border-line-neutral-primary', !current && 'text-fg-inactive-primary']">
            <span class="truncate">{{ current ? current.label : placeholder }}</span>
            <ChevronDownIcon class="size-5 shrink-0 transition-transform" :class="open && 'rotate-180'" />
        </button>
        <div v-if="open" class="absolute z-20 mt-1 w-full" @click="open = false">
            <WMenu v-model="model" :options="options" :color="color ?? 'blue'" />
        </div>
    </div>
</template>
