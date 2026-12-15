<script setup>
import { ref } from 'vue'
import DocPage from '../components/doc/DocPage.vue'
import DocH2 from '../components/doc/DocH2.vue'
import DocExample from '../components/doc/DocExample.vue'
import PropsTable from '../components/doc/PropsTable.vue'
import WButton from '../components/ui/WButton.vue'
import WTextButton from '../components/ui/WTextButton.vue'
import WIconButton from '../components/ui/WIconButton.vue'
import WToggleIcon from '../components/ui/WToggleIcon.vue'
import { COLORS } from '../components/doc/palette.js'
import { PlusIcon, HeartIcon as HeartOutline } from '@heroicons/vue/24/outline'
import { HeartIcon as HeartSolid } from '@heroicons/vue/20/solid'


const variants = `<WButton variant="solid">Solid</WButton>
<WButton variant="outlined">Outlined</WButton>
<WButton variant="text">Text</WButton>`
const colors = `<WButton color="blue">blue</WButton>
<WButton color="sky">sky</WButton>
<WButton color="cyan">cyan</WButton>
<WButton color="green">green</WButton>
<WButton color="lime">lime</WButton>
<WButton color="orange">orange</WButton>
<WButton color="vermilion">vermilion</WButton>
<WButton color="red">red</WButton>
<WButton color="pink">pink</WButton>
<WButton color="purple">purple</WButton>
<WButton color="violet">violet</WButton>
<WButton color="gray">gray</WButton>
<!-- variant="outlined" | "text" 도 동일 -->`
const sizes = `<WButton size="large">Large</WButton>
<WButton size="medium">Medium</WButton>
<WButton size="small">Small</WButton>`
const states = `<WButton disabled>Disabled</WButton>
<WButton loading>Loading</WButton>
<WButton block>Block</WButton>`
const rows = [
    { name: 'variant', type: "'solid' | 'outlined' | 'text'", default: 'solid', desc: '스타일 종류' }
    , { name: 'color', type: "'blue' | 'sky' | 'cyan' | 'green' | 'lime' | 'orange' | 'vermilion' | 'red' | 'pink' | 'purple' | 'violet' | 'gray'", default: 'blue', desc: '팔레트 색 이름' }
    , { name: 'size', type: "'large' | 'medium' | 'small'", default: 'small', desc: '48 / 40 / 32px 높이, 라운드 10 / 8 / 6 (통일 규칙)' }
    , { name: 'disabled', type: 'boolean', default: 'false', desc: '비활성' }
    , { name: 'loading', type: 'boolean', default: 'false', desc: '스피너 표시, 클릭 차단' }
    , { name: 'block', type: 'boolean', default: 'false', desc: '너비 100%' }
]

const liked = ref(false)
const tb = `<WTextButton color="blue">blue</WTextButton>
<WTextButton color="red">red</WTextButton>
<WTextButton color="gray">gray</WTextButton>
<!-- COLORS 12색 모두 동일 -->
<WTextButton disabled>disabled</WTextButton>`
const ib = `import { PlusIcon } from '@heroicons/vue/24/outline'

<WIconButton label="추가" variant="normal"><PlusIcon /></WIconButton>
<!-- variant: normal | background | outlined | solid, size: large | medium | small -->`
const ibc = `<WIconButton variant="solid" color="blue" label="추가"><PlusIcon /></WIconButton>
<WIconButton variant="outlined" color="red" label="추가"><PlusIcon /></WIconButton>
<!-- variant × COLORS 12색 모두 동일 -->`
const ti = `import { HeartIcon } from '@heroicons/vue/24/outline'

<WToggleIcon v-model="liked" label="좋아요"><HeartIcon /></WToggleIcon>`
const trows = [
    { name: 'color', type: "'blue' | 'red' | 'gray' ...", default: 'blue', desc: '팔레트 색 이름' }
    , { name: 'size', type: "'large' | 'medium' | 'small'", default: 'small', desc: '글자 15 / 14 / 13px' }
    , { name: 'disabled', type: 'boolean', default: 'false', desc: '비활성' }
]
const irows = [
    { name: 'label', type: 'string', desc: 'aria-label (필수)' }
    , { name: 'color', type: "'blue' | 'sky' | ... | 'gray'", default: 'gray', desc: '팔레트 색 이름' }
    , { name: 'variant', type: "'normal' | 'background' | 'outlined' | 'solid'", default: 'normal', desc: 'Figma Button/Icon 4종' }
    , { name: 'size', type: "'large' | 'medium' | 'small'", default: 'small', desc: '48 / 40 / 32px' }
    , { name: 'disabled', type: 'boolean', default: 'false', desc: '비활성' }
]
const grows = [
    { name: 'v-model', type: 'boolean', default: 'false', desc: '켜짐/꺼짐' }
    , { name: 'label', type: 'string', desc: 'aria-label (필수)' }
    , { name: 'size', type: "'large' | 'medium' | 'small'", default: 'small', desc: '48 / 40 / 32px' }
]

