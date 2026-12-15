<script setup>
import DocPage from '../components/doc/DocPage.vue'
import DocH2 from '../components/doc/DocH2.vue'
import DocExample from '../components/doc/DocExample.vue'
import PropsTable from '../components/doc/PropsTable.vue'
import WAvatar from '../components/ui/WAvatar.vue'
import WSpinner from '../components/ui/WSpinner.vue'

const av = `<WAvatar name="원티드" />
<WAvatar name="김" :size="56" />`
const sp = `<WSpinner />
<WSpinner :size="40" />`
const rows = [
    { name: 'name', type: 'string', desc: 'Avatar 첫 글자 표시' }
    , { name: 'size', type: 'number', default: '40 / 24', desc: 'px 크기' }
]
</script>

<template>
    <DocPage title="Avatar · Spinner">
        <DocH2>Avatar</DocH2>
        <DocExample :code="av"><WAvatar name="원티드" /><WAvatar name="김" :size="56" /></DocExample>
        <DocH2>Spinner</DocH2>
        <DocExample :code="sp"><WSpinner /><WSpinner :size="40" /></DocExample>
        <PropsTable :rows="rows" />
    </DocPage>
</template>
