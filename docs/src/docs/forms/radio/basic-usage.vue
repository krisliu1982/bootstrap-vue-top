<template>
  <div class="form-check">
    <input class="form-check-input" type="radio" name="radioDefault" id="radioDefault1" value="1" v-model="val" />
    <label class="form-check-label" for="radioDefault1">Default radio</label>
  </div>
  <div class="form-check">
    <input class="form-check-input" type="radio" name="radioDefault" id="radioChecked" value="2" v-model="val" />
    <label class="form-check-label" for="radioChecked">Checked radio</label>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const val = ref('1');
</script>
