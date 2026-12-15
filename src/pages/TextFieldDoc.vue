<script setup>
import { ref } from 'vue'
import DocPage from '../components/doc/DocPage.vue'
import DocExample from '../components/doc/DocExample.vue'
import PropsTable from '../components/doc/PropsTable.vue'
import WTextField from '../components/ui/WTextField.vue'
import WFormControl from '../components/ui/WFormControl.vue'
import WTextarea from '../components/ui/WTextarea.vue'

const v = ref('')
const memo = ref(''), fcName = ref('')
const fc = `<WFormControl label="이름" message="실명을 입력해 주세요" required>
    <WTextField v-model="name" placeholder="홍길동" />
</WFormControl>`
const fcRows = [{ name: 'label', type: 'string', desc: '라벨' }, { name: 'message', type: 'string', desc: '보조/오류 메시지' }, { name: 'error', type: 'boolean', default: 'false', desc: '오류 색상' }, { name: 'required', type: 'boolean', default: 'false', desc: '필수 * 표시' }, { name: 'default slot', type: 'slot', desc: '입력 컨트롤' }]
const ta = `<WTextarea v-model="memo" label="메모" placeholder="내용을 입력하세요" helper="최대 200자" />`
const taRows = [{ name: 'v-model', type: 'string', desc: '값' }, { name: 'size', type: "'large' | 'medium' | 'small'", default: 'small', desc: '글자 15 / 14 / 13px' }, { name: 'rows', type: 'number', default: '3', desc: '줄 수' }, { name: 'label / placeholder / helper / error / disabled', type: '—', desc: 'TextField와 동일' }]
const code = `<script setup>
import { ref } from 'vue'
const name = ref('')
<\/script>

<WTextField v-model="name" label="이름" placeholder="이름을 입력하세요" helper="실명을 입력해 주세요" />
<WTextField label="이메일" error helper="올바른 형식이 아닙니다" />
<WTextField label="비활성" disabled placeholder="disabled" />
<WTextField size="medium" label="Medium" />
<WTextField size="small" label="Small" />`
const rows = [
    { name: 'v-model', type: 'string', desc: '입력 값' }
    , { name: 'size', type: "'large' | 'medium' | 'small'", default: 'small', desc: '높이 48 / 40 (Figma) / 32px(small은 Figma에 없는 확장)' }
    , { name: 'label', type: 'string', desc: '라벨' }
    , { name: 'placeholder', type: 'string', desc: '플레이스홀더' }
    , { name: 'helper', type: 'string', desc: '보조/오류 문구' }
    , { name: 'color', type: "'blue' | 'sky' | ... | 'gray'", desc: '팔레트 색 이름. 지정하면 포커스 없이도 테두리에 항상 표시 (미지정 시 회색 테두리, 포커스 시 blue)' }
    , { name: 'error', type: 'boolean', default: 'false', desc: '오류 스타일' }
    , { name: 'disabled', type: 'boolean', default: 'false', desc: '비활성' }
]

import { ref as demoRef } from 'vue'
import { COLORS } from '../components/doc/palette.js'
import DocH2 from '../components/doc/DocH2.vue'

</script>

<template>
    <DocPage title="TextField" lead="한 줄 텍스트 입력.">
        <DocExample :code="code">
            <div class="w-full grid gap-4 sm:grid-cols-3">
                <WTextField v-model="v" label="이름" placeholder="이름을 입력하세요" helper="실명을 입력해 주세요" />
                <WTextField label="이메일" error helper="올바른 형식이 아닙니다" />
                <WTextField label="비활성" disabled placeholder="disabled" />
                <WTextField size="large" label="Large 48" placeholder="large" />
                <WTextField size="medium" label="Medium 40" placeholder="medium" />
                <WTextField size="small" label="Small 32" placeholder="small" />
            </div>
        </DocExample>
        <PropsTable :rows="rows" />
        <DocH2>Textarea</DocH2>
        <DocExample :code="ta"><div class="w-full max-w-md"><WTextarea v-model="memo" label="메모" placeholder="내용을 입력하세요" helper="최대 200자" /></div></DocExample>
        <PropsTable :rows="taRows" />
        <DocH2>Form Control</DocH2>
        <DocExample :code="fc"><div class="w-full max-w-xs"><WFormControl label="이름" message="실명을 입력해 주세요" required><WTextField v-model="fcName" placeholder="홍길동" /></WFormControl></div></DocExample>
        <PropsTable :rows="fcRows" />
        <DocH2>Colors</DocH2>
        <DocExample code='<WTextField color="green" placeholder="green" />
<WTextarea color="green" placeholder="green" />  <!-- 지정하면 포커스 없이도 테두리 색 표시, COLORS 12색 -->'><div class="w-full grid grid-cols-2 sm:grid-cols-3 gap-3"><WTextField v-for="c in COLORS" :key="c" :color="c" :placeholder="c" /></div><div class="w-full grid grid-cols-2 sm:grid-cols-3 gap-3"><WTextarea v-for="c in COLORS" :key="c" :color="c" :placeholder="c" :rows="2" /></div></DocExample>
    </DocPage>
</template>
