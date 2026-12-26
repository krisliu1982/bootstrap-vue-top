<template>
  <select class="form-select form-select-lg mb-3" aria-label="大型选择框示例" v-model="val">
    <option value="">请选择</option>
    <option value="1">选项 1</option>
    <option value="2">选项 2</option>
    <option value="3">选项 3</option>
  </select>

  <select class="form-select form-select-sm" aria-label="小型选择框示例" v-model="val">
    <option value="">请选择</option>
    <option value="1">选项 1</option>
    <option value="2">选项 2</option>
    <option value="3">选项 3</option>
  </select>
</template>

<script setup>
import { ref } from 'vue';

const val = ref('');
</script>
