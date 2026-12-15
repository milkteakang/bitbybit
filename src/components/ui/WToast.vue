<script setup>
import { CheckCircleIcon } from '@heroicons/vue/20/solid'

defineProps({
    color: String                                   // 팔레트 색 이름. 있으면 아이콘 표시, 없으면 기본 토스트
    , icon: { type: [Object, Function], default: CheckCircleIcon }   // color 가 있을 때 표시할 아이콘
    , action: String                                // 있으면 Snackbar (액션 버튼 표시)
})
defineEmits(['action'])
</script>

<template>
    <div role="status" class="flex items-center gap-3 rounded-ctl-sm bg-surface-neutral-inverse text-white px-4 py-3 typo-body2 typo-bold shadow-wds-large w-full max-w-sm">
        <component :is="icon" v-if="color" class="size-5 shrink-0" :class="`text-${color}-400`" />
        <span class="flex-1"><slot /></span>
        <button v-if="action" class="typo-bold text-fg-brand-inverse cursor-pointer ml-4 shrink-0" @click="$emit('action')">{{ action }}</button>
    </div>
</template>
