<template>
<label for="range1" class="form-label">Example range</label>
<input type="range" class="form-range" id="range1" v-model="val">
</template>

<script setup>
import { ref } from 'vue';

const val = ref(0);
</script>
