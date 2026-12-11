<template>
  <section class="mb-4">
    <p class="fw-bold">————— 基础示例 —————</p>
    <div class="form-check">
      <input class="form-check-input" type="radio" name="radioDefault" id="radioDefault1" />
      <label class="form-check-label" for="radioDefault1"> Default radio </label>
    </div>
    <div class="form-check">
      <input class="form-check-input" type="radio" name="radioDefault" id="radioDefault2" checked />
      <label class="form-check-label" for="radioDefault2"> Default checked radio </label>
    </div>
  </section>
  <section class="mb-4">
    <p class="fw-bold">————— 禁用状态 —————</p>
    <div class="form-check">
      <input class="form-check-input" type="radio" name="radioDisabled" id="radioDisabled" disabled />
      <label class="form-check-label" for="radioDisabled"> Disabled radio </label>
    </div>
    <div class="form-check">
      <input class="form-check-input" type="radio" name="radioDisabled" id="radioCheckedDisabled" checked disabled />
      <label class="form-check-label" for="radioCheckedDisabled"> Disabled checked radio </label>
    </div>
  </section>
  <section class="mb-4">
    <p class="fw-bold">————— 行内排列 —————</p>
    <div class="form-check form-check-inline">
      <input class="form-check-input" type="checkbox" id="inlineCheckbox1" value="option1" />
      <label class="form-check-label" for="inlineCheckbox1">1</label>
    </div>
    <div class="form-check form-check-inline">
      <input class="form-check-input" type="checkbox" id="inlineCheckbox2" value="option2" />
      <label class="form-check-label" for="inlineCheckbox2">2</label>
    </div>
    <div class="form-check form-check-inline">
      <input class="form-check-input" type="checkbox" id="inlineCheckbox3" value="option3" disabled />
      <label class="form-check-label" for="inlineCheckbox3">3 (disabled)</label>
    </div>
  </section>
  <section class="mb-4">
    <p class="fw-bold">————— 切换按钮 —————</p>
    <div class="d-flex gap-3 flex-wrap">
      <div>
        <input type="radio" class="btn-check" name="options" id="option1" autocomplete="off" value="1" v-model="radioVal" />
        <label class="btn btn-outline-primary" for="option1">Radio 1</label>
      </div>
      <div>
        <input type="radio" class="btn-check" name="options" id="option2" autocomplete="off" value="2" v-model="radioVal" />
        <label class="btn btn-outline-primary" for="option2">Radio 2</label>
      </div>
      <div>
        <input type="radio" class="btn-check" name="options" id="option3" autocomplete="off" value="3" v-model="radioVal" />
        <label class="btn btn-outline-primary" for="option3">Radio 3</label>
      </div>
    </div>
  </section>
  <section class="mb-4">
    <p class="fw-bold">————— 不带标签 —————</p>
    <input class="form-check-input" type="radio" name="radioNoLabel" id="radioNoLabel1" value="" aria-label="..." />
  </section>
</template>

<script setup>
import { ref } from 'vue';

const checkVal = ref([]);
</script>
