<template>
  <textarea class="form-control" placeholder="Please input" readonly v-model="inputVal" />
</template>

<script setup>
import { ref } from 'vue';

const inputVal = ref('Readonly input here...');
</script>
