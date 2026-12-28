<template>
  <form class="col-md-6" @submit.prevent="submitForm">
    <div class="row mb-3">
      <label for="validate-password" class="col-md-3 col-form-label">密码 <strong class="text-danger">*</strong></label>
      <div class="col-md-9">
        <input
          type="password"
          class="form-control"
          id="validate-password"
          v-model="data.password"
          :class="{ 'is-invalid': errors.password }"
          @change="handlePasswordChange"
        />
        <div class="invalid-feedback">
          {{ errors.password }}
        </div>
      </div>
    </div>
    <div class="row mb-3">
      <label for="validate-confirm-password" class="col-md-3 col-form-label">确认密码 <strong class="text-danger">*</strong></label>
      <div class="col-md-9">
        <input
          type="password"
          class="form-control"
          id="validate-confirm-password"
          v-model="data.confirmPassword"
          :class="{ 'is-invalid': errors.confirmPassword }"
          @change="validateField('confirmPassword')"
        />
        <div class="invalid-feedback">
          {{ errors.confirmPassword }}
        </div>
      </div>
    </div>
    <div class="row mb-3">
      <div class="col-md-9 offset-md-3">
        <button type="submit" class="btn btn-primary">提交</button>
      </div>
    </div>
  </form>
</template>

<script setup>
import { ref } from 'vue';
import { z } from 'zod';

const data = ref({
  password: '',
  confirmPassword: ''
});
const errors = ref({});

const schema = z
  .object({
    password: z.string().min(1, '密码必填').min(6, '密码至少 6 位'),
    confirmPassword: z.string().min(1, '请再次输入密码')
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: '两次输入的密码不一致',
    path: ['confirmPassword']
  });

function validate(data, schema, path = []) {
  const result = schema.safeParse(data);
  const validationErrors = {};
  if (!result.success) {
    const prefix = path.map(String);
    for (const issue of result.error.issues) {
      const issuePath = issue.path.map(String);
      if (!prefix.every((segment, index) => issuePath[index] === segment)) continue;
      const field = issuePath.join('.');
      if (field && !validationErrors[field]) {
        validationErrors[field] = issue.message;
      }
    }
  }
  return validationErrors;
}

function submitForm() {
  errors.value = validate(data.value, schema);
}

function validateField(fieldName) {
  const path = Array.isArray(fieldName) ? fieldName : [fieldName];
  const nextErrors = validate(data.value, schema, path);
  const key = path.join('.');

  // 清空该字段及其子路径的旧错误
  for (const errorPath of Object.keys(errors.value)) {
    if (errorPath === key || errorPath.startsWith(`${key}.`)) {
      errors.value[errorPath] = '';
    }
  }
  // 写入新错误，保留完整路径
  for (const [errorPath, message] of Object.entries(nextErrors)) {
    errors.value[errorPath] = message;
  }
}

function handlePasswordChange() {
  validateField('password');
  // 确认密码为空且尚未校验时，不提前提示必填；已填写或已有错误时联动更新
  if (data.value.confirmPassword || errors.value.confirmPassword) {
    validateField('confirmPassword');
  }
}
</script>
