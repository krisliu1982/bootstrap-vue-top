<template>
  <h1>AutocompleteSelect 自动完成选择框</h1>

  <BvAutocompleteSelect v-model="data" :options="options" attr-key="id" attr-label="name" :filter-method="query"></BvAutocompleteSelect>
</template>

<script setup>
import {ref} from 'vue'

const data = ref([]);

const initOptions = [
  {id:'1001', name: 'Kris1'},
  {id:'1002', name: 'Kris2'},
  {id:'1003', name: 'Kris3'},
  {id:'1004', name: 'Kris4'},
  {id:'1005', name: 'Kris5'},
  {id:'1006', name: 'Kris6'},
  {id:'1007', name: 'Kris7'},
  {id:'1008', name: 'Kris8'},
  {id:'1009', name: 'Kris9'},
  {id:'1010', name: 'Kris10'}
]
const options = ref(initOptions)

function query(keyword) {
  if (keyword) {
  options.value = initOptions.filter(item => item.name.includes(keyword));
  } else {
    options.value = initOptions;
  }
}
</script>
