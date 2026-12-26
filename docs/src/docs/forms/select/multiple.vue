<template>
  <label for="multipleSelect" class="form-label">多选选择框</label>
  <select id="multipleSelect" class="form-select" multiple size="4" aria-label="多选选择框示例" v-model="val">
    <option value="1">选项 1</option>
    <option value="2">选项 2</option>
    <option value="3">选项 3</option>
    <option value="4">选项 4</option>
    <option value="5">选项 5</option>
    <option value="6">选项 6</option>
  </select>
  <div class="form-text">按住 Ctrl（Windows、Linux）或 Command（macOS）选择多个选项。</div>
  <output class="d-block mt-2" for="multipleSelect">已选择：{{ val.length ? val.join('、') : '无' }}</output>
</template>

<script setup>
import { ref } from 'vue';

const val = ref([]);
</script>

