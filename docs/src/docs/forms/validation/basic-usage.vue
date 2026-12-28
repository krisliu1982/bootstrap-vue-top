<template>
  <form class="col-md-6" @submit.prevent="submitForm">
    <div class="row mb-3">
      <label for="validate-mobile" class="col-md-3 col-form-label">手机号 <strong class="text-danger">*</strong></label>
      <div class="col-md-9">
        <input
          type="tel"
          class="form-control"
          id="validate-mobile"
          v-model="data.mobile"
          :class="{ 'is-invalid': errors.mobile }"
          @change="validateField('mobile')"
        />
        <div class="invalid-feedback">
          {{ errors.mobile }}
        </div>
      </div>
    </div>
    <div class="row mb-3">
      <label for="validate-verification" class="col-md-3 col-form-label">验证码 <strong class="text-danger">*</strong></label>
      <div class="col-md-9">
        <div class="input-group has-validation">
          <input
            type="text"
            class="form-control"
            :class="{ 'is-invalid': errors.verification }"
            id="validate-verification"
            v-model="data.verification"
            @change="validateField('verification')"
          />
          <button class="btn btn-outline-primary" type="button" @click="validateField('mobile')">发送验证码</button>
          <div class="invalid-feedback">
            {{ errors.verification }}
          </div>
        </div>
      </div>
    </div>
    <div class="row mb-3">
      <div class="col-md-9 offset-md-3">
        <button type="submit" class="btn btn-primary">登录</button>
      </div>
    </div>
  </form>
</template>

<script setup>
import { ref } from 'vue';
import { z } from 'zod';

const data = ref({
  mobile: '',
  verification: ''
});
const errors = ref({});

const schema = z.object({
  mobile: z
    .string()
    .min(1, 'Mobile 必填')
    .regex(/^1[3-9]\d{9}$/, '请输入正确的Mobile'),
  verification: z.string().min(1, 'Verification必填')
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
</script>
