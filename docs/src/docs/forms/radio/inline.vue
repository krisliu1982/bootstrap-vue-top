<template>
  <div class="form-check form-check-inline">
    <input class="form-check-input" type="radio" name="inlineRadio" id="inlineRadio1" value="1" v-model="val" />
    <label class="form-check-label" for="inlineRadio1">Radio 1</label>
  </div>
  <div class="form-check form-check-inline">
    <input class="form-check-input" type="radio" name="inlineRadio" id="inlineRadio2" value="2" v-model="val" />
    <label class="form-check-label" for="inlineRadio2">Radio 2</label>
  </div>
  <div class="form-check form-check-inline">
    <input class="form-check-input" type="radio" name="inlineRadio" id="inlineRadio3" value="3" disabled v-model="val" />
    <label class="form-check-label" for="inlineRadio3">Disabled radio</label>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const val = ref('1');
</script>
