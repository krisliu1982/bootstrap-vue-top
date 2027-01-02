<template>
  <div class="table-responsive">
    <BvTable :data="tableData" style="min-width: 2000px">
      <BvTable-col header="Code" field="code" />
      <BvTable-col header="Name" field="name" />
      <BvTable-col header="Address" field="address" />
    </BvTable>
  </div>
</template>

<script setup>
const tableData = [
  { code: 1001, name: 'Kris1', address: 'Honghu City, Hubei Province, China' },
  { code: 1002, name: 'Kris2', address: 'Honghu City, Hubei Province, China' },
  { code: 1003, name: 'Kris3', address: 'Honghu City, Hubei Province, China' }
];
</script>
