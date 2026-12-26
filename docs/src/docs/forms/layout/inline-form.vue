<template>
  <form class="row row-cols-lg-auto g-3 align-items-center" @submit.prevent="handleSubmit">
    <div class="col-12">
      <label class="visually-hidden" for="inlineUsername">用户名</label>
      <div class="input-group">
        <span class="input-group-text">@</span>
        <input type="text" class="form-control" id="inlineUsername" placeholder="用户名" />
      </div>
    </div>
    <div class="col-12">
      <label class="visually-hidden" for="inlinePreference">偏好</label>
      <select class="form-select" id="inlinePreference">
        <option disabled selected>请选择</option>
        <option value="email">邮件</option>
        <option value="sms">短信</option>
      </select>
    </div>
    <div class="col-12">
      <div class="form-check">
        <input class="form-check-input" type="checkbox" id="inlineRemember" />
        <label class="form-check-label" for="inlineRemember">记住我</label>
      </div>
    </div>
    <div class="col-12">
      <button type="submit" class="btn btn-primary">提交</button>
    </div>
    <output class="col-12 text-success" aria-live="polite">{{ message }}</output>
  </form>
</template>

<script setup>
import { ref } from 'vue';

const message = ref('');

function handleSubmit() {
  message.value = '已提交';
}
</script>
