<template>
  <BvTable :data="tableData" caption="List of users">
    <BvTable-col header="Code" field="code" />
    <BvTable-col header="Name" field="name" />
    <BvTable-col header="Address" field="address" />
  </BvTable>

  <BvTable :data="tableData" caption="List of users" table-class="caption-top">
    <BvTable-col header="Code" field="code" />
    <BvTable-col header="Name" field="name" />
    <BvTable-col header="Address" field="address" />
  </BvTable>
</template>

<script setup>
const tableData = [
  { code: 1001, name: 'Kris1', address: 'Honghu City, Hubei Province, China' },
  { code: 1002, name: 'Kris2', address: 'Honghu City, Hubei Province, China' },
  { code: 1003, name: 'Kris3', address: 'Honghu City, Hubei Province, China' }
];
</script>
