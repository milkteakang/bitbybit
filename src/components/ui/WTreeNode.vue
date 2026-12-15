<script setup>
import { computed, inject } from 'vue'
import { ChevronRightIcon } from '@heroicons/vue/20/solid'

const props = defineProps({ node: { type: Object, required: true }, depth: { type: Number, default: 0 } })
const tree = inject('wds-tree')

const hasChildren = computed(() => !!props.node.children?.length)
const open = computed(() => hasChildren.value && tree.expanded.value.includes(props.node.key))
const selected = computed(() => tree.selected.value === props.node.key)
const size = computed(() => tree.size.value)
const SIZE = { large: 'h-12 typo-body2 rounded-ctl-lg', medium: 'h-10 typo-label1 rounded-ctl-md', small: 'h-8 typo-label2 rounded-ctl-sm' }
const PAD = { large: 16, medium: 12, small: 8 }

function activate() {
    if (props.node.disabled) return
    if (hasChildren.value) tree.toggle(props.node.key)
    if (!hasChildren.value || tree.selectParents.value) tree.select(props.node.key)
}
</script>

<template>
    <li role="none">
        <div role="treeitem" data-tree-row :data-key="node.key" :tabindex="tree.focusKey.value === node.key ? 0 : -1"
            :aria-expanded="hasChildren ? open : undefined" :aria-selected="selected" :aria-disabled="node.disabled || undefined" :aria-level="depth + 1"
            class="flex items-center gap-1.5 pr-2 cursor-pointer select-none transition-colors"
            :class="[SIZE[size], selected ? `bg-${tree.color.value}-050 text-${tree.color.value}-700 typo-bold` : 'hover:bg-surface-neutral-tertiary', node.disabled && 'text-fg-disable-primary cursor-not-allowed hover:bg-transparent']"
            :style="{ paddingLeft: depth * 16 + PAD[size] + 'px' }"
            @click="tree.setFocus(node.key); activate()">
            <span class="size-5 shrink-0 grid place-items-center">
                <ChevronRightIcon v-if="hasChildren" class="size-4 transition-transform text-fg-neutral-tertiary" :class="open && 'rotate-90'" />
            </span>
            <component :is="node.icon" v-if="node.icon" class="size-5 shrink-0" />
            <span class="truncate">{{ node.label }}</span>
        </div>
        <ul v-if="open" role="group">
            <WTreeNode v-for="c in node.children" :key="c.key" :node="c" :depth="depth + 1" />
        </ul>
    </li>
</template>
