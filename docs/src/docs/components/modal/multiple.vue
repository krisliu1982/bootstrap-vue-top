<template>
  <button type="button" class="btn btn-primary" @click="firstModalRef.show()">打开第一个模态框</button>
  <bv-modal ref="firstModalRef" title="第一个模态框">
    <p>可以从一个已打开的模态框中再打开另一个模态框。</p>
    <button type="button" class="btn btn-primary" @click="secondModalRef.show()">打开第二个模态框</button>
  </bv-modal>
  <bv-modal ref="secondModalRef" title="第二个模态框">
    <p>关闭此模态框后，第一个模态框仍保持打开。</p>
  </bv-modal>
</template>

<script setup>
import { ref } from 'vue';

const firstModalRef = ref(null);
const secondModalRef = ref(null);
</script>
