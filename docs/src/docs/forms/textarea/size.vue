<template>
  <div class="vstack gap-3">
    <input class="form-control form-control-lg" type="text" placeholder=".form-control-lg" v-model="name" />
    <input class="form-control" type="text" placeholder="Default input" v-model="name" />
    <input class="form-control form-control-sm" type="text" placeholder=".form-control-sm" v-model="name" />
  </div>
</template>

<script setup>
import { ref } from 'vue';

const name = ref('');
</script>
