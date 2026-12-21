<template>
  <div class="input-group mb-3">
    <div class="input-group-text">
      <input class="form-check-input mt-0" type="checkbox" aria-label="Checkbox for following text input" v-model="checkVal" />
    </div>
    <input type="text" class="form-control" aria-label="Text input with checkbox" />
  </div>

  <div class="input-group">
    <div class="input-group-text">
      <input class="form-check-input mt-0" type="radio" value="One" aria-label="Radio button for following text input" v-model="radioVal" />
    </div>
    <input type="text" class="form-control" aria-label="Text input with radio button" />
  </div>
</template>

<script setup>
import { ref } from 'vue';

const checkVal = ref(false);
const radioVal = ref('');
</script>
