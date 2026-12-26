<template>
    <div class="form-check">
      <input class="form-check-input" type="checkbox" value="true" id="checkIndeterminate" v-model="val"/>
      <label class="form-check-label" for="checkIndeterminate"> Indeterminate checkbox </label>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';

const val = ref(false);

onMounted(()=>{
  document.getElementById('checkIndeterminate').indeterminate = true;
})
</script>
