<template>
  <label for="exampleSelect" class="form-label">选择框标签</label>
  <select id="exampleSelect" class="form-select" aria-label="默认选择框示例" v-model="val">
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
