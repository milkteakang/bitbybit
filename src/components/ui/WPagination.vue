<script setup>
import { computed } from 'vue'
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/vue/20/solid'

const props = defineProps({
    total: { type: Number, required: true }   // 전체 페이지 수
    , variant: { type: String, default: 'extended' }   // extended | compact | minimize
    , color: String                                    // 팔레트 색 이름 (미지정 시 흑백)
})
const page = defineModel({ type: Number, default: 1 })
const go = n => { page.value = Math.min(props.total, Math.max(1, n)) }
const pages = computed(() => Array.from({ length: props.total }, (_, i) => i + 1))
const ARROW = 'size-8 grid place-items-center rounded-[6px] hover:bg-surface-neutral-tertiary disabled:text-fg-disable-primary cursor-pointer disabled:cursor-not-allowed'
</script>

<template>
    <nav class="inline-flex items-center gap-1" aria-label="pagination">
        <button :class="ARROW" :disabled="page <= 1" @click="go(page - 1)" aria-label="prev"><ChevronLeftIcon class="size-5" /></button>
        <template v-if="variant === 'extended'">
            <button v-for="n in pages" :key="n" @click="go(n)" :aria-current="n === page"
                class="min-w-8 h-8 px-2 rounded-[6px] typo-label1 typo-medium cursor-pointer"
                :class="n === page ? (color ? `bg-${color}-500 text-white` : 'bg-surface-neutral-inverse text-fg-neutral-inverse') : 'hover:bg-surface-neutral-tertiary'">{{ n }}</button>
        </template>
        <span v-else-if="variant === 'compact'" class="px-3 typo-body2"><b class="typo-bold">{{ page }}</b> / {{ total }}</span>
        <span v-else class="px-1 typo-label2 typo-medium text-fg-neutral-secondary">{{ page }}/{{ total }}</span>
        <button :class="ARROW" :disabled="page >= total" @click="go(page + 1)" aria-label="next"><ChevronRightIcon class="size-5" /></button>
    </nav>
</template>
