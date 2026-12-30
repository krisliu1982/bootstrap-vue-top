<template>
  <button type="button" class="btn btn-primary d-lg-none" @click="offcanvasEventRef.toggle()">切换抽屉</button>
  <div class="alert alert-info d-none d-lg-block">调整浏览器大小以显示响应式抽屉切换按钮。</div>

  <BvOffcanvas ref="offcanvasEventRef" class="offcanvas-lg offcanvas-end" title="响应式">
        <p>这是 <code>.offcanvas-lg</code> 中的内容。</p>
  </BvOffcanvas>
</template>

<script setup>
import { ref } from 'vue';

const offcanvasEventRef = ref(null);
</script>
