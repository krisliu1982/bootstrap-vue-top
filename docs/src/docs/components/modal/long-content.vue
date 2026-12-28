<template>
  <button type="button" class="btn btn-primary" @click="isOpenModalLong = true">Launch demo modal</button>
  <BvModal v-model="isOpenModalLong" title="滚动显示大量内容">
    <p v-for="i in 50">Woo-hoo, you’re reading this text in a modal!</p>
  </BvModal>
</template>

<script setup>
import { ref } from 'vue';

const isOpenModalLong = ref(false);
</script>
