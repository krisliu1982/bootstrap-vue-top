<template>
  <div class="input-group mb-3">
  <input type="text" class="form-control" placeholder="username" aria-label="username" aria-describedby="addon2" v-model="username">
  <span class="input-group-text" id="addon2">{{username.length}}/20</span>
</div>

<div>
<input type="text" class="form-control" maxlength="20" placeholder="Please input" v-model="username"/>
  <div class="form-text text-end">{{username.length}}/20</div>
</div>

</template>

<script setup>
import {ref} from 'vue'
const username = ref('')
</script>
