<template>
  <form class="row g-3" @submit.prevent="handleSubmit">
    <div class="col-md-6">
      <label for="gridFirstName" class="form-label">名</label>
      <input v-model="form.firstName" type="text" class="form-control" id="gridFirstName" autocomplete="given-name" />
    </div>
    <div class="col-md-6">
      <label for="gridLastName" class="form-label">姓</label>
      <input v-model="form.lastName" type="text" class="form-control" id="gridLastName" autocomplete="family-name" />
    </div>
    <div class="col-md-6">
      <label for="gridEmail" class="form-label">邮箱</label>
      <input v-model="form.email" type="email" class="form-control" id="gridEmail" placeholder="name@example.com" autocomplete="email" />
    </div>
    <div class="col-md-4">
      <label for="gridCity" class="form-label">城市</label>
      <select v-model="form.city" class="form-select" id="gridCity">
        <option value="">请选择城市</option>
        <option value="wuhan">武汉</option>
        <option value="shanghai">上海</option>
        <option value="beijing">北京</option>
      </select>
    </div>
    <div class="col-md-2">
      <label for="gridZip" class="form-label">邮编</label>
      <input v-model="form.zip" type="text" class="form-control" id="gridZip" inputmode="numeric" autocomplete="postal-code" />
    </div>
    <div class="col-12">
      <div class="form-check">
        <input v-model="form.agree" type="checkbox" class="form-check-input" id="gridAgree" />
        <label class="form-check-label" for="gridAgree">同意接收通知</label>
      </div>
    </div>
    <div class="col-12 d-flex align-items-center gap-3">
      <button type="submit" class="btn btn-primary">提交</button>
      <span class="form-text m-0" role="status">{{ message }}</span>
    </div>
  </form>
</template>

<script setup>
import { reactive, ref } from 'vue';

const form = reactive({
  firstName: '',
  lastName: '',
  email: '',
  city: '',
  zip: '',
  agree: false
});
const message = ref('');

function handleSubmit() {
  message.value = `已提交：${form.firstName || '未填写名'}，${form.city || '未选择城市'}`;
}
</script>
