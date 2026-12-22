<template>
  <div class="vstack gap-3">
    <textarea class="form-control" placeholder="Please input" disabled v-model="message1"></textarea>
    <textarea class="form-control" placeholder="Please input" disabled readonly v-model="message2"></textarea>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const message1 = ref('Disabled textarea');
const message2 = ref('Disabled readonly textarea');
</script>
