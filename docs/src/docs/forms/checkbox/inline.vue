<template>
  <div class="form-check form-check-inline">
    <input class="form-check-input" type="checkbox" id="inlineCheckbox1" value="1" v-model="val" />
    <label class="form-check-label" for="inlineCheckbox1">option1</label>
  </div>
  <div class="form-check form-check-inline">
    <input class="form-check-input" type="checkbox" id="inlineCheckbox2" value="2" v-model="val" />
    <label class="form-check-label" for="inlineCheckbox2">option2</label>
  </div>
  <div class="form-check form-check-inline">
    <input class="form-check-input" type="checkbox" id="inlineCheckbox3" value="3" v-model="val" />
    <label class="form-check-label" for="inlineCheckbox3">option3</label>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const val = ref([]);
</script>
