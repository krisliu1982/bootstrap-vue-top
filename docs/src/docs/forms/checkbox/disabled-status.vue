<template>
  <div class="form-check">
    <input class="form-check-input" type="checkbox" value="1" id="checkDisabled" disabled v-model="val" />
    <label class="form-check-label" for="checkDisabled">Disabled checkbox</label>
  </div>
  <div class="form-check">
    <input class="form-check-input" type="checkbox" value="2" id="checkCheckedDisabled" disabled v-model="val" />
    <label class="form-check-label" for="checkCheckedDisabled">Disabled checked checkbox</label>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const val = ref(['2']);
</script>
