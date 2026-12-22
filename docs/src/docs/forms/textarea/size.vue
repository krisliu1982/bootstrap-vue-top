<template>
  <div class="vstack gap-3">
    <textarea class="form-control form-control-lg" placeholder=".form-control-lg" v-model="message"></textarea>
    <textarea class="form-control" placeholder="Default input" v-model="message"></textarea>
    <textarea class="form-control form-control-sm" placeholder=".form-control-sm" v-model="message"></textarea>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const message = ref('');
</script>
