<template>
<div class="form-check form-check-inline">
  <input class="form-check-input" type="radio" id="inlineRadio1" value="option1" v-model="val">
  <label class="form-check-label" for="inlineRadio1">option1</label>
</div>
<div class="form-check form-check-inline">
  <input class="form-check-input" type="radio" id="inlineRadio2" value="option2" v-model="val">
  <label class="form-check-label" for="inlineRadio2">option2</label>
</div>
<div class="form-check form-check-inline">
  <input class="form-check-input" type="radio" id="inlineRadio3" value="option3" v-model="val">
  <label class="form-check-label" for="inlineRadio3">option3</label>
</div>
</template>

<script setup>
import { ref } from 'vue';

const val = ref('');
</script>
