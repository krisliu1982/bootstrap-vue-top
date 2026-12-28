<template>
  <button type="button" class="btn btn-primary" @click="isOpenModalScrollable = true">Launch demo modal</button>
  <BvModal v-model="isOpenModalScrollable" title="滚动显示大量内容" dialog-class="modal-dialog-scrollable">
        <p v-for="i in 50">Woo-hoo, you’re reading this text in a modal!</p>
  </BvModal>
</template>

<script setup>
import { ref } from 'vue';

const isOpenModalScrollable = ref(false);
</script>
