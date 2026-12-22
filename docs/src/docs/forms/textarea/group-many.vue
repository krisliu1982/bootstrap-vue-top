<template>
  <div class="input-group">
    <span class="input-group-text">First and last name</span>
    <input type="text" aria-label="First name" class="form-control" v-model="fistname" />
    <input type="text" aria-label="Last name" class="form-control" v-model="lastname" />
  </div>
</template>

<script setup>
import { ref } from 'vue';
const fistname = ref('');
const lastname = ref('');
</script>
