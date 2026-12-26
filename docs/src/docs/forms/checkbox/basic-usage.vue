<template>
  <div class="form-check">
    <input class="form-check-input" type="checkbox" value="1" id="checkDefault" v-model="val" />
    <label class="form-check-label" for="checkDefault">Default checkbox</label>
  </div>
  <div class="form-check">
    <input class="form-check-input" type="checkbox" value="2" id="checkChecked" v-model="val" />
    <label class="form-check-label" for="checkChecked">Checked checkbox</label>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const val = ref(['1']);
</script>