import { ref as demoRef } from 'vue'
const likeC = demoRef(true)
</script>

<template>
    <DocPage title="Button" lead="사용자 액션을 트리거합니다. Button 과 Text Button · Icon Button · Toggle Icon.">
        <DocH2>Variants</DocH2>
        <DocExample :code="variants"><WButton variant="solid">Solid</WButton><WButton variant="outlined">Outlined</WButton><WButton variant="text">Text</WButton></DocExample>
        <DocH2>Colors</DocH2>
        <DocExample :code="colors">
            <div v-for="v in ['solid', 'outlined', 'text']" :key="v" class="w-full flex flex-wrap items-center gap-3">
                <WButton v-for="c in COLORS" :key="c" :variant="v" :color="c">{{ c }}</WButton>
            </div>
        </DocExample>
        <DocH2>Sizes</DocH2>
        <DocExample :code="sizes"><WButton size="large">Large</WButton><WButton size="medium">Medium</WButton><WButton size="small">Small</WButton></DocExample>
        <DocH2>States</DocH2>
        <DocExample :code="states"><div class="w-full flex flex-wrap items-center gap-3"><WButton disabled>Disabled</WButton><WButton loading>Loading</WButton><WButton block>Block</WButton></div></DocExample>
        <DocH2>Props</DocH2>
        <PropsTable :rows="rows" />
        <DocH2>Text Button</DocH2>
        <DocExample :code="tb"><WTextButton v-for="c in COLORS" :key="c" :color="c">{{ c }}</WTextButton><WTextButton disabled>disabled</WTextButton></DocExample>
        <PropsTable :rows="trows" />
        <DocH2>Icon Button</DocH2>
        <DocExample :code="ib">
            <WIconButton v-for="v in ['normal', 'background', 'outlined', 'solid']" :key="v" :variant="v" label="추가">
                <PlusIcon />
            </WIconButton>
            <WIconButton disabled label="추가"><PlusIcon /></WIconButton>
        </DocExample>
        <DocH2>Icon Button Colors</DocH2>
        <DocExample :code="ibc">
            <div v-for="v in ['normal', 'background', 'outlined', 'solid']" :key="v" class="w-full flex flex-wrap items-center gap-3">
                <WIconButton v-for="c in COLORS" :key="c" :variant="v" :color="c" :label="c"><PlusIcon /></WIconButton>
            </div>
        </DocExample>
        <PropsTable :rows="irows" />
        <DocH2>Toggle Icon</DocH2>
        <DocExample :code="ti">
            <WToggleIcon v-model="liked" label="좋아요"><component :is="liked ? HeartSolid : HeartOutline" /></WToggleIcon>
            <span class="typo-caption1 text-fg-neutral-tertiary">{{ liked ? 'on' : 'off' }}</span>
        </DocExample>
        <PropsTable :rows="grows" />
        <DocH2>Toggle Icon Colors</DocH2>
        <DocExample code='<WToggleIcon v-model="liked" label="좋아요" color="red"><HeartIcon /></WToggleIcon>  <!-- COLORS 12색 -->'><WToggleIcon v-for="c in COLORS" :key="c" v-model="likeC" :color="c" :label="c"><HeartSolid /></WToggleIcon></DocExample>
    </DocPage>
</template>
