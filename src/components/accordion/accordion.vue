<template>
  <div class="accordion" :class="props.accordionClass">
    <slot></slot>
    <div v-for="(item, index) in items" :key="item.keyId" class="accordion-item">
      <h2 class="accordion-header">
        <button
          type="button"
          class="accordion-button"
          :class="{ 'collapsed': !isActive(index) }"
          :aria-expanded="isActive(index)"
          :aria-controls="item.keyId"
          @click="toggle(index)"
        >
          {{ item.header }}
        </button>
      </h2>
      <div
        :id="item.keyId"
        :class="bodyClass(index)"
        :style="bodyStyle(index)"
        @transitionend="onTransitionEnd($event, index)"
      >
        <div class="accordion-body">
          <component :is="item.body" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { provide, reactive, nextTick } from 'vue'
import { items_injection_key } from './accordion-keys.js'

const props = defineProps({
  accordionClass: { type: String, default: null },
  always: { type: Boolean, default: false },
  defaultActiveIndex: { type: Array, default: () => [] }
})

const items = reactive([])
provide(items_injection_key, items)

const activeIndexs = reactive([...props.defaultActiveIndex])

const phases = reactive({})   // index -> 'expanding' | 'collapsing'
const heights = reactive({})  // index -> number

const isActive = (index) =>
  activeIndexs.includes(index) || phases[index] === 'expanding'

const bodyClass = (index) => {
  if (phases[index]) return 'accordion-collapse collapsing'
  return isActive(index)
    ? 'accordion-collapse collapse show'
    : 'accordion-collapse collapse'
}

const bodyStyle = (index) => {
  if (phases[index]) return { height: heights[index] + 'px' }
  return {}
}

const toggle = (index) => {
  if (phases[index]) return // 过渡中忽略重复点击
  if (isActive(index)) {
    hide(index)
  } else {
    if (!props.always) {
      for (const other of [...activeIndexs]) {
        if (other !== index) hide(other)
      }
    }
    show(index)
  }
}

const getDom = (index) => {
  const item = items[index]
  return item ? document.getElementById(item.keyId) : null
}

const show = async (index) => {
  phases[index] = 'expanding'
  heights[index] = 0
  await nextTick()
  const dom = getDom(index)
  if (!dom) return
  dom.offsetHeight                    // 强制重排，锁定 0 高度
  const targetHeight = dom.scrollHeight  // 此时读取
  requestAnimationFrame(() => {
    heights[index] = targetHeight
  })
}

const hide = async (index) => {
  const dom = getDom(index)
  if (!dom) return
  const currentHeight = dom.scrollHeight  // 展开态，能读
  heights[index] = currentHeight
  phases[index] = 'collapsing'
  await nextTick()
  dom.offsetHeight
  requestAnimationFrame(() => {
    heights[index] = 0
  })
}

const onTransitionEnd = (e, index) => {
  if (e.target !== e.currentTarget) return   // 只处理自身过渡
  if (e.propertyName !== 'height') return
  const phase = phases[index]
  if (!phase) return
  delete phases[index]
  delete heights[index]
  if (phase === 'expanding') {
    if (!activeIndexs.includes(index)) activeIndexs.push(index)
  } else {
    const pos = activeIndexs.indexOf(index)
    if (pos > -1) activeIndexs.splice(pos, 1)
  }
}
</script>