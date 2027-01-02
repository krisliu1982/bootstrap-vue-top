<template>
  <BvTable :data="tableData" table-class="align-middle">
    <BvTableCol header="Code" field="code" />
    <BvTableCol header="Name" field="name" />
    <BvTableCol header="Address" field="address" width="200px" />
  </BvTable>
</template>

<script setup>
const tableData = [
  { code: 1001, name: 'Kris1', address: 'Honghu City, Hubei Province, China' },
  { code: 1002, name: 'Kris2', address: 'Honghu City, Hubei Province, China' },
  { code: 1003, name: 'Kris3', address: 'Honghu City, Hubei Province, China' }
];
</script>
