<template>
  <button type="button" class="btn btn-primary" @click="alertMessage({ type: 'info', message: 'Message info', duration: 1000 })">1000 毫秒显示</button>
</template>

<script setup>
import { alertMessage } from 'bootstrap-vue-top';
</script>
