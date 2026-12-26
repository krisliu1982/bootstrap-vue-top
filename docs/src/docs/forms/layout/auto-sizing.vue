<template>
  <form class="row gy-2 gx-3 align-items-center" @submit.prevent="handleSubmit">
    <div class="col-auto">
      <label class="visually-hidden" for="autoName">姓名</label>
      <input type="text" class="form-control" id="autoName" placeholder="李华" />
    </div>
    <div class="col-auto">
      <label class="visually-hidden" for="autoUsername">用户名</label>
      <div class="input-group">
        <span class="input-group-text">@</span>
        <input type="text" class="form-control" id="autoUsername" placeholder="用户名" />
      </div>
    </div>
    <div class="col-auto">
      <label class="visually-hidden" for="autoPreference">偏好</label>
      <select class="form-select" id="autoPreference">
        <option disabled selected>请选择</option>
        <option value="email">邮件</option>
        <option value="sms">短信</option>
      </select>
    </div>
    <div class="col-auto">
      <div class="form-check">
        <input class="form-check-input" type="checkbox" id="autoRemember" />
        <label class="form-check-label" for="autoRemember">记住我</label>
      </div>
    </div>
    <div class="col-auto">
      <button type="submit" class="btn btn-primary">提交</button>
    </div>
    <output class="col-auto text-success" aria-live="polite">{{ message }}</output>
  </form>
</template>

<script setup>
import { ref } from 'vue';

const message = ref('');

function handleSubmit() {
  message.value = '已提交';
}
</script>
