<template>
  <div class="row">
    <div class="col-sm-4">
      <input type="tel" class="form-control" placeholder="Please input tel" v-model="tel" />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const tel = ref('');
</script>
