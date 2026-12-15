<script setup>
import DocPage from '../components/doc/DocPage.vue'
import WCard from '../components/ui/WCard.vue'
</script>

<template>
    <DocPage title="WDS Vue Guide" lead="Vue 3 + Vite + Tailwind CSS v4 로 만든 컴포넌트 사용 가이드.">
        <div class="grid gap-4 sm:grid-cols-2">
            <WCard title="디자인 토큰" elevated>@montage-ui/theme 의 semantic · atomic · typography · radius · shadow 값을 빌드 시 CSS 변수와 Tailwind 유틸리티로 변환합니다. 라이트/다크 자동 대응.</WCard>
            <WCard title="폰트" elevated>Pretendard Variable 사용.</WCard>
            <WCard title="컴포넌트" elevated>Button, Badge, TextField, Checkbox, Radio, Switch, Alert, Card, Modal, Tabs 등 Tailwind 유틸리티 기반 SFC.</WCard>
            <WCard title="사용법" elevated>각 페이지에서 Preview / Code 탭으로 라이브 예제와 복사 가능한 코드, Props 표를 제공합니다.</WCard>
        </div>

        <section class="mt-10 border-t border-line-neutral-secondary pt-6">
            <h2 class="typo-headline2 typo-bold text-fg-neutral-primary">출처</h2>
            <ul class="mt-3 list-disc space-y-1 pl-5 typo-body2 text-fg-neutral-secondary">
                <li>디자인: <a class="text-fg-brand-primary underline" href="https://www.figma.com/design/4RVMEghAAHozMq9wXoFPE3" target="_blank" rel="noopener">Wanted Design System (Community) - Figma</a></li>
                <li>디자인 토큰: <a class="text-fg-brand-primary underline" href="https://github.com/wanteddev/montage-web/tree/main/packages/theme" target="_blank" rel="noopener">@montage-ui/theme</a> (MIT)</li>
                <li>폰트: <a class="text-fg-brand-primary underline" href="https://github.com/orioncactus/pretendard" target="_blank" rel="noopener">Pretendard</a> (SIL OFL 1.1)</li>
                <li>아이콘: <a class="text-fg-brand-primary underline" href="https://github.com/tailwindlabs/heroicons" target="_blank" rel="noopener">Heroicons</a> (MIT)</li>
            </ul>
            <p class="mt-3 typo-caption1 text-fg-neutral-tertiary">이 사이트는 위 출처의 디자인(Wanted Design System)을 참고해 Vue 3 + Tailwind CSS 로 재구성한 비공식 구현 가이드입니다. Wanted Design System 및 Montage 의 저작권은 Wanted Lab 에 있습니다.</p>
        </section>
    </DocPage>
</template>
