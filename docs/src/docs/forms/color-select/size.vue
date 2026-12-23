<template>
  <div class="hstack gap-3">
    <input class="form-control form-control-color form-control-lg" type="color" title="Choose your color" v-model="colorVal" />
    <input class="form-control form-control-color" type="color" title="Choose your color" v-model="colorVal" />
    <input class="form-control form-control-color form-control-sm" type="color" title="Choose your color" v-model="colorVal" />
  </div>
</template>

<script setup>
import { ref } from 'vue';

const colorVal = ref('#563d7c');
</script>
