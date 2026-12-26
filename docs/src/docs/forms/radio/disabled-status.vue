<template>
    <div class="form-check">
      <input class="form-check-input" type="radio" id="radioDisabled" disabled value="1" v-model="val"/>
      <label class="form-check-label" for="radioDisabled"> Disabled radio 1</label>
    </div>
    <div class="form-check">
      <input class="form-check-input" type="radio" id="radioCheckedDisabled" disabled value="1" v-model="val"/>
      <label class="form-check-label" for="radioCheckedDisabled"> Disabled radio 2</label>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const val = ref('1');
</script>
