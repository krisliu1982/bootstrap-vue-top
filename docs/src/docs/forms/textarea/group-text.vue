<template>
  <div class="input-group mb-3">
    <span class="input-group-text" id="addon1">@</span>
    <input type="text" class="form-control" placeholder="Username" aria-label="Username" aria-describedby="addon1" v-model="username" />
  </div>

  <div class="input-group mb-3">
    <input type="text" class="form-control" placeholder="username" aria-label="username" aria-describedby="addon2" v-model="username" />
    <span class="input-group-text" id="addon2">@example.com</span>
  </div>

  <div class="mb-3">
    <label for="basic-url" class="form-label">Your vanity URL</label>
    <div class="input-group">
      <span class="input-group-text" id="addon3">https://example.com/users/</span>
      <input type="text" class="form-control" id="basic-url" aria-describedby="addon3 addon4" v-model="url" />
    </div>
    <div class="form-text" id="addon4">Example help text goes outside the input group.</div>
  </div>

  <div class="input-group mb-3">
    <span class="input-group-text">$</span>
    <input type="text" class="form-control" aria-label="Amount (to the nearest dollar)" v-model="dollar" />
    <span class="input-group-text">.00</span>
  </div>

  <div class="input-group mb-3">
    <span class="input-group-text">@</span>
    <div class="form-floating">
      <input type="text" class="form-control" id="floatingInputAddon" placeholder="Username" v-model="username" />
      <label for="floatingInputAddon">Username</label>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const username = ref('');
const url = ref('');
const dollar = ref('');
</script>
