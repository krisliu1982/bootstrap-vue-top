<template>
  <textarea ref="textareaRef" class="form-control" style="resize: none" placeholder="Please input" rows="1" v-model="message" @input="resize"></textarea>
</template>

<script setup>
import { ref, onMounted, nextTick, watch } from 'vue';

const message = ref('');
const textareaRef = ref(null);
const maxRows = 10; //最大行数

function getMaxHeight(el) {
  const cs = getComputedStyle(el);
  const lineHeight = parseFloat(cs.lineHeight);
  const paddingY = parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom);
  const borderY = parseFloat(cs.borderTopWidth) + parseFloat(cs.borderBottomWidth);
  return lineHeight * maxRows + paddingY + borderY;
}

function resize() {
  const el = textareaRef.value;

  const maxHeight = getMaxHeight(el);
  el.style.height = 'auto';
  el.style.height = Math.min(el.scrollHeight, maxHeight) + 'px';
  el.style.overflowY = el.scrollHeight > maxHeight ? 'auto' : 'hidden';
}

onMounted(() => {
  nextTick(resize);
});

// v-model 外部赋值场景添加下面监听
watch(message, () => nextTick(resize));
</script>
