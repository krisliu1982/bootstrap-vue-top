<template>
  <div class="mb-3">
    <label for="message" class="form-label">Message</label>
    <textarea id="message" class="form-control" placeholder="form-label" v-model="message"></textarea>
  </div>

  <div class="row mb-3">
    <label for="colFormLabelSm" class="col-sm-2 col-form-label col-form-label-sm">Message</label>
    <div class="col-sm-10">
      <textarea id="colFormLabelSm" class="form-control form-control-sm" placeholder="col-form-label-sm" v-model="message"></textarea>
    </div>
  </div>

  <div class="row mb-3">
    <label for="colFormLabel" class="col-sm-2 col-form-label">Message</label>
    <div class="col-sm-10">
      <textarea id="colFormLabel" class="form-control" placeholder="col-form-label" v-model="message"></textarea>
    </div>
  </div>

  <div class="row mb-3">
    <label for="colFormLabelLg" class="col-sm-2 col-form-label col-form-label-lg">Message</label>
    <div class="col-sm-10">
      <textarea id="colFormLabelLg" class="form-control form-control-lg" placeholder="col-form-label-lg" v-model="message"></textarea>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const message = ref('');
</script>
