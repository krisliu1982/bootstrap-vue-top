<template>
    <label for="name" class="form-label">Name</label>
    <input id="name" type="text" class="form-control" placeholder="Please input name" v-model="name" />
</template>

<script setup>
import { ref } from 'vue'

const name = ref('')
</script>
