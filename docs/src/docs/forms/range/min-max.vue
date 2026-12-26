<template>
  <label for="range2" class="form-label">Example range</label>
  <input type="range" class="form-range" min="0" max="5" id="range2" v-model.number="val" />
  <output class="d-block mt-2" for="range2">当前值：{{ val }}</output>
</template>

<script setup>
import { ref } from 'vue';

const val = ref(0);
</script>
