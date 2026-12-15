<script setup>
import { ref } from 'vue'
import DocPage from '../components/doc/DocPage.vue'
import DocH2 from '../components/doc/DocH2.vue'
import DocExample from '../components/doc/DocExample.vue'
import PropsTable from '../components/doc/PropsTable.vue'
import WTextarea from '../components/ui/WTextarea.vue'
import WSelect from '../components/ui/WSelect.vue'
import WFormControl from '../components/ui/WFormControl.vue'
import WTextField from '../components/ui/WTextField.vue'
import WSegmentedControl from '../components/ui/WSegmentedControl.vue'

const memo = ref(''), sel = ref(null), seg = ref('day'), name = ref('')
const opts = [{ value: 'a', label: '서울' }, { value: 'b', label: '부산' }, { value: 'c', label: '대구', disabled: true }, { value: 'd', label: '제주' }]
const segOpts = [{ value: 'day', label: '일' }, { value: 'week', label: '주' }, { value: 'month', label: '월' }]
const ta = `<WTextarea v-model="memo" label="메모" placeholder="내용을 입력하세요" helper="최대 200자" />`
const se = `<WSelect v-model="city" :options="[{ value: 'a', label: '서울' }, { value: 'b', label: '부산' }]" placeholder="도시 선택" />`
const fc = `<WFormControl label="이름" message="실명을 입력해 주세요" required>
    <WTextField v-model="name" placeholder="홍길동" />
</WFormControl>`
const sg = `<WSegmentedControl v-model="range" :options="[{ value: 'day', label: '일' }, { value: 'week', label: '주' }]" />`
const rows = {
    ta: [{ name: 'v-model', type: 'string', desc: '값' }, { name: 'size', type: "'large' | 'medium' | 'small'", default: 'small', desc: '글자 15 / 14 / 13px' }, { name: 'rows', type: 'number', default: '3', desc: '줄 수' }, { name: 'label / placeholder / helper / error / disabled', type: '—', desc: 'TextField와 동일' }]
    , se: [{ name: 'v-model', type: 'any', desc: '선택된 value' }, { name: 'options', type: '{ value, label, disabled? }[]', desc: '(필수)' }, { name: 'size', type: "'large' | 'medium' | 'small'", default: 'small', desc: '48 / 40 / 32px' }, { name: 'placeholder / error / disabled', type: '—', desc: '' }]
    , fc: [{ name: 'label', type: 'string', desc: '라벨' }, { name: 'message', type: 'string', desc: '보조/오류 메시지' }, { name: 'error', type: 'boolean', default: 'false', desc: '오류 색상' }, { name: 'required', type: 'boolean', default: 'false', desc: '필수 * 표시' }, { name: 'default slot', type: 'slot', desc: '입력 컨트롤' }]
    , sg: [{ name: 'v-model', type: 'any', desc: '선택된 value' }, { name: 'options', type: '{ value, label }[]', desc: '(필수)' }, { name: 'size', type: "'large' | 'medium' | 'small'", default: 'small', desc: '48 / 40 / 32px (Figma 상세 수치 미확인)' }]
}
</script>

<template>
    <DocPage title="Textarea · Select · Form Control · Segmented Control" lead="Figma Selection and Input 영역의 나머지 입력류.">
        <DocH2>Textarea</DocH2>
        <DocExample :code="ta"><div class="w-full max-w-md"><WTextarea v-model="memo" label="메모" placeholder="내용을 입력하세요" helper="최대 200자" /></div></DocExample>
        <PropsTable :rows="rows.ta" />
        <DocH2>Select</DocH2>
        <DocExample :code="se"><div class="w-full max-w-xs min-h-60"><WSelect v-model="sel" :options="opts" placeholder="도시 선택" /></div></DocExample>
        <PropsTable :rows="rows.se" />
        <DocH2>Form Control</DocH2>
        <DocExample :code="fc"><div class="w-full max-w-xs"><WFormControl label="이름" message="실명을 입력해 주세요" required><WTextField v-model="name" placeholder="홍길동" /></WFormControl></div></DocExample>
        <PropsTable :rows="rows.fc" />
        <DocH2>Segmented Control</DocH2>
        <DocExample :code="sg"><WSegmentedControl v-model="seg" :options="segOpts" /></DocExample>
        <PropsTable :rows="rows.sg" />
    </DocPage>
</template>
