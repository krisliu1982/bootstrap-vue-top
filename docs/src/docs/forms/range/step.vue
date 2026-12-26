<template>
    <label for="range3" class="form-label">Example range</label>
<input type="range" class="form-range" min="0" max="5" step="0.5" id="range3" v-model="val">
</template>

<script setup>
import { ref } from 'vue';

const val = ref(0);
</script>
