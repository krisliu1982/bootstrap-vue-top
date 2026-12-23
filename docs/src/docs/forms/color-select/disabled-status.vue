<template>
  <input class="form-control form-control-color" type="color" title="Choose your color" disabled v-model="colorVal" />
</template>

<script setup>
import { ref } from 'vue';

const colorVal = ref('#563d7c');
</script>
