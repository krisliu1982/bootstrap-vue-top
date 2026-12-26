<template>
  <div class="form-check">
    <input ref="checkbox" class="form-check-input" type="checkbox" id="checkIndeterminate" v-model="val" />
    <label class="form-check-label" for="checkIndeterminate">Indeterminate checkbox</label>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';

const val = ref(false);
const checkbox = ref(null);

onMounted(() => {
  checkbox.value.indeterminate = true;
});
</script>
