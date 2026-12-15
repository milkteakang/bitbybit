<script setup>
import DocPage from '../components/doc/DocPage.vue'
import { COLORS } from '../components/doc/palette.js'
import DocH2 from '../components/doc/DocH2.vue'
import DocExample from '../components/doc/DocExample.vue'
import PropsTable from '../components/doc/PropsTable.vue'
import WCard from '../components/ui/WCard.vue'
import WButton from '../components/ui/WButton.vue'

const code = `<WCard title="카드 제목">
    본문 내용입니다.
    <template #footer>
        <WButton size="small">확인</WButton>
        <WButton size="small" variant="text" color="gray">취소</WButton>
    </template>
</WCard>
<WCard title="Elevated" elevated>그림자 카드</WCard>`
const combos = `<WCard title="기본" />                    <!-- 구분선 X, 배경 X -->
<WCard title="구분선" divided />
<WCard title="배경색" filled />
<WCard title="구분선 + 배경색" divided filled />`
const colors = `<WCard title="blue" color="blue" divided filled />
<WCard title="green" color="green" divided filled />
<!-- COLORS 12색 모두 동일 -->`
const rows = [
    { name: 'title', type: 'string', desc: '제목' }
    , { name: 'elevated', type: 'boolean', default: 'false', desc: '그림자, 테두리 제거' }
    , { name: 'color', type: "'blue' | 'sky' | ... | 'gray'", desc: '팔레트 색 이름. 테두리·구분선·배경색·제목에 적용 (미지정 시 중립 회색)' }
    , { name: 'divided', type: 'boolean', default: 'false', desc: '헤더·푸터 구분선' }
    , { name: 'filled', type: 'boolean', default: 'false', desc: '헤더·푸터 배경색' }
    , { name: '#footer', type: 'slot', desc: '하단 액션 영역' }
]
</script>

<template>
    <DocPage title="Card" lead="관련 정보를 묶는 컨테이너.">
        <DocExample :code="code">
            <div class="w-full grid gap-4 sm:grid-cols-2">
                <WCard title="카드 제목">본문 내용입니다.<template #footer><WButton size="small">확인</WButton><WButton size="small" variant="text" color="gray">취소</WButton></template></WCard>
                <WCard title="Elevated" elevated>그림자 카드</WCard>
            </div>
        </DocExample>
        <DocH2>Header · Footer 조합</DocH2>
        <DocExample :code="combos">
            <div class="w-full grid gap-4 sm:grid-cols-2">
                <WCard v-for="[t, d, f] in [['기본', false, false], ['구분선', true, false], ['배경색', false, true], ['구분선 + 배경색', true, true]]" :key="t" :title="t" :divided="d" :filled="f">본문 내용입니다.<template #footer><WButton size="small">확인</WButton><WButton size="small" variant="text" color="gray">취소</WButton></template></WCard>
            </div>
        </DocExample>
        <PropsTable :rows="rows" />
        <DocH2>Colors</DocH2>
        <DocExample :code="colors">
            <div class="w-full grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <WCard v-for="c in COLORS" :key="c" :title="c" :color="c" divided filled>본문 내용입니다.<template #footer><WButton size="small" :color="c">확인</WButton><WButton size="small" variant="text" :color="c">취소</WButton></template></WCard>
            </div>
        </DocExample>
    </DocPage>
</template>
