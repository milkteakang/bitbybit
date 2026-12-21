<script setup>
import DocPage from '../components/doc/DocPage.vue'
import DocH2 from '../components/doc/DocH2.vue'
import DocExample from '../components/doc/DocExample.vue'
import PropsTable from '../components/doc/PropsTable.vue'
import { COLORS } from '../components/doc/palette.js'
import WAvatar from '../components/ui/WAvatar.vue'
import WSpinner from '../components/ui/WSpinner.vue'
import WSkeleton from '../components/ui/WSkeleton.vue'

const av = `<WAvatar name="원티드" />
<WAvatar name="김" :size="56" />`
const sp = `<WSpinner />
<WSpinner :size="40" />
<WSpinner color="red" />
<!-- COLORS 12색 모두 동일 -->`
const sk = `<WSkeleton shape="circle" :width="48" />
<WSkeleton :lines="3" />                              <!-- text, 마지막 줄 60% -->
<WSkeleton shape="rectangle" :width="120" :height="80" />`
const skRows = [
    { name: 'shape', type: "'text' | 'rectangle' | 'circle'", default: 'text', desc: '형태' }
    , { name: 'width / height', type: 'number | string', desc: 'number 는 px, string 은 CSS 값. circle 은 width 가 지름' }
    , { name: 'lines', type: 'number', default: '1', desc: 'text 줄 수' }
    , { name: 'animated', type: 'boolean', default: 'true', desc: 'pulse 애니메이션' }
]
const rows = [
    { name: 'name', type: 'string', desc: 'Avatar 첫 글자 표시' }
    , { name: 'size', type: 'number', default: '40 / 24', desc: 'px 크기' }
    , { name: 'color', type: "'blue' | 'sky' | ... | 'gray'", default: 'blue', desc: 'Spinner 팔레트 색' }
]

import { ref as demoRef } from 'vue'

</script>

<template>
    <DocPage title="Avatar · Spinner · Skeleton">
        <DocH2>Avatar</DocH2>
        <DocExample :code="av"><WAvatar name="원티드" /><WAvatar name="김" :size="56" /></DocExample>
        <DocH2>Spinner</DocH2>
        <DocExample :code="sp"><WSpinner v-for="c in COLORS" :key="c" :color="c" /><WSpinner :size="40" /></DocExample>
        <PropsTable :rows="rows" />
        <DocH2>Skeleton</DocH2>
        <DocExample :code="sk">
            <div class="flex w-full items-start gap-4">
                <WSkeleton shape="circle" :width="48" />
                <div class="flex-1"><WSkeleton :lines="3" /></div>
                <WSkeleton shape="rectangle" :width="120" :height="80" />
            </div>
        </DocExample>
        <PropsTable :rows="skRows" />
        <DocH2>Colors</DocH2>
        <DocExample code='<WAvatar name="원티드" color="green" />  <!-- COLORS 12색 -->'><WAvatar v-for="c in COLORS" :key="c" :name="c" :color="c" /></DocExample>
    </DocPage>
</template>
