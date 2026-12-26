<template>
  <label for="range3" class="form-label">Example range</label>
  <input type="range" class="form-range" min="0" max="5" step="0.5" id="range3" v-model.number="val" />
  <output class="d-block mt-2" for="range3">当前值：{{ val }}</output>
</template>

<script setup>
import { ref } from 'vue';

const val = ref(0);
</script>
