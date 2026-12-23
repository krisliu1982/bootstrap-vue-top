<template>
  <div class="row g-3 mb-3">
    <div class="col-sm-4">
      <input type="time" class="form-control" v-model="time" />
    </div>
    <div class="col-sm-4">
      <div class="input-group">
        <input type="time" class="form-control" v-model="time" />
        <button class="btn btn-secondary" type="button" @click="time = ''"><bi-x-lg /></button>
      </div>
    </div>
  </div>
  <output>Value : {{ time }}</output>
</template>

<script setup>
import { ref } from 'vue';

const time = ref('');
</script>
