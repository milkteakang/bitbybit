<script setup>
import { ref } from 'vue'
import DocPage from '../components/doc/DocPage.vue'
import DocExample from '../components/doc/DocExample.vue'
import PropsTable from '../components/doc/PropsTable.vue'
import WModal from '../components/ui/WModal.vue'
import WButton from '../components/ui/WButton.vue'

const open = ref(false)
const code = `<script setup>
import { ref } from 'vue'
const open = ref(false)
<\/script>

<WButton @click="open = true">열기</WButton>
<WModal v-model="open" title="삭제할까요?">
    삭제 후에는 되돌릴 수 없습니다.
    <template #footer>
        <WButton variant="text" color="assistive" @click="open = false">취소</WButton>
        <WButton color="negative" @click="open = false">삭제</WButton>
    </template>
</WModal>`
const rows = [
    { name: 'v-model', type: 'boolean', default: 'false', desc: '열림 상태. 배경 클릭/Esc 로 닫힘' }
    , { name: 'title', type: 'string', desc: '제목' }
    , { name: '#footer', type: 'slot', desc: '하단 액션' }
]
</script>

<template>
    <DocPage title="Modal" lead="body 로 Teleport 되는 다이얼로그.">
        <DocExample :code="code">
            <WButton @click="open = true">열기</WButton>
            <WModal v-model="open" title="삭제할까요?">
                삭제 후에는 되돌릴 수 없습니다.
                <template #footer><WButton variant="text" color="assistive" @click="open = false">취소</WButton><WButton color="negative" @click="open = false">삭제</WButton></template>
            </WModal>
        </DocExample>
        <PropsTable :rows="rows" />
    </DocPage>
</template>
