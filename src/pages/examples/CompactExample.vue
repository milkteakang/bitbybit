<script setup>
import { computed, ref } from 'vue'
import WButton from '../../components/ui/WButton.vue'
import WBadge from '../../components/ui/WBadge.vue'
import WCheckbox from '../../components/ui/WCheckbox.vue'
import WPagination from '../../components/ui/WPagination.vue'
import WSelect from '../../components/ui/WSelect.vue'
import WTabs from '../../components/ui/WTabs.vue'
import WTextField from '../../components/ui/WTextField.vue'

const tab = ref('stock')

const warehouse = ref('all')
const warehouses = [
    { value: 'all', label: '전체 창고' }
    , { value: 'seoul', label: '서울 본창고' }
    , { value: 'busan', label: '부산 물류센터' }
    , { value: 'gwangju', label: '광주 물류센터' }
]
const category = ref('all')
const categories = [
    { value: 'all', label: '전체 분류' }
    , { value: 'raw', label: '원자재' }
    , { value: 'part', label: '부품' }
    , { value: 'goods', label: '완제품' }
]
const keyword = ref('')
const onlyShort = ref(false)

const STATUS = {
    ok: { label: '정상', color: 'green' }
    , low: { label: '부족', color: 'orange' }
    , out: { label: '품절', color: 'red' }
}
const status = (qty, safe) => qty === 0 ? 'out' : qty < safe ? 'low' : 'ok'

const items = [
    { code: 'RM-1001', name: '냉연강판 1.2T', category: 'raw', wh: '서울 본창고', qty: 1240, safe: 500, unit: 'EA', price: 18500 }
    , { code: 'RM-1002', name: '알루미늄 판재 2.0T', category: 'raw', wh: '서울 본창고', qty: 320, safe: 400, unit: 'EA', price: 24300 }
    , { code: 'PT-2010', name: '베어링 6204ZZ', category: 'part', wh: '부산 물류센터', qty: 2850, safe: 1000, unit: 'EA', price: 3200 }
    , { code: 'PT-2011', name: '육각볼트 M8x30', category: 'part', wh: '부산 물류센터', qty: 0, safe: 3000, unit: 'EA', price: 120 }
    , { code: 'PT-2015', name: '고무 개스킷 Ø50', category: 'part', wh: '광주 물류센터', qty: 180, safe: 300, unit: 'EA', price: 850 }
    , { code: 'GD-3001', name: '모터 유닛 A형', category: 'goods', wh: '서울 본창고', qty: 96, safe: 50, unit: 'SET', price: 145000 }
    , { code: 'GD-3002', name: '모터 유닛 B형', category: 'goods', wh: '광주 물류센터', qty: 42, safe: 50, unit: 'SET', price: 168000 }
    , { code: 'GD-3010', name: '제어 보드 v2', category: 'goods', wh: '서울 본창고', qty: 215, safe: 100, unit: 'EA', price: 52000 }
]

const rows = computed(() => items.filter(i =>
    (warehouse.value === 'all' || i.wh === warehouses.find(w => w.value === warehouse.value).label)
    && (category.value === 'all' || i.category === category.value)
    && (!keyword.value || (i.code + i.name).toLowerCase().includes(keyword.value.toLowerCase()))
    && (!onlyShort.value || status(i.qty, i.safe) !== 'ok')
))

const summary = computed(() => [
    { label: '전체 품목', value: items.length.toLocaleString(), color: 'gray' }
    , { label: '재고 부족', value: items.filter(i => status(i.qty, i.safe) === 'low').length, color: 'orange' }
    , { label: '품절', value: items.filter(i => status(i.qty, i.safe) === 'out').length, color: 'red' }
    , { label: '재고 금액', value: items.reduce((s, i) => s + i.qty * i.price, 0).toLocaleString() + '원', color: 'blue' }
])

