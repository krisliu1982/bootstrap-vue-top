<template>
    <div class="form-check form-switch">
      <input class="form-check-input" type="checkbox" role="switch" id="switchCheckDefault" value="true" v-model="val"/>
      <label class="form-check-label" for="switchCheckDefault">switch checkbox</label>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const val = ref(false);
</script>
