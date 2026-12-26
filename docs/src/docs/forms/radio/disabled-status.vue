<template>
  <div class="form-check">
    <input class="form-check-input" type="radio" name="radioDisabled" id="radioDisabled" value="1" disabled v-model="val" />
    <label class="form-check-label" for="radioDisabled">Disabled radio</label>
  </div>
  <div class="form-check">
    <input class="form-check-input" type="radio" name="radioDisabled" id="radioCheckedDisabled" value="2" disabled v-model="val" />
    <label class="form-check-label" for="radioCheckedDisabled">Disabled checked radio</label>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const val = ref('2');
</script>
