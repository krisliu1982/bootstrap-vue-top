<template>
  <textarea class="form-control" placeholder="Please input" rows="3" v-model="message"></textarea>
</template>

<script setup>
import { ref } from 'vue';

const message = ref('');
</script>
