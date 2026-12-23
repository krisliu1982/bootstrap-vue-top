<template>
  <div class="row g-3">
    <div class="col-sm-4">
      <input type="password" class="form-control" autocomplete="current-password" placeholder="Please input password" v-model="password" />
    </div>
    <div class="col-sm-4">
      <div class="input-group">
        <span class="input-group-text"><bi-lock /></span>
        <input type="password" class="form-control" autocomplete="new-password" placeholder="Please input password" v-model="password" />
      </div>
    </div>
    <div class="col-sm-4">
      <div class="form-floating">
        <input type="password" class="form-control" autocomplete="one-time-code" id="floatingPassword" placeholder="Please input password" v-model="password" />
        <label for="floatingPassword">Password</label>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const password = ref('');
</script>
