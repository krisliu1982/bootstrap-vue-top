<template>
  <div class="form-floating">
    <textarea class="form-control" id="floatingTextarea" placeholder="Please input" style="height: 100px" v-model="message"></textarea>
    <label for="floatingTextarea">Message</label>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const message = ref('');
</script>
