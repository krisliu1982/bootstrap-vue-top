<template>
  <div class="row mb-3">
    <label for="staticUsername" class="col-sm-2 col-form-label">Username</label>
    <div class="col-sm-10">
      <input type="text" readonly class="form-control-plaintext" id="staticUsername" v-model="username" />
    </div>
  </div>
  <div class="row mb-3">
    <label for="inputAddress" class="col-sm-2 col-form-label">Address</label>
    <div class="col-sm-10">
      <input type="text" class="form-control" id="inputAddress" v-model="address" />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const username = ref('demo@example.com');
const address = ref('');
</script>