const selected = ref([])
const allChecked = computed({
    get: () => rows.value.length > 0 && rows.value.every(r => selected.value.includes(r.code))
    , set: v => { selected.value = v ? rows.value.map(r => r.code) : [] }
})
const toggle = (code, on) => { selected.value = on ? [...selected.value, code] : selected.value.filter(c => c !== code) }
const page = ref(1)
const tabs = computed(() => [
    { key: 'stock', label: `재고현황 ${items.length}` }
    , { key: 'inout', label: '입출고내역 124' }
    , { key: 'order', label: '발주관리 12' }
])
</script>

<template>
    <div class="flex flex-col gap-4">
        <div class="flex items-center justify-between">
            <h1 class="typo-heading2 typo-bold">재고관리</h1>
            <div class="flex gap-2">
                <WButton variant="outlined" color="gray">엑셀 다운로드</WButton>
                <WButton>입고 등록</WButton>
            </div>
        </div>

        <div class="grid grid-cols-2 gap-3 md:grid-cols-4">
            <div v-for="s in summary" :key="s.label" class="rounded-ctl-md border border-line-neutral-secondary p-3">
                <div class="typo-caption1 text-fg-neutral-secondary">{{ s.label }}</div>
                <div class="mt-1 text-right typo-title1 typo-bold" :class="`text-${s.color}-700`">{{ s.value }}</div>
            </div>
        </div>

        <WTabs v-model="tab" :tabs="tabs" />

        <div class="flex flex-wrap items-end gap-3">
            <div class="w-44"><WSelect v-model="warehouse" :options="warehouses" /></div>
            <div class="w-40"><WSelect v-model="category" :options="categories" /></div>
            <div class="w-64"><WTextField v-model="keyword" placeholder="품목코드 · 품목명 검색" /></div>
            <div class="h-8 flex items-center"><WCheckbox v-model="onlyShort">부족·품절만</WCheckbox></div>
        </div>

        <div class="overflow-x-auto rounded-ctl-md border border-line-neutral-secondary">
            <table class="w-full typo-label1 whitespace-nowrap">
                <thead class="bg-surface-neutral-tertiary text-fg-neutral-secondary">
                    <tr class="[&>th]:h-9 [&>th]:px-3 [&>th]:text-left [&>th]:font-medium">
                        <th class="w-10"><WCheckbox v-model="allChecked" /></th>
                        <th>품목코드</th>
                        <th>상태</th>
                        <th>품목명</th>
                        <th>창고</th>
                        <th class="!text-right">현재고</th>
                        <th class="!text-right">안전재고</th>
                        <th class="!text-right">단가</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="r in rows" :key="r.code" class="border-t border-line-neutral-secondary hover:bg-surface-neutral-tertiary [&>td]:h-10 [&>td]:px-3">
                        <td><WCheckbox :model-value="selected.includes(r.code)" @update:model-value="toggle(r.code, $event)" /></td>
                        <td class="font-mono text-fg-neutral-secondary">{{ r.code }}</td>
                        <td><WBadge :color="STATUS[status(r.qty, r.safe)].color">{{ STATUS[status(r.qty, r.safe)].label }}</WBadge></td>
                        <td>{{ r.name }}</td>
                        <td>{{ r.wh }}</td>
                        <td class="text-right typo-medium">{{ r.qty.toLocaleString() }} <span class="text-fg-neutral-secondary">{{ r.unit }}</span></td>
                        <td class="text-right text-fg-neutral-secondary">{{ r.safe.toLocaleString() }}</td>
                        <td class="text-right">{{ r.price.toLocaleString() }}</td>
                    </tr>
                    <tr v-if="!rows.length"><td colspan="8" class="h-24 text-center text-fg-neutral-secondary">조회된 품목이 없습니다.</td></tr>
                </tbody>
            </table>
        </div>

        <div class="flex items-center justify-between">
            <span class="typo-label1 text-fg-neutral-secondary">총 {{ rows.length }}건 · 선택 {{ selected.length }}건</span>
            <WPagination v-model="page" :total="5" />
        </div>
    </div>
</template>
