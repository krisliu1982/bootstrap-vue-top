<template>
    <label for="username" class="form-label">Username</label>
    <input id="username" type="text" class="form-control" placeholder="Please input name" v-model="username" />
</template>

<script setup>
import { ref } from 'vue'

const username = ref('')
</script>
