<template>
  <input class="form-control" type="text" placeholder="Please input" readonly v-model="inputVal" />
</template>

<script setup>
import { ref } from 'vue';

const inputVal = ref('Readonly input here...');
</script>
