<template>
  <div class="hstack gap-3 flex-wrap">
    <button type="button" class="btn btn-primary" @click="isOpenModalXXl = true">Extra extra large modal</button>
    <button type="button" class="btn btn-primary" @click="isOpenModalXl = true">Extra large modal</button>
    <button type="button" class="btn btn-primary" @click="isOpenModalLg = true">Large modal</button>
    <button type="button" class="btn btn-primary" @click="isOpenModalSm = true">Small modal</button>
  </div>
  <bv-modal v-model="isOpenModalXXl" title="Extra extra large modal" dialog-class="modal-xxl">...</bv-modal>
  <bv-modal v-model="isOpenModalXl" title="Extra large modal" dialog-class="modal-xl">...</bv-modal>
  <bv-modal v-model="isOpenModalLg" title="Large modal" dialog-class="modal-lg">...</bv-modal>
  <bv-modal v-model="isOpenModalSm" title="Small modal" dialog-class="modal-sm">...</bv-modal>
</template>

<script setup>
import { ref } from 'vue';

const isOpenModalXXl = ref(false);
const isOpenModalXl = ref(false);
const isOpenModalLg = ref(false);
const isOpenModalSm = ref(false);
</script>
