<script setup>
import { computed } from 'vue'

const props = defineProps({
    title: String
    , elevated: Boolean
    , divided: Boolean   // 헤더·푸터 구분선
    , filled: Boolean    // 헤더·푸터 배경색
    , color: String      // 팔레트 색 이름. 테두리·구분선·배경색·제목에 적용 (미지정 시 중립 회색)
})
const line = computed(() => props.color ? `border-${props.color}-200` : 'border-line-neutral-secondary')
const fill = computed(() => props.color ? `bg-${props.color}-050` : 'bg-surface-neutral-tertiary')
</script>

<template>
    <section class="rounded-ctl-sm bg-bg-neutral-primary border overflow-hidden" :class="[elevated ? 'shadow-wds-medium border-transparent' : line]">
        <h3 v-if="title" class="typo-heading2 typo-bold px-5 py-4" :class="[divided && ['border-b', line], filled && fill, color && `text-${color}-700`]">{{ title }}</h3>
        <div class="typo-body2 text-fg-neutral-secondary px-5 py-4"><slot /></div>
        <footer v-if="$slots.footer" class="px-5 py-3 flex gap-2" :class="[divided && ['border-t', line], filled && fill]"><slot name="footer" /></footer>
    </section>
</template>
