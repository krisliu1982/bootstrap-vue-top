<template>
  <input type="range" class="form-range" aria-label="Volume" v-model.number="val" />
</template>

<script setup>
import { ref } from 'vue';

const val = ref(50);
</script>
