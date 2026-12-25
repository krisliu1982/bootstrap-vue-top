<template>
  <div class="accordion" :class="props.accordionClass">
    <slot></slot>
    <div v-for="(item, index) in items" :key="item.keyId" class="accordion-item">
      <h2 class="accordion-header">
        <button
          type="button"
          class="accordion-button"
          :class="{ collapsed: !isActive(index) }"
          :aria-expanded="isActive(index)"
          :aria-controls="item.keyId"
          @click="toggle(index)"
        >
          {{ item.header }}
        </button>
      </h2>
      <div :id="item.keyId" class="accordion-collapse collapse" :class="{ show: isActive(index) }">
        <div class="accordion-body">
          <component :is="item.body" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { provide, reactive } from 'vue';
import { items_injection_key } from './accordion-keys.js';

const props = defineProps({
  accordionClass: {
    type: String,
    default: null
  },
  always: {
    type: Boolean,
    default: false
  },
  defaultActiveIndex: { type: Array, default: () => [] }
});

const items = reactive([]);
provide(items_injection_key, items);

const activeIndex = reactive([...props.defaultActiveIndex]);

function isActive(_index) {
  return activeIndex.includes(_index);
}

function toggle(_index) {
  if (props.always) {
    const pos = activeIndex.indexOf(_index);
    pos > -1 ? activeIndex.splice(pos, 1) : activeIndex.push(_index);
  } else {
    const wasActive = isActive(_index);
    activeIndex.length = 0;
    if (!wasActive) activeIndex.push(_index);
  }
}
</script>
