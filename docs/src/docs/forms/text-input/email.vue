<template>
  <div class="row">
    <div class="col-sm-4">
      <input type="email" class="form-control" placeholder="Please input email" v-model="email" />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const email = ref('');
</script>
