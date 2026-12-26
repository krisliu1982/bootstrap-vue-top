<template>
  <form @submit.prevent="handleSubmit">
    <div class="mb-3">
      <label for="layoutName" class="form-label">姓名</label>
      <input v-model="form.name" type="text" class="form-control" id="layoutName" placeholder="请输入姓名" />
    </div>
    <div class="mb-3">
      <label for="layoutEmail" class="form-label">邮箱</label>
      <input v-model="form.email" type="email" class="form-control" id="layoutEmail" placeholder="name@example.com" />
    </div>
    <p class="form-text" role="status">{{ message }}</p>
    <button type="submit" class="btn btn-primary">提交</button>
  </form>
</template>

<script setup>
import { reactive, ref } from 'vue';

const form = reactive({ name: '', email: '' });
const message = ref('');

function handleSubmit() {
  message.value = `已提交：${form.name || '未填写姓名'}，${form.email || '未填写邮箱'}`;
}
</script>
