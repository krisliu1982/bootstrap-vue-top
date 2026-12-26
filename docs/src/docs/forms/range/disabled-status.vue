<template>
<label for="disabledRange" class="form-label">Disabled range</label>
<input type="range" class="form-range" id="disabledRange" disabled v-model="val">
</template>

<script setup>
import { ref } from 'vue';

const val = ref(0);
</script>
