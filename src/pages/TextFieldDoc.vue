<script setup>
import { ref } from 'vue'
import DocPage from '../components/doc/DocPage.vue'
import DocExample from '../components/doc/DocExample.vue'
import PropsTable from '../components/doc/PropsTable.vue'
import WTextField from '../components/ui/WTextField.vue'

const v = ref('')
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
    , { name: 'error', type: 'boolean', default: 'false', desc: '오류 스타일' }
    , { name: 'disabled', type: 'boolean', default: 'false', desc: '비활성' }
]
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
    </DocPage>
</template>
