<template>
  <input class="form-check-input" type="radio" value="1" aria-label="Select option 1" v-model="val" />
</template>

<script setup>
import { ref } from 'vue';

const val = ref('');
</script>
