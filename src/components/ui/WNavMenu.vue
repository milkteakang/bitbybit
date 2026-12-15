<script setup>
// groups: [{ label, items: [{ to, label }] }]. 라우터 링크 기반 내비게이션 메뉴 (현재 경로 항목 강조)
defineProps({
    groups: { type: Array, required: true }
    , color: { type: String, default: 'blue' }   // 현재 항목 팔레트 색 이름
})
</script>

<template>
    <nav>
        <div v-for="g in groups" :key="g.label" class="mb-6">
            <p v-if="g.label" class="px-3 mb-1 typo-caption1 typo-bold text-fg-neutral-tertiary uppercase">{{ g.label }}</p>
            <RouterLink v-for="i in g.items" :key="i.to" :to="i.to" custom v-slot="{ href, navigate, isActive }">
                <a :href="href" @click="navigate" :aria-current="isActive ? 'page' : undefined"
                    class="block px-3 py-1.5 rounded-[6px] typo-label1"
                    :class="isActive ? [`bg-${color}-050 text-${color}-700`, 'typo-bold'] : 'text-fg-neutral-secondary hover:bg-surface-neutral-tertiary'">{{ i.label }}</a>
            </RouterLink>
        </div>
    </nav>
</template>
