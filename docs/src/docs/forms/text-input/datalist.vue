<template>
  <label for="exampleDataList" class="form-label">Datalist example</label>
  <input class="form-control" list="datalistOptions" id="exampleDataList" placeholder="Type to search..." v-model="inputVal" />
  <datalist id="datalistOptions">
    <option value="San Francisco" />
    <option value="New York" />
    <option value="Seattle" />
    <option value="Los Angeles" />
    <option value="Chicago" />
  </datalist>
</template>

<script setup>
import { ref } from 'vue';

const inputVal = ref('');
</script>
