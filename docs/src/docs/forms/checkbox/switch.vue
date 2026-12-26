<template>
  <div class="form-check form-switch">
    <input class="form-check-input" type="checkbox" role="switch" id="switchCheckDefault" v-model="val" />
    <label class="form-check-label" for="switchCheckDefault">Switch checkbox</label>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const val = ref(false);
</script>
