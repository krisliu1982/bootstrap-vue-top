<template>
  <div class="mb-3">
    <label for="exampleColorInput1" class="form-label">Color picker</label>
    <input type="color" class="form-control form-control-color" id="exampleColorInput1" v-model="colorVal" title="Choose your color" />
  </div>

  <output>Value : {{ colorVal }}</output>
</template>

<script setup>
import { ref } from 'vue';

const colorVal = ref('#563d7c');
</script>
