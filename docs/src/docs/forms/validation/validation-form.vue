<template>
  <form novalidate @submit.prevent="submitForm">
    <div class="mb-3">
      <label for="id-email" class="col-form-label"> Email <strong class="text-danger">*</strong> </label>
      <input type="email" class="form-control" id="id-email" v-model="data.email" :class="{ 'is-invalid': errors.email }" @change="validateField('email')" />
      <div class="invalid-feedback">
        {{ errors.email }}
      </div>
    </div>
    <div class="mb-3">
      <label for="id-password" class="col-form-label"> Password <strong class="text-danger">*</strong> </label>
      <input
        type="password"
        class="form-control"
        id="id-password"
        v-model="data.password"
        :class="{ 'is-invalid': errors.password }"
        @change="validateField('password')"
      />
      <div class="invalid-feedback">
        {{ errors.password }}
      </div>
    </div>
    <div class="mb-3">
      <label class="col-form-label"> Details <strong class="text-danger">*</strong> </label>
      <div class="table-responsive" :class="{ 'is-invalid': errors.details }">
        <table class="table">
          <thead>
            <tr>
              <th scope="col">#</th>
              <th scope="col">Name <strong class="text-danger">*</strong></th>
              <th scope="col">Number <strong class="text-danger">*</strong></th>
              <th scope="col">Remark</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(item, index) in data.details">
              <td>{{ index + 1 }}</td>
              <td>
                <input
                  type="text"
                  class="form-control"
                  v-model="item.name"
                  :class="{ 'is-invalid': errors[`details[${index}].name`] }"
                  @change="validateField(`details[${index}].name`)"
                />
                <div class="invalid-feedback">
                  {{ errors[`details[${index}].name`] }}
                </div>
              </td>
              <td>
                <input
                  type="number"
                  class="form-control"
                  v-model="item.number"
                  :class="{
                    'is-invalid': errors[`details[${index}].number`]
                  }"
                  @change="validateField(`details[${index}].number`)"
                />
                <div class="invalid-feedback">
                  {{ errors[`details[${index}].number`] }}
                </div>
              </td>
              <td>
                <input type="text" class="form-control" v-model="item.remark" />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="invalid-feedback">{{ errors.details }}</div>
    </div>
    <div class="mb-3">
      <label for="id-select" class="col-form-label"> Select <strong class="text-danger">*</strong> </label>
      <select class="form-select" id="id-select" v-model="data.select" :class="{ 'is-invalid': errors.select }" @change="validateField('select')">
        <option value="">--</option>
        <option value="One">One</option>
        <option value="Two">Two</option>
        <option value="Three">Three</option>
      </select>
      <div class="invalid-feedback">{{ errors.select }}</div>
    </div>
    <div class="mb-3">
      <label class="col-form-label"> Radios <strong class="text-danger">*</strong> </label>
      <div :class="{ 'is-invalid': errors.radio }">
        <div class="form-check">
          <input class="form-check-input" type="radio" id="id-radio-1" value="option1" v-model="data.radio" @change="validateField('radio')" />
          <label class="form-check-label" for="id-radio-1"> First radio </label>
        </div>
        <div class="form-check">
          <input class="form-check-input" type="radio" id="id-radio-2" value="option2" v-model="data.radio" @change="validateField('radio')" />
          <label class="form-check-label" for="id-radio-2"> Second radio </label>
        </div>
      </div>
      <div class="invalid-feedback">{{ errors.radio }}</div>
    </div>
    <div class="mb-3">
      <label class="col-form-label"> Checkboxs <strong class="text-danger">*</strong> </label>
      <div :class="{ 'is-invalid': errors.checkboxs }">
        <div class="form-check">
          <input class="form-check-input" type="checkbox" id="id-checkbox-1" value="option1" v-model="data.checkboxs" @change="validateField('checkboxs')" />
          <label class="form-check-label" for="id-checkbox-1"> First checkbox </label>
        </div>
        <div class="form-check">
          <input class="form-check-input" type="checkbox" id="id-checkbox-2" value="option2" v-model="data.checkboxs" @change="validateField('checkboxs')" />
          <label class="form-check-label" for="id-checkbox-2"> Second checkbox </label>
        </div>
      </div>
      <div class="invalid-feedback">
        {{ errors.checkboxs }}
      </div>
    </div>
    <div class="row mb-3">
      <label class="col-form-label col-sm-3">文件上传 <strong class="text-danger">*</strong></label>
      <div :class="{ 'is-invalid': errors.files }">
        <BvFileUploader :file-list="data.files" @file-change="handleFileChange" @file-remove="handleFileRemove" @file-preview="handleFilePreview">
          <template #trigger>
            <button type="button" class="btn btn-outline-primary">点击上传</button>
          </template>
          <template #tip>
            <div class="form-text">请上传小于 2MB 的文件。</div>
          </template>
        </BvFileUploader>
      </div>
      <div class="invalid-feedback">
        {{ errors.files }}
      </div>
    </div>
    <div class="mb-3">
      <div class="form-check" :class="{ 'is-invalid': errors.checkbox }">
        <input class="form-check-input" type="checkbox" id="invalidCheck2" v-model="data.checkbox" @change="validateField('checkbox')" />
        <label class="form-check-label" for="invalidCheck2"> Agree to terms and conditions </label>
      </div>
      <div class="invalid-feedback">
        {{ errors.checkbox }}
      </div>
    </div>
    <div class="rmb-3">
      <div class="hstack gap-3 flex-wrap">
        <button type="submit" class="btn btn-primary">Create</button>
        <button type="button" class="btn btn-secondary" @click="resetForm">Reset</button>
      </div>
    </div>
  </form>
</template>

<script setup>
import { ref } from 'vue';
import * as yup from 'yup';
import { get } from 'es-toolkit/compat';

const dataCreate = () => {
  return {
    email: '',
    password: '',
    details: [
      {
        name: '',
        number: null,
        remark: ''
      },
      {
        name: '',
        number: null,
        remark: ''
      }
    ],
    select: '',
    radio: '',
    checkboxs: [],
    checkbox: false,
    files: []
  };
};

const data = ref(dataCreate());
const errors = ref({});

const detailSchema = yup.object({
  name: yup.string().required('Name必填'),
  number: yup.number().required('Number必填').min(1, 'Number最小为1').max(10, 'Number最大为10')
});

const schema = yup.object({
  email: yup.string().required('Email必填').email('Email格式不正确'),
  password: yup.string().required('Password必填'),
  details: yup.array().of(detailSchema).min(1, 'Details至少需要一个'),
  select: yup.string().required('Select必选'),
  radio: yup.string().required('Radio必选'),
  checkboxs: yup.array().min(1, 'Checkboxs必选'),
  checkbox: yup.boolean().oneOf([true], 'Checkbox必选'),
  files: yup.array().min(1, '文件必选')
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

function resetForm() {
  data.value = dataCreate();
  errors.value = {};
}

function handleFileChange(fileEl) {
  const file = fileEl.files[0];
  console.log(file.size, file.name, file.type);
  //这里处理验证，上传等逻辑
  data.value.files.push({
    url: 'http://xxx.com/xxx', //文件地址
    name: file.name,
    size: file.size
  });
  fileEl.value = ''; //可选
  validateField('files');
}

function handleFileRemove(index) {
  data.value.files.splice(index, 1);
  validateField('files');
}

function handleFilePreview(index) {
  console.log(index);
}
</script>
