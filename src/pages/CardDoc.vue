<script setup>
import DocPage from '../components/doc/DocPage.vue'
import DocExample from '../components/doc/DocExample.vue'
import PropsTable from '../components/doc/PropsTable.vue'
import WCard from '../components/ui/WCard.vue'
import WButton from '../components/ui/WButton.vue'

const code = `<WCard title="카드 제목">
    본문 내용입니다.
    <template #footer>
        <WButton size="small">확인</WButton>
        <WButton size="small" variant="text" color="assistive">취소</WButton>
    </template>
</WCard>
<WCard title="Elevated" elevated>그림자 카드</WCard>`
const rows = [
    { name: 'title', type: 'string', desc: '제목' }
    , { name: 'elevated', type: 'boolean', default: 'false', desc: '그림자, 테두리 제거' }
    , { name: '#footer', type: 'slot', desc: '하단 액션 영역' }
]
</script>

<template>
    <DocPage title="Card" lead="관련 정보를 묶는 컨테이너.">
        <DocExample :code="code">
            <div class="w-full grid gap-4 sm:grid-cols-2">
                <WCard title="카드 제목">본문 내용입니다.<template #footer><WButton size="small">확인</WButton><WButton size="small" variant="text" color="assistive">취소</WButton></template></WCard>
                <WCard title="Elevated" elevated>그림자 카드</WCard>
            </div>
        </DocExample>
        <PropsTable :rows="rows" />
    </DocPage>
</template>
