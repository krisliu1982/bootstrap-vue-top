<template>
  <input class="form-check-input" type="radio" id="radioNoLabel1" value="1" aria-label="..." v-model="val"></template>

<script setup>
import { ref } from 'vue';

const val = ref('');
</script>