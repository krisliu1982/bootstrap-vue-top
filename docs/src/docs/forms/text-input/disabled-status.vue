<template>
      <div class="vstack gap-3">
      <input class="form-control" type="text" placeholder="Please input" disabled v-model="inputVal1"/>
      <input class="form-control" type="text" placeholder="Please input" disabled readonly v-model="inputVal2"/>
    </div>
</template>

<script setup>
import {ref} from 'vue'

const inputVal1 = ref('Disabled input')
const inputVal2 = ref('Disabled readonly input')
</script>
