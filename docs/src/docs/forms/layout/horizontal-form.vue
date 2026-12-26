<template>
  <form @submit.prevent="handleSubmit">
    <div class="row mb-3">
      <label for="horizontalEmail" class="col-sm-2 col-form-label">邮箱</label>
      <div class="col-sm-10">
        <input v-model="form.email" type="email" class="form-control" id="horizontalEmail" autocomplete="email" />
      </div>
    </div>
    <div class="row mb-3">
      <label for="horizontalPassword" class="col-sm-2 col-form-label">密码</label>
      <div class="col-sm-10">
        <input v-model="form.password" type="password" class="form-control" id="horizontalPassword" autocomplete="current-password" />
      </div>
    </div>
    <fieldset class="row mb-3">
      <legend class="col-form-label col-sm-2 pt-0">接收方式</legend>
      <div class="col-sm-10">
        <div class="form-check">
          <input v-model="form.channel" class="form-check-input" type="radio" name="horizontalChannel" id="horizontalEmailOption" value="email" />
          <label class="form-check-label" for="horizontalEmailOption">邮件</label>
        </div>
        <div class="form-check">
          <input v-model="form.channel" class="form-check-input" type="radio" name="horizontalChannel" id="horizontalSms" value="sms" />
          <label class="form-check-label" for="horizontalSms">短信</label>
        </div>
        <div class="form-check disabled">
          <input v-model="form.channel" class="form-check-input" type="radio" name="horizontalChannel" id="horizontalNone" value="none" disabled />
          <label class="form-check-label" for="horizontalNone">暂不接收（不可用）</label>
        </div>
      </div>
    </fieldset>
    <div class="row mb-3">
      <div class="col-sm-10 offset-sm-2">
        <div class="form-check">
          <input v-model="form.remember" class="form-check-input" type="checkbox" id="horizontalRemember" />
          <label class="form-check-label" for="horizontalRemember">记住我</label>
        </div>
      </div>
    </div>
    <div class="row align-items-center">
      <div class="col-sm-10 offset-sm-2 d-flex flex-wrap align-items-center gap-3">
        <button type="submit" class="btn btn-primary">登录</button>
        <span class="form-text m-0" role="status">{{ message }}</span>
      </div>
    </div>
  </form>
</template>

<script setup>
import { reactive, ref } from 'vue';

const form = reactive({ email: '', password: '', channel: 'email', remember: false });
const message = ref('');

function handleSubmit() {
  message.value = `已提交：${form.email || '未填写邮箱'}`;
}
</script>
