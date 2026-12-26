<template>
    <div class="form-check">
      <input class="form-check-input" type="radio" id="radioDefault1" value="1" v-model="val"/>
      <label class="form-check-label" for="radioDefault1"> radio 1</label>
    </div>
    <div class="form-check">
      <input class="form-check-input" type="radio" id="radioDefault2"  value="2" v-model="val" />
      <label class="form-check-label" for="radioDefault2"> radio 2 </label>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const val = ref('1');
</script>
