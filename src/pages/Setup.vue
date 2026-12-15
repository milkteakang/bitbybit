<script setup>
import DocPage from '../components/doc/DocPage.vue'
import DocH2 from '../components/doc/DocH2.vue'
import DocExample from '../components/doc/DocExample.vue'

const install = `npm i vue @montage-ui/theme pretendard
npm i -D vite @vitejs/plugin-vue tailwindcss @tailwindcss/vite`
const css = `/* main.css */
@import "tailwindcss";
@import "./tokens.css";   /* scripts/gen-tokens.mjs 가 @montage-ui/theme 에서 생성 */
@custom-variant dark (&:where(.dark, .dark *));

@theme {
    --font-sans: "Pretendard Variable", Pretendard, system-ui, sans-serif;
}`
const main = `import 'pretendard/dist/web/variable/pretendardvariable.css'
import './styles/main.css'`
const use = `<script setup>
import WButton from '@/components/ui/WButton.vue'
<\/script>

<template>
    <WButton variant="solid" color="primary">확인</WButton>
</template>`
</script>

<template>
    <DocPage title="Setup" lead="프로젝트에 토큰과 폰트를 연결하는 방법.">
        <DocH2>1. 설치</DocH2>
        <DocExample title="shell" :code="install"><pre class="typo-caption1 font-mono">{{ install }}</pre></DocExample>
        <DocH2>2. 토큰 생성 + Tailwind</DocH2>
        <p class="typo-body2 text-fg-neutral-secondary">토큰은 <code class="font-mono">npm run tokens</code> 로 <code class="font-mono">src/styles/tokens.css</code> 에 생성됩니다. dev/build 전에 자동 실행.</p>
        <DocExample title="main.css" :code="css"><pre class="typo-caption1 font-mono">{{ css }}</pre></DocExample>
        <DocH2>3. 폰트</DocH2>
        <DocExample title="main.js" :code="main"><pre class="typo-caption1 font-mono">{{ main }}</pre></DocExample>
        <DocH2>4. 사용</DocH2>
        <DocExample title="Component.vue" :code="use"><pre class="typo-caption1 font-mono">{{ use }}</pre></DocExample>
    </DocPage>
</template>
