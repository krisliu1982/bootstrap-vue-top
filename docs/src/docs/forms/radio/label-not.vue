<template>
  <input class="form-check-input" type="radio" id="radioNoLabel1" value="1" aria-label="Select option 1" v-model="val" />
  <input class="form-check-input" type="radio" id="radioNoLabel2" value="2" aria-label="Select option 2" v-model="val" />
</template>

<script setup>
import { ref } from 'vue';

const val = ref('1');
</script>