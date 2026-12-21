<template>
  <div class="input-group mb-3">
    <input type="text" class="form-control border-end-0" maxlength="30" placeholder="Please input" v-model="title" />
    <span class="input-group-text bg-transparent text-body-secondary" style="font-size: 0.875rem">{{ title.length }}/30</span>
  </div>

  <div>
    <input type="text" class="form-control" maxlength="30" placeholder="Please input" v-model="title" />
    <div class="form-text text-end text-body-secondary">{{ title.length }}/30</div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
const title = ref('');
</script>
