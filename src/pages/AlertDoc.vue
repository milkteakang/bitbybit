<script setup>
import DocPage from '../components/doc/DocPage.vue'
import DocH2 from '../components/doc/DocH2.vue'
import DocExample from '../components/doc/DocExample.vue'
import PropsTable from '../components/doc/PropsTable.vue'
import { COLORS } from '../components/doc/palette.js'
import WAlert from '../components/ui/WAlert.vue'
import WToast from '../components/ui/WToast.vue'
import { ExclamationCircleIcon, XCircleIcon } from '@heroicons/vue/20/solid'

const code = `<WAlert color="blue" title="안내">변경 사항이 저장되었습니다.</WAlert>
<WAlert color="green">완료되었습니다.</WAlert>
<WAlert color="orange">곧 만료됩니다.</WAlert>
<WAlert color="red" title="오류">요청에 실패했습니다.</WAlert>
<!-- COLORS 12색 모두 동일 -->`
const toast = `import { ExclamationCircleIcon, XCircleIcon } from '@heroicons/vue/20/solid'

<WToast>기본</WToast>
<WToast color="blue">blue</WToast>
<WToast color="sky">sky</WToast>
<WToast color="cyan">cyan</WToast>
<WToast color="green">green</WToast>
<WToast color="lime">lime</WToast>
<WToast color="orange" :icon="ExclamationCircleIcon">orange</WToast>
<WToast color="vermilion">vermilion</WToast>
<WToast color="red" :icon="XCircleIcon">red</WToast>
<WToast color="pink">pink</WToast>
<WToast color="purple">purple</WToast>
<WToast color="violet">violet</WToast>
<WToast color="gray">gray</WToast>
<!-- icon 을 생략하면 CheckCircleIcon -->`
const snack = `<WToast action="실행 취소" @action="undo">삭제되었습니다</WToast>`
const toastRows = [{ name: 'color', type: "'blue' | 'sky' | ... | 'gray'", desc: '팔레트 색 이름. 있으면 아이콘 표시' }, { name: 'icon', type: 'Component', default: 'CheckCircleIcon', desc: 'color 가 있을 때 표시할 아이콘' }, { name: 'action', type: 'string', desc: '값이 있으면 Snackbar(액션 버튼 표시)' }, { name: '@action', type: 'event', desc: '액션 버튼 클릭' }]
const rows = [
    { name: 'color', type: "'blue' | 'sky' | ... | 'gray'", default: 'blue', desc: '팔레트 색 이름' }
    , { name: 'title', type: 'string', desc: '제목' }
]
</script>

<template>
    <DocPage title="Alert · Toast · Snackbar" lead="피드백 메시지. Alert 는 인라인, Toast 는 일시적으로 떠 있는 알림, Snackbar 는 액션 버튼이 있는 Toast 입니다.">
        <DocH2>Alert</DocH2>
        <DocExample :code="code">
            <div class="w-full grid gap-3">
                <WAlert v-for="c in COLORS" :key="c" :color="c" :title="c">변경 사항이 저장되었습니다.</WAlert>
            </div>
        </DocExample>
        <PropsTable :rows="rows" />
        <DocH2>Toast</DocH2>
        <DocExample :code="toast"><div class="w-full grid gap-3"><WToast>기본</WToast><WToast v-for="c in COLORS" :key="c" :color="c" :icon="c === 'red' ? XCircleIcon : c === 'orange' ? ExclamationCircleIcon : undefined">{{ c }}</WToast></div></DocExample>
        <DocH2>Snackbar</DocH2>
        <DocExample :code="snack"><WToast action="실행 취소">삭제되었습니다</WToast></DocExample>
        <PropsTable :rows="toastRows" />
    </DocPage>
</template>
