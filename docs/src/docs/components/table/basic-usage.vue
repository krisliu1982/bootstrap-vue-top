<template>
  <BvTable :data="tableData">
    <BvTable-col header="#" type="index" />
    <BvTable-col header="Name" width="100px">
      <template #body="slotProps">
        <a href="#" class="link-body-emphasis link-offset-2" @click.prevent="alertMessage({ message: 'row-' + slotProps.index })">
          {{ slotProps.item.name }}
        </a>
      </template>
    </BvTable-col>
    <BvTable-col header="Address" field="address" />
    <BvTable-col header="Operation">
      <template #body="{ item }">
        <div class="hstack gap-3 flex-wrap">
          <button type="button" class="btn btn-link p-0 text-decoration-none" @click="alertMessage({ type: 'success', message: item.code })">编辑</button>
          <button type="button" class="btn btn-link p-0 text-decoration-none" @click="alertMessage({ type: 'danger', message: item.code })">删除</button>
        </div>
      </template>
    </BvTable-col>
  </BvTable>
</template>

<script setup>
import { alertMessage } from 'bootstrap-vue-top';

const tableData = [
  { code: 1001, name: 'Kris1', address: 'Honghu City, Hubei Province, China' },
  { code: 1002, name: 'Kris2', address: 'Honghu City, Hubei Province, China' },
  { code: 1003, name: 'Kris3', address: 'Honghu City, Hubei Province, China' }
];
</script>
