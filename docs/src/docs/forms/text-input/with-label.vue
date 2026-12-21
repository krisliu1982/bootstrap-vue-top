<template>
  <div class="mb-3">
    <label for="username" class="form-label">Username</label>
    <input id="username" type="text" class="form-control" placeholder="form-label" v-model="username" />
  </div>

  <div class="row mb-3">
    <label for="colFormLabelSm" class="col-sm-2 col-form-label col-form-label-sm">Username</label>
    <div class="col-sm-10">
      <input id="colFormLabelSm" type="text" class="form-control form-control-sm" placeholder="col-form-label-sm" v-model="username" />
    </div>
  </div>

  <div class="row mb-3">
    <label for="colFormLabel" class="col-sm-2 col-form-label">Username</label>
    <div class="col-sm-10">
      <input id="colFormLabel" type="text" class="form-control" placeholder="col-form-label" v-model="username" />
    </div>
  </div>

  <div class="row mb-3">
    <label for="colFormLabelLg" class="col-sm-2 col-form-label col-form-label-lg">Username</label>
    <div class="col-sm-10">
      <input id="colFormLabelLg" type="text" class="form-control form-control-lg" placeholder="col-form-label-lg" v-model="username" />
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const username = ref('');
</script>
