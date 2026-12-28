<template>
  <form @submit.prevent="submitForm">
    <div class="row mb-3">
      <label for="validate-email" class="col-md-2 col-form-label"> Email <strong class="text-danger">*</strong> </label>
      <div class="col-md-10">
        <input
          type="email"
          class="form-control"
          id="validate-email"
          v-model="data.email"
          :class="{ 'is-invalid': errors.email }"
          @change="validateField('email')"
        />
        <div class="invalid-feedback">
          {{ errors.email }}
        </div>
      </div>
    </div>
    <div class="row mb-3">
      <label for="validate-password" class="col-md-2 col-form-label"> Password <strong class="text-danger">*</strong> </label>
      <div class="col-md-10">
        <input
          type="password"
          class="form-control"
          id="validate-password"
          v-model="data.password"
          :class="{ 'is-invalid': errors.password }"
          @change="validateField('password')"
        />
        <div class="invalid-feedback">
          {{ errors.password }}
        </div>
      </div>
    </div>
    <div class="mb-3">
      <label class="col-form-label"> Details <strong class="text-danger">*</strong> </label>
      <div class="table-responsive" :class="{ 'is-invalid': errors.details }">
        <table class="table table-bordered border-primary">
          <thead>
            <tr>
              <th scope="col">#</th>
              <th scope="col">Name <strong class="text-danger">*</strong></th>
              <th scope="col">Number <strong class="text-danger">*</strong></th>
              <th scope="col">Remark</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(item, index) in data.details" :key="item.keyId">
              <td>{{ index + 1 }}</td>
              <td>
                <input
                  type="text"
                  class="form-control"
                  v-model="item.name"
                  :class="{ 'is-invalid': errors[`details.${index}.name`] }"
                  @change="validateField(['details', index, 'name'])"
                />
                <div class="invalid-feedback">
                  {{ errors[`details.${index}.name`] }}
                </div>
              </td>
              <td>
                <input
                  type="number"
                  class="form-control"
                  v-model="item.number"
                  :class="{
                    'is-invalid': errors[`details.${index}.number`]
                  }"
                  @change="validateField(['details', index, 'number'])"
                />
                <div class="invalid-feedback">
                  {{ errors[`details.${index}.number`] }}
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
    <div class="row mb-3">
      <label for="validate-select" class="col-md-2 col-form-label"> Select <strong class="text-danger">*</strong> </label>
      <div class="col-md-10">
        <select class="form-select" id="validate-select" v-model="data.select" :class="{ 'is-invalid': errors.select }" @change="validateField('select')">
          <option value="">Please choose</option>
          <option value="One">One</option>
          <option value="Two">Two</option>
          <option value="Three">Three</option>
        </select>
        <div class="invalid-feedback">{{ errors.select }}</div>
      </div>
    </div>
    <div class="row mb-3">
      <label class="col-md-2 col-form-label"> Radios <strong class="text-danger">*</strong> </label>
      <div class="col-md-10">
        <div :class="{ 'is-invalid': errors.checkboxs }">
          <div class="form-check">
            <input class="form-check-input" type="radio" id="validate-radio-1" value="option1" v-model="data.radio" @change="validateField('radio')" />
            <label class="form-check-label" for="validate-radio-1"> First radio </label>
          </div>
          <div class="form-check">
            <input class="form-check-input" type="radio" id="validate-radio-2" value="option2" v-model="data.radio" @change="validateField('radio')" />
            <label class="form-check-label" for="validate-radio-2"> Second radio </label>
          </div>
        </div>
        <div class="invalid-feedback">{{ errors.radio }}</div>
      </div>
    </div>
    <div class="row mb-3">
      <label class="col-md-2 col-form-label"> Checkboxs <strong class="text-danger">*</strong> </label>
      <div class="col-md-10">
        <div :class="{ 'is-invalid': errors.checkboxs }">
          <div class="form-check">
            <input
              class="form-check-input"
              type="checkbox"
              id="validate-checkbox-1"
              value="option1"
              v-model="data.checkboxs"
              @change="validateField('checkboxs')"
            />
            <label class="form-check-label" for="validate-checkbox-1"> First checkbox </label>
          </div>
          <div class="form-check">
            <input
              class="form-check-input"
              type="checkbox"
              id="validate-checkbox-2"
              value="option2"
              v-model="data.checkboxs"
              @change="validateField('checkboxs')"
            />
            <label class="form-check-label" for="validate-checkbox-2"> Second checkbox </label>
          </div>
        </div>
        <div class="invalid-feedback">{{ errors.checkboxs }}</div>
      </div>
    </div>
    <div class="row mb-3">
      <label class="col-md-2 col-form-label">File upload <strong class="text-danger">*</strong></label>
      <div class="col-md-10">
        <div :class="{ 'is-invalid': errors.checkboxs }">
          <BvFileUploader :file-list="data.files" @file-change="handleFileChange" @file-remove="handleFileRemove" @file-preview="handleFilePreview">
            <template #trigger>
              <button type="button" class="btn btn-outline-primary">Click to upload</button>
            </template>
            <template #tip>
              <div class="form-text">Please upload a file smaller than 2MB.</div>
            </template>
          </BvFileUploader>
        </div>
        <div class="invalid-feedback">{{ errors.files }}</div>
      </div>
    </div>
    <div class="row mb-3">
      <div class="col-md-10 offset-md-2">
        <div class="form-check" :class="{ 'is-invalid': errors.checkbox }">
          <input class="form-check-input" type="checkbox" id="invalidCheck2" v-model="data.checkbox" @change="validateField('checkbox')" />
          <label class="form-check-label" for="invalidCheck2"> Agree to terms and conditions </label>
        </div>
        <div class="invalid-feedback">
          {{ errors.checkbox }}
        </div>
      </div>
    </div>
    <div class="row mb-3">
      <div class="col-md-10 offset-md-2">
        <div class="hstack gap-3 flex-wrap">
          <button type="submit" class="btn btn-primary">Create</button>
          <button type="button" class="btn btn-secondary" @click="resetForm">Reset</button>
        </div>
      </div>
    </div>
  </form>
