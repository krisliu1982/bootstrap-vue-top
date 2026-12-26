<template>
    <div class="form-check form-check-reverse">
      <input class="form-check-input" type="checkbox" value="1" id="reverseCheck1" v-model="val"/>
      <label class="form-check-label" for="reverseCheck1"> Reverse checkbox 1 </label>
    </div>
    <div class="form-check form-check-reverse">
      <input class="form-check-input" type="checkbox" value="2" id="reverseCheck2" v-model="val"/>
      <label class="form-check-label" for="reverseCheck2"> Reverse checkbox 2 </label>
    </div>
    <div class="form-check form-check-reverse">
    <input class="form-check-input" type="checkbox" id="reverseCheck3" value="3" disabled v-model="val" />
    <label class="form-check-label" for="reverseRadio3">Disabled reverse checkbox</label>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const val = ref([]);
</script>
