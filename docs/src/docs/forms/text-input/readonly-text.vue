<template>
 <div class="row mb-3">
      <label for="staticEmail" class="col-sm-2 col-form-label">Email</label>
      <div class="col-sm-10">
        <input type="text" readonly class="form-control-plaintext" id="staticEmail" v-model="email" />
      </div>
    </div>
    <div class="row mb-3">
      <label for="inputPassword" class="col-sm-2 col-form-label">Password</label>
      <div class="col-sm-10">
        <input type="password" class="form-control" id="inputPassword" v-model="password"/>
      </div>
    </div>
</template>

<script setup>
import {ref} from 'vue'

const email = ref('email@example.com')
const password = ref('')
</script>
