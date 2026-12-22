<template>
  <div class="input-group mb-3">
    <button class="btn btn-outline-secondary" type="button" id="addon1">Button</button>
    <input type="text" class="form-control" aria-label="Example text with button addon" aria-describedby="addon1" v-model="inputVal" />
  </div>

  <div class="input-group mb-3">
    <input type="text" class="form-control" aria-label="Recipient’s username" aria-describedby="addon2" v-model="inputVal" />
    <button class="btn btn-outline-primary" type="button" id="addon2" @click="inputVal = ''"><bi-x-lg /></button>
  </div>

  <div class="input-group mb-3">
    <button class="btn btn-outline-secondary" type="button">Button</button>
    <button class="btn btn-outline-secondary" type="button">Button</button>
    <input type="text" class="form-control" aria-label="Example text with two button addons" v-model="inputVal" />
  </div>

  <div class="input-group">
    <input type="text" class="form-control" aria-label="Recipient’s username with two button addons" v-model="inputVal" />
    <button class="btn btn-outline-secondary" type="button">Button</button>
    <button class="btn btn-outline-primary" type="button">Button</button>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const inputVal = ref('');
</script>
