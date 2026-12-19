<template>
<input type="text" class="form-control" placeholder="Please input" v-model="name"/>
</template>

<script setup>
import {ref} from 'vue'

const name = ref('')
</script>
