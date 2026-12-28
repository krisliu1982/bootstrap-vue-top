<template>
  <Transition name="bv-fadeIn">
    <div v-if="visible" class="alert alert-warning alert-dismissible" role="alert">
      <strong>Holy guacamole!</strong> You should check in on some of those fields below.
      <button type="button" class="btn-close" aria-label="Close" @click="visible = false"></button>
    </div>
  </Transition>
</template>

<script setup>
import { ref } from 'vue';

const visible = ref(true);
</script>
