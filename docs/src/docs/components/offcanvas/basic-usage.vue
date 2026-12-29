<template>
  <button type="button" class="btn btn-primary" @click="offcanvasExampleRef.toggle()">Toggle offcanvas</button>
  <BvOffcanvas ref="offcanvasExampleRef" title="基础示例">
    <p>Some text as placeholder. In real life you can have the elements you have chosen. Like, text, images, lists, etc.</p>
  </BvOffcanvas>
</template>

<script setup>
import { ref } from 'vue';

const offcanvasExampleRef = ref(null);
</script>
