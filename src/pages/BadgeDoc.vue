<script setup>
import { ref } from 'vue'
import DocPage from '../components/doc/DocPage.vue'
import DocH2 from '../components/doc/DocH2.vue'
import DocExample from '../components/doc/DocExample.vue'
import PropsTable from '../components/doc/PropsTable.vue'
import { COLORS } from '../components/doc/palette.js'
import WBadge from '../components/ui/WBadge.vue'
import WPushBadge from '../components/ui/WPushBadge.vue'
import WIconButton from '../components/ui/WIconButton.vue'
import { BellIcon } from '@heroicons/vue/24/outline'

const n = ref(120)
const push = `<WPushBadge variant="dot"><WIconButton label="알림"><BellIcon /></WIconButton></WPushBadge>
<WPushBadge :count="5">…</WPushBadge>
<WPushBadge :count="120">…</WPushBadge>  <!-- 99+ -->`

const code = `<WBadge>gray</WBadge>
<WBadge color="blue">blue</WBadge>
<WBadge color="green">green</WBadge>
<WBadge color="orange">orange</WBadge>
<WBadge color="red">red</WBadge>
<!-- COLORS 12색 모두 동일 -->
<WBadge size="medium">Medium</WBadge>`
const rows = [
    { name: 'size', type: "'medium' | 'small'", default: 'small', desc: '24 / 20px' },{ name: 'color', type: "'blue' | 'sky' | ... | 'gray'", default: 'gray', desc: '팔레트 색 이름' }]
const pushRows = [{ name: 'variant', type: "'dot' | 'text'", default: 'text', desc: '점 / 숫자' }, { name: 'count', type: 'number', default: '0', desc: '숫자' }, { name: 'max', type: 'number', default: '99', desc: '초과 시 "99+"' }]
</script>

<template>
    <DocPage title="Badge · Push Badge" lead="상태·카테고리를 짧게 표시합니다.">
        <DocH2>Badge</DocH2>
        <DocExample :code="code"><WBadge v-for="c in COLORS" :key="c" :color="c">{{ c }}</WBadge><WBadge size="medium">medium</WBadge></DocExample>
        <PropsTable :rows="rows" />
        <DocH2>Push Badge</DocH2>
        <p class="typo-body2 text-fg-neutral-secondary">아이콘 등 다른 요소의 모서리에 붙이는 알림 점/숫자 배지입니다.</p>
        <DocExample :code="push" class="gap-8">
            <WPushBadge variant="dot"><WIconButton label="알림" variant="background"><BellIcon /></WIconButton></WPushBadge>
            <WPushBadge :count="5"><WIconButton label="알림" variant="background"><BellIcon /></WIconButton></WPushBadge>
            <WPushBadge :count="n"><WIconButton label="알림" variant="background"><BellIcon /></WIconButton></WPushBadge>
        </DocExample>
        <PropsTable :rows="pushRows" />
        <DocExample code='<WPushBadge :count="5" color="blue">…</WPushBadge>  <!-- 기본 red, COLORS 12색 -->'><WPushBadge v-for="c in COLORS" :key="c" :count="5" :color="c"><WIconButton label="알림" variant="background"><BellIcon /></WIconButton></WPushBadge></DocExample>
    </DocPage>
</template>
