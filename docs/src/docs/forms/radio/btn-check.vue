<template>
  <div class="btn-group" role="group" aria-label="Checkbox toggle buttons">
        <input type="radio" class="btn-check" id="option1" value="1" v-model="val" />
        <label class="btn btn-outline-primary" for="option1">Radio 1</label>

        <input type="radio" class="btn-check" id="option2" value="2" v-model="val" />
        <label class="btn btn-outline-primary" for="option2">Radio 2</label>

        <input type="radio" class="btn-check" id="option3" value="3" v-model="val" />
        <label class="btn btn-outline-primary" for="option3">Radio 3</label>
      </div>
</template>

<script setup>
import { ref } from 'vue';

const val = ref('');


</script>