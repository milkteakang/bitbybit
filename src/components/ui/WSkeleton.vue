<script setup>
import { computed } from 'vue'

const props = defineProps({
    shape: { type: String, default: 'text' }   // 'text' | 'rectangle' | 'circle'
    , width: { type: [Number, String], default: null }
    , height: { type: [Number, String], default: null }
    , lines: { type: Number, default: 1 }      // text 전용: 줄 수 (마지막 줄은 60%)
    , animated: { type: Boolean, default: true }
})

const px = v => typeof v === 'number' ? v + 'px' : v

const base = computed(() => `bg-gray-200 dark:bg-gray-700 ${props.animated ? 'animate-pulse' : ''}`)
const style = computed(() => {
    if (props.shape === 'circle') {
        const d = px(props.width ?? props.height ?? 40)
        return { width: d, height: d }
    }
    return {
        width: px(props.width ?? '100%')
        , height: px(props.height ?? (props.shape === 'text' ? 14 : 120))
    }
})
</script>

<template>
    <div v-if="shape === 'text' && lines > 1" class="flex flex-col gap-2" :style="{ width: style.width }" role="status" aria-label="loading">
        <span v-for="n in lines" :key="n" :class="`block rounded-ctl-sm ${base}`" :style="{ height: style.height, width: n === lines ? '60%' : '100%' }" />
    </div>
    <span
        v-else
        :class="`block ${shape === 'circle' ? 'rounded-full' : shape === 'text' ? 'rounded-ctl-sm' : 'rounded-ctl-lg'} ${base}`"
        :style="style"
        role="status"
        aria-label="loading"
    />
</template>
