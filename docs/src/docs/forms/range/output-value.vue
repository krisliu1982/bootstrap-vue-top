<template>
  <label for="outputRange" class="form-label d-flex justify-content-between">
    <span>Volume</span>
    <output for="outputRange">{{ val }}</output>
  </label>
  <input type="range" class="form-range" id="outputRange" min="0" max="100" v-model.number="val" />
</template>

<script setup>
import { ref } from 'vue';

const val = ref(50);
</script>
