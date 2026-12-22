<template>
  <div>
    <textarea class="form-control" maxlength="200" placeholder="Please input" v-model="message"></textarea>
    <div class="form-text text-end text-body-secondary">{{ message.length }}/200</div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
const message = ref('');
</script>
