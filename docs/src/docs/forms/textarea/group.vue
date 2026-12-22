<template>
  <div class="input-group mb-3">
    <span class="input-group-text" id="addon1">@</span>
    <textarea class="form-control" placeholder="Message" aria-label="Message" aria-describedby="addon1" v-model="message"></textarea>
  </div>

  <div class="input-group mb-3">
    <span class="input-group-text">@</span>
    <div class="form-floating">
      <textarea type="text" class="form-control" id="floatingAddon" placeholder="Message" v-model="message"></textarea>
      <label for="floatingAddon">Message</label>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const message = ref('');
</script>
