<template>
  <div class="row g-3 mb-3">
    <div class="col-sm-4">
      <input type="date" class="form-control" min="2026-12-30" max="2028-02-15" v-model="date" />
    </div>
    <div class="col-sm-4">
      <div class="input-group">
        <input type="date" class="form-control" min="2026-12-30" max="2028-02-15" v-model="date" />
        <button class="btn btn-secondary" type="button" @click="date = ''"><bi-x-lg /></button>
      </div>
    </div>
  </div>

  <output>Value : {{ date }}</output>
</template>

<script setup>
import { ref } from 'vue';

const date = ref('');
</script>
