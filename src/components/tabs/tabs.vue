<template>
  <div>
    <slot></slot>
    <nav class="nav" :class="props.tabsClass" :style="props.tabsStyle" role="tablist">
      <button
        v-for="(pane, index) in panes" :key="pane.keyId"
        type="button"
        class="nav-link"
        :class="{ active: index === activeIndex }"
        :id="`${pane.keyId}-tab`"
        role="tab"
        :aria-controls="pane.keyId"
        :aria-selected="index === activeIndex ? 'true' : 'false'"
        :disabled="pane.disabled"
        @click="handleTabClick(pane, index)"
      >
        {{ pane.label }}
      </button>
    </nav>
    <div class="tab-content">
      <template v-for="(pane, index) in panes" :key="pane.keyId">
        <div
          v-show="index === activeIndex"
          class="tab-pane active"
          :id="pane.keyId"
          role="tabpanel"
          :aria-labelledby="`${pane.keyId}-tab`"
          tabindex="0"
        >
          <component v-if="!pane.lazy" :is="pane.body" />
        </div>
      </template>
    </div>
  </div>
</template>

<script setup>
import { provide, reactive, onMounted, ref } from 'vue';
import { panes_injection_key } from './tabs-keys.js';

const props = defineProps({
  tabsClass: {
    type: String,
    default: null
  },
  tabsStyle: {
    type: String,
    default: null
  },
  defaultActiveIndex: {
    type: Number,
    default: 0
  },
  position: {
    type: String,
    default: 'top',
    validator(value) {
      return ['start', 'end', 'top', 'bottom'].includes(value);
    }
  }
});

const panes = reactive([]);
provide(panes_injection_key, panes);

const activeIndex = ref(props.defaultActiveIndex);

onMounted(() => {
  const activePane = panes[activeIndex];
  if (activePane) activePane.lazy = false;
});

function handleTabClick(pane, index) {
  if (pane.disabled) return;
  pane.lazy = false;
  activeIndex.value = index;
}
</script>
