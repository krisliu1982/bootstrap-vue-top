<template>
  <input class="form-check-input" type="checkbox" aria-label="Select all rows" v-model="val" />
</template>

<script setup>
import { ref } from 'vue';

const val = ref(false);
</script>