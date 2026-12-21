<template>
  <div class="form-floating">
    <input type="text" class="form-control" id="floatingInput" placeholder="Username" v-model="username" />
    <label for="floatingInput">Username</label>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const username = ref('');
</script>
