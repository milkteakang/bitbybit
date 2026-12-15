import LayoutDefault from './LayoutDefault.vue'
import LayoutBlank from './LayoutBlank.vue'
import LayoutCompact from './LayoutCompact.vue'

// route.meta.layout 에 이름을 지정하면 해당 레이아웃 사용. 미지정 시 layoutdefault.
export const layouts = {
    layoutdefault: LayoutDefault
    , layoutblank: LayoutBlank
    , layoutcompact: LayoutCompact
}
