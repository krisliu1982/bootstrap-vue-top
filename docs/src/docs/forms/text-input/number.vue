<template>
  <div class="row g-3">
    <div class="col-sm-4">
      <input type="number" class="form-control" placeholder="Please input number" v-model="number" />
    </div>
    <div class="col-sm-4">
      <input type="number" class="form-control border-primary" placeholder="Please input number" v-model="number" />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const number = ref(null);
</script>
