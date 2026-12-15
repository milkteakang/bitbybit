<script setup>
import { ref } from 'vue'
import DocPage from '../components/doc/DocPage.vue'
import DocH2 from '../components/doc/DocH2.vue'
import DocExample from '../components/doc/DocExample.vue'
import PropsTable from '../components/doc/PropsTable.vue'
import WToast from '../components/ui/WToast.vue'
import WPushBadge from '../components/ui/WPushBadge.vue'
import WIconButton from '../components/ui/WIconButton.vue'
import { BellIcon } from '@heroicons/vue/24/outline'

const n = ref(120)
const toast = `<WToast>저장되었습니다</WToast>
<WToast variant="positive">완료되었습니다</WToast>
<WToast variant="cautionary">곧 만료됩니다</WToast>
<WToast variant="negative">실패했습니다</WToast>`
const snack = `<WToast action="실행 취소" @action="undo">삭제되었습니다</WToast>`
const badge = `import { BellIcon } from '@heroicons/vue/24/outline'

<WPushBadge variant="dot"><WIconButton label="알림"><BellIcon /></WIconButton></WPushBadge>
<WPushBadge :count="5">…</WPushBadge>
<WPushBadge :count="120">…</WPushBadge>  <!-- 99+ -->`
const rows = {
    toast: [{ name: 'variant', type: "'normal' | 'positive' | 'cautionary' | 'negative'", default: 'normal', desc: '아이콘 색상' }, { name: 'action', type: 'string', desc: '값이 있으면 Snackbar(액션 버튼 표시)' }, { name: '@action', type: 'event', desc: '액션 버튼 클릭' }]
    , badge: [{ name: 'variant', type: "'dot' | 'text'", default: 'text', desc: '점 / 숫자' }, { name: 'count', type: 'number', default: '0', desc: '숫자' }, { name: 'max', type: 'number', default: '99', desc: '초과 시 "99+"' }]
}
</script>

<template>
    <DocPage title="Toast · Snackbar · Push Badge" lead="Figma Feedback 영역의 나머지 컴포넌트.">
        <DocH2>Toast</DocH2>
        <DocExample :code="toast"><div class="w-full grid gap-3"><WToast>저장되었습니다</WToast><WToast variant="positive">완료되었습니다</WToast><WToast variant="cautionary">곧 만료됩니다</WToast><WToast variant="negative">실패했습니다</WToast></div></DocExample>
        <DocH2>Snackbar</DocH2>
        <DocExample :code="snack"><WToast action="실행 취소">삭제되었습니다</WToast></DocExample>
        <PropsTable :rows="rows.toast" />
        <DocH2>Push Badge</DocH2>
        <DocExample :code="badge" class="gap-8">
            <WPushBadge variant="dot"><WIconButton label="알림" variant="background"><BellIcon /></WIconButton></WPushBadge>
            <WPushBadge :count="5"><WIconButton label="알림" variant="background"><BellIcon /></WIconButton></WPushBadge>
            <WPushBadge :count="n"><WIconButton label="알림" variant="background"><BellIcon /></WIconButton></WPushBadge>
        </DocExample>
        <PropsTable :rows="rows.badge" />
    </DocPage>
</template>
