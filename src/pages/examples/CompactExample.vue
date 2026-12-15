<script setup>
import DocPage from '../../components/doc/DocPage.vue'
import WCard from '../../components/ui/WCard.vue'
import WButton from '../../components/ui/WButton.vue'
</script>

<template>
    <DocPage title="Compact Layout" lead="layoutcompact: 헤더만 있고 사이드바 없이 본문을 가운데 좁게 배치하는 레이아웃 예제.">
        <WCard title="예제" elevated>이 페이지는 route 의 layout 이 layoutcompact 로 지정되어 있습니다.</WCard>
        <div class="mt-4"><RouterLink to="/"><WButton variant="outlined">돌아가기</WButton></RouterLink></div>
    </DocPage>
</template>
