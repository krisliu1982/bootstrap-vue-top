<template>
  <div class="form-check form-check-reverse">
    <input class="form-check-input" type="radio" id="reverseRadio1" value="1" v-model="val" />
    <label class="form-check-label" for="reverseRadio1">Reverse radio 1</label>
  </div>
  <div class="form-check form-check-reverse">
    <input class="form-check-input" type="radio" id="reverseRadio2" value="2" v-model="val" />
    <label class="form-check-label" for="reverseRadio2">Reverse radio 2</label>
  </div>
  <div class="form-check form-check-reverse">
    <input class="form-check-input" type="radio" id="reverseRadio3" value="3" disabled v-model="val" />
    <label class="form-check-label" for="reverseRadio3">Disabled reverse radio</label>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const val = ref('2');
</script>
