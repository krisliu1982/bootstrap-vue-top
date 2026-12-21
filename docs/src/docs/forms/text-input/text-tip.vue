<template>
  <label for="inputPassword" class="form-label">Password</label>
  <input type="password" id="inputPassword" class="form-control" aria-describedby="passwordHelpBlock"
    v-model="password">
  <div id="passwordHelpBlock" class="form-text">
    Your password must be 8-20 characters long, contain letters and numbers, and must not contain spaces, special
    characters, or emoji.
  </div>
</template>

<script setup>
import { ref } from 'vue'

const password = ref('')
</script>
