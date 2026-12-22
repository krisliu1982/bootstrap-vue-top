<template>
  <input type="text" class="form-control" placeholder="Please input" v-model="username" />
</template>

<script setup>
import { ref } from 'vue';

const username = ref('');
</script>
