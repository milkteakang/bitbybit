<script setup>
import { ref, computed } from 'vue'
import WMenu from './WMenu.vue'

const props = defineProps({
    options: { type: Array, required: true }   // [{ value, label }]
    , size: { type: String, default: 'small' }
    , placeholder: String
    , color: String   // 팔레트 색 이름. 지정하면 포커스 없이도 테두리에 항상 표시, 미지정 시 회색 테두리 + 포커스 시 blue
})
const SIZE = { large: 'h-12 px-4 rounded-ctl-lg typo-body2', medium: 'h-10 px-4 rounded-ctl-md typo-label1', small: 'h-8 px-3 rounded-ctl-sm typo-label2' }
const model = defineModel()
const query = ref('')
const open = ref(false)
const filtered = computed(() => props.options.filter(o => o.label.toLowerCase().includes(query.value.toLowerCase())))
function select(v) {
    model.value = v
    query.value = props.options.find(o => o.value === v)?.label ?? ''
    open.value = false
}
</script>

<template>
    <div class="relative w-full">
        <input v-model="query" :placeholder="placeholder" @focus="open = true" @input="open = true" @keydown.esc="open = false"
            class="w-full border outline-none bg-bg-neutral-primary placeholder:text-fg-inactive-primary" :class="[SIZE[size], color ? `border-${color}-500` : 'border-line-neutral-primary focus:border-blue-500']" />
        <div v-if="open && filtered.length" class="absolute z-20 mt-1 w-full">
            <WMenu :model-value="model" :color="color ?? 'blue'" :options="filtered" @update:model-value="select" />
        </div>
    </div>
</template>
