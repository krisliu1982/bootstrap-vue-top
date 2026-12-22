<template>
  <form novalidate @submit.prevent="submitForm">
    <div class="row mb-3">
      <label for="id-mobile" class="col-sm-3 col-form-label"><strong class="text-danger">*</strong><span class="ms-1">Mobile</span></label>
      <div class="col-sm-9">
        <input
          type="tel"
          class="form-control"
          id="id-mobile"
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
      <label for="id-verification" class="col-sm-3 col-form-label"><strong class="text-danger">*</strong><span class="ms-1">Verification code</span></label>
      <div class="col-sm-9">
        <div class="input-group has-validation">
          <input
            type="text"
            class="form-control"
            :class="{ 'is-invalid': errors.verification }"
            id="id-verification"
            v-model="data.verification"
            @change="validateField('verification')"
          />
          <button class="btn btn-outline-primary" type="button" @click="validateField('mobile')">Send Verification code</button>
          <div class="invalid-feedback">
            {{ errors.verification }}
          </div>
        </div>
      </div>
    </div>
    <div class="row mb-3">
      <div class="col-sm-9 offset-sm-3">
        <button type="submit" class="btn btn-primary">Login</button>
      </div>
    </div>
  </form>
</template>

<script setup>
import { ref } from 'vue';
import * as yup from 'yup';
import { get } from 'es-toolkit/compat';

const data = ref({
  mobile: '',
  verification: ''
});
const errors = ref({});

let schema = yup.object({
  mobile: yup
    .string()
    .required('Mobile 必填')
    .matches(/^1[3-9]\d{9}$/, '请输入正确的Mobile'),
  verification: yup.string().required('Verification必填')
});

function submitForm() {
  schema
    .validate(data.value, { abortEarly: false }) //abortEarly: false 所有字段、所有规则都会被执行。
    .then(() => {
      // 验证通过，清除错误
      errors.value = {};
    })
    .catch((err) => {
      const validationErrors = {};
      err.inner.forEach((error) => {
        if (!validationErrors[error.path]) {
          validationErrors[error.path] = error.message;
        }
      });
      errors.value = validationErrors;
    });
}

function validateField(fieldName) {
  const fieldSchema = yup.reach(schema, fieldName);
  fieldSchema
    .validate(get(data.value, fieldName), { abortEarly: true })
    .then(() => {
      // 验证通过，清除错误
      errors.value[fieldName] = '';
    })
    .catch((err) => {
      errors.value[fieldName] = err.message;
    });
}
</script>
