<template>
  <h1>SelectAuto</h1>

  <h2>SelectAutoMany</h2>
  <BvSelectAutoMany v-model="data1" :options="options1" :loading="loading1" attr-key="id" attr-label="name" :filter-method="query1"></BvSelectAutoMany>
  <p>{{ data1 }}</p>

  <h2>SelectAutoOne</h2>
  <BvSelectAutoOne v-model="data2" :options="options2" :loading="loading2" attr-key="id" attr-label="name" :filter-method="query2"></BvSelectAutoOne>
<p>{{ data2 }}</p>
</template>

<script setup>
import {ref} from 'vue'

const data1 = ref([]);
const data2 = ref(null);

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

const options1 = ref([])
const loading1 = ref(false)
function query1(keyword) {
  if (keyword) {
    loading1.value = true;
    setTimeout(() => {
      options1.value = initOptions.filter(item => item.name.includes(keyword));
      loading1.value = false;
    }, 300);
  }
}

const options2 = ref([])
const loading2 = ref(false)
function query2(keyword) {
  if (keyword) {
    loading2.value = true;
    setTimeout(() => {
      options2.value = initOptions.filter(item => item.name.includes(keyword));
      loading2.value = false;
    }, 300);
  }
}
</script>
