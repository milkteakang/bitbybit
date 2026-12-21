<script setup>
import DocPage from '../components/doc/DocPage.vue'
import DocH2 from '../components/doc/DocH2.vue'
import DocExample from '../components/doc/DocExample.vue'
import meta from '../tokens-meta.json'

// display1, display2 ... → 'display' 접두어로 묶는다 (meta 순서 유지)
const groups = Object.entries(meta.typography).reduce((acc, [k, t]) => {
    const name = k.match(/^[a-z]+/)[0]
    let g = acc.find(x => x.name === name)
    if (!g) acc.push(g = { name, items: [] })
    g.items.push([k, t])
    return acc
}, [])

const weight = `<p class="typo-body1">기본 (400)</p>
<p class="typo-body1 typo-medium">Medium (500)</p>
<p class="typo-body1 typo-bold">Bold (600)</p>`
const inline = `<p class="typo-body1">
    <strong class="font-semibold">굵게</strong>,
    <em class="italic">기울임</em>,
    <del class="line-through">취소선</del>,
    <u class="underline underline-offset-2">밑줄</u>,
    <mark class="bg-yellow-200 px-0.5 rounded-sm">강조</mark>,
    <small class="typo-caption1">작은 글씨</small>,
    H<sub>2</sub>O, x<sup>2</sup>,
    <code class="font-mono typo-caption1 bg-gray-100 dark:bg-gray-800 px-1 rounded-sm">code</code>,
    <kbd class="font-mono typo-caption1 border border-gray-300 rounded-sm px-1">Ctrl</kbd>,
    <a class="text-blue-600 underline underline-offset-2 hover:text-blue-700" href="#">링크</a>
</p>`
const lists = `<ul class="list-disc pl-5 space-y-1 typo-body1">
    <li>항목 1</li>
    <li>항목 2
        <ul class="list-[circle] pl-5 mt-1 space-y-1">
            <li>하위 항목</li>
        </ul>
    </li>
</ul>

<ol class="list-decimal pl-5 space-y-1 typo-body1">
    <li>첫째</li>
    <li>둘째</li>
</ol>

<dl class="typo-body1">
    <dt class="font-semibold">용어</dt>
    <dd class="pl-4 text-fg-neutral-secondary">설명</dd>
</dl>`
const quote = `<blockquote class="border-l-4 border-gray-300 pl-4 typo-body1 text-fg-neutral-secondary italic">
    인용문
</blockquote>
<hr class="border-line-neutral-secondary" />
<pre class="font-mono typo-caption1 bg-gray-100 dark:bg-gray-800 rounded-ctl-md p-3 overflow-auto">코드 블록</pre>`
</script>

<template>
    <DocPage title="Typography" lead="클래스 typo-{variant} + 굵기 typo-medium / typo-bold. 폰트: Pretendard.">
        <template v-for="g in groups" :key="g.name">
            <DocH2>{{ g.name }}</DocH2>
            <div class="rounded-wds-14 border border-line-neutral-secondary divide-y divide-line-neutral-secondary">
                <div v-for="[k, t] in g.items" :key="k" class="p-4 flex flex-wrap items-baseline gap-x-6 gap-y-1">
                    <code class="w-40 shrink-0 typo-caption1 font-mono text-fg-brand-primary">typo-{{ k }}</code>
                    <span :class="`typo-${k} typo-bold`">가나다 Aa 123</span>
                    <span class="ml-auto typo-caption2 font-mono text-fg-neutral-tertiary">{{ t.fontSize }} / {{ t.lineHeight }} / {{ t.letterSpacing }}</span>
                </div>
            </div>
        </template>

        <DocH2>Font weight</DocH2>
        <DocExample :code="weight">
            <div class="space-y-1">
                <p class="typo-body1">기본 (400)</p>
                <p class="typo-body1 typo-medium">Medium (500)</p>
                <p class="typo-body1 typo-bold">Bold (600)</p>
            </div>
        </DocExample>

        <DocH2>Inline text</DocH2>
        <p class="typo-body2 text-fg-neutral-secondary mb-2">Tailwind preflight 가 기본 스타일을 지우므로 태그마다 클래스를 지정한다.</p>
        <DocExample :code="inline">
            <p class="typo-body1">
                <strong class="font-semibold">굵게</strong>,
                <em class="italic">기울임</em>,
                <del class="line-through">취소선</del>,
                <u class="underline underline-offset-2">밑줄</u>,
                <mark class="bg-yellow-200 px-0.5 rounded-sm">강조</mark>,
                <small class="typo-caption1">작은 글씨</small>,
                H<sub>2</sub>O, x<sup>2</sup>,
                <code class="font-mono typo-caption1 bg-gray-100 dark:bg-gray-800 px-1 rounded-sm">code</code>,
                <kbd class="font-mono typo-caption1 border border-gray-300 rounded-sm px-1">Ctrl</kbd>,
                <a class="text-blue-600 underline underline-offset-2 hover:text-blue-700" href="#">링크</a>
            </p>
        </DocExample>

        <DocH2>Lists</DocH2>
        <DocExample :code="lists">
            <div class="w-full grid sm:grid-cols-3 gap-6">
                <ul class="list-disc pl-5 space-y-1 typo-body1">
                    <li>항목 1</li>
                    <li>
                        항목 2
                        <ul class="list-[circle] pl-5 mt-1 space-y-1"><li>하위 항목</li></ul>
                    </li>
                </ul>
                <ol class="list-decimal pl-5 space-y-1 typo-body1">
                    <li>첫째</li>
                    <li>둘째</li>
                </ol>
                <dl class="typo-body1">
                    <dt class="font-semibold">용어</dt>
                    <dd class="pl-4 text-fg-neutral-secondary">설명</dd>
                </dl>
            </div>
        </DocExample>

        <DocH2>Blockquote · hr · pre</DocH2>
        <DocExample :code="quote">
            <div class="w-full space-y-3">
                <blockquote class="border-l-4 border-gray-300 pl-4 typo-body1 text-fg-neutral-secondary italic">인용문</blockquote>
                <hr class="border-line-neutral-secondary" />
                <pre class="font-mono typo-caption1 bg-gray-100 dark:bg-gray-800 rounded-ctl-md p-3 overflow-auto">코드 블록</pre>
            </div>
        </DocExample>
    </DocPage>
</template>