</template>

<script setup>
import { ref, useId } from 'vue';
import { z } from 'zod';

const dataCreate = () => ({
  email: '',
  password: '',
  details: [
    { keyId: useId(), name: '', number: null, remark: '' },
    { keyId: useId(), name: '', number: null, remark: '' },
    { keyId: useId(), name: '', number: null, remark: '' }
  ],
  select: '',
  radio: '',
  checkboxs: [],
  checkbox: false,
  files: []
});

const data = ref(dataCreate());
const errors = ref({});

const detailSchema = z.object({
  name: z.string().trim().min(1, 'Name必填'),
  number: z.number({ error: 'Number必填' }).min(1, 'Number最小为1').max(10, 'Number最大为10'),
  remark: z.string()
});

const schema = z.object({
  email: z.email('Email格式不正确'),
  password: z.string().min(1, 'Password必填'),
  details: z.array(detailSchema).min(1, 'Details至少需要一个'),
  select: z.string().min(1, 'Select必选'),
  radio: z.string().min(1, 'Radio必选'),
  checkboxs: z.array(z.string()).min(1, 'Checkboxs必选'),
  checkbox: z.literal(true, 'Checkbox必选'),
  files: z.array(z.object({ url: z.string(), name: z.string(), size: z.number() })).min(1, '文件必选')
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

function validateField(fieldName) {
  const path = Array.isArray(fieldName) ? fieldName : [fieldName];
  const nextErrors = validate(data.value, schema, path);
  const key = path.join('.');

  for (const errorPath of Object.keys(errors.value)) {
    if (errorPath === key || errorPath.startsWith(`${key}.`)) {
      errors.value[errorPath] = '';
    }
  }
  for (const [errorPath, message] of Object.entries(nextErrors)) {
    errors.value[errorPath] = message;
  }
}

function submitForm() {
  errors.value = validate(data.value, schema);
}

function resetForm() {
  data.value = dataCreate();
  errors.value = {};
}

function handleFileChange(fileEl) {
  const file = fileEl.files[0];
  if (!file) return;

  data.value.files.push({
    url: 'http://xxx.com/xxx', //文件地址
    name: file.name,
    size: file.size
  });
  fileEl.value = '';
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
