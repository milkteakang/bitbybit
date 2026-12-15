<script setup>
import DocPage from '../components/doc/DocPage.vue'
import DocExample from '../components/doc/DocExample.vue'
import PropsTable from '../components/doc/PropsTable.vue'
import WAlert from '../components/ui/WAlert.vue'

const code = `<WAlert type="info" title="안내">변경 사항이 저장되었습니다.</WAlert>
<WAlert type="success">완료되었습니다.</WAlert>
<WAlert type="warning">곧 만료됩니다.</WAlert>
<WAlert type="error" title="오류">요청에 실패했습니다.</WAlert>`
const rows = [
    { name: 'type', type: "'info' | 'success' | 'warning' | 'error'", default: 'info', desc: '의미 색상' }
    , { name: 'title', type: 'string', desc: '제목' }
]
</script>

<template>
    <DocPage title="Alert" lead="인라인 피드백 메시지.">
        <DocExample :code="code">
            <div class="w-full grid gap-3">
                <WAlert type="info" title="안내">변경 사항이 저장되었습니다.</WAlert>
                <WAlert type="success">완료되었습니다.</WAlert>
                <WAlert type="warning">곧 만료됩니다.</WAlert>
                <WAlert type="error" title="오류">요청에 실패했습니다.</WAlert>
            </div>
        </DocExample>
        <PropsTable :rows="rows" />
    </DocPage>
</template>
