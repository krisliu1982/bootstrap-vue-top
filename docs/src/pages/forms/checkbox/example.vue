<template>
  <section class="mb-4">
    <p class="fw-bold">————— 基础示例 —————</p>
    <div class="form-check">
      <input class="form-check-input" type="checkbox" value="" id="checkDefault" />
      <label class="form-check-label" for="checkDefault"> Default checkbox </label>
    </div>
    <div class="form-check">
      <input class="form-check-input" type="checkbox" value="" id="checkChecked" checked />
      <label class="form-check-label" for="checkChecked"> Checked checkbox </label>
    </div>
  </section>
  <section class="mb-4">
    <p class="fw-bold">————— 不确定状态 —————</p>
    <div class="form-check">
      <input ref="checkIndeterminateRef" class="form-check-input" type="checkbox" value="" id="checkIndeterminate" />
      <label class="form-check-label" for="checkIndeterminate"> Indeterminate checkbox </label>
    </div>
  </section>
  <section class="mb-4">
    <p class="fw-bold">————— 禁用状态 —————</p>
    <div class="form-check">
      <input ref="checkIndeterminateDisabledRef" class="form-check-input" type="checkbox" value="" id="checkIndeterminateDisabled" disabled />
      <label class="form-check-label" for="checkIndeterminateDisabled"> Disabled indeterminate checkbox </label>
    </div>
    <div class="form-check">
      <input class="form-check-input" type="checkbox" value="" id="checkDisabled" disabled />
      <label class="form-check-label" for="checkDisabled"> Disabled checkbox </label>
    </div>
    <div class="form-check">
      <input class="form-check-input" type="checkbox" value="" id="checkCheckedDisabled" checked disabled />
      <label class="form-check-label" for="checkCheckedDisabled"> Disabled checked checkbox </label>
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
    <p class="fw-bold">————— 开关 —————</p>
    <div class="form-check form-switch">
      <input class="form-check-input" type="checkbox" role="switch" id="switchCheckDefault" />
      <label class="form-check-label" for="switchCheckDefault">Default switch checkbox input</label>
    </div>
    <div class="form-check form-switch">
      <input class="form-check-input" type="checkbox" role="switch" id="switchCheckChecked" checked />
      <label class="form-check-label" for="switchCheckChecked">Checked switch checkbox input</label>
    </div>
    <div class="form-check form-switch">
      <input class="form-check-input" type="checkbox" role="switch" id="switchCheckDisabled" disabled />
      <label class="form-check-label" for="switchCheckDisabled">Disabled switch checkbox input</label>
    </div>
    <div class="form-check form-switch">
      <input class="form-check-input" type="checkbox" role="switch" id="switchCheckCheckedDisabled" checked disabled />
      <label class="form-check-label" for="switchCheckCheckedDisabled">Disabled checked switch checkbox input</label>
    </div>
  </section>
  <section class="mb-4">
    <p class="fw-bold">————— 原生开关 —————</p>
    <div class="form-check form-switch">
      <input class="form-check-input" type="checkbox" value="" id="checkNativeSwitch" switch />
      <label class="form-check-label" for="checkNativeSwitch"> Native switch haptics </label>
    </div>
  </section>
  <section class="mb-4">
    <p class="fw-bold">————— 反向排列 —————</p>
    <div class="form-check form-check-reverse">
      <input class="form-check-input" type="checkbox" value="" id="reverseCheck1" />
      <label class="form-check-label" for="reverseCheck1"> Reverse checkbox </label>
    </div>
    <div class="form-check form-check-reverse">
      <input class="form-check-input" type="checkbox" value="" id="reverseCheck2" />
      <label class="form-check-label" for="reverseCheck2"> Disabled reverse checkbox </label>
    </div>

    <div class="form-check form-switch form-check-reverse">
      <input class="form-check-input" type="checkbox" id="switchCheckReverse" />
      <label class="form-check-label" for="switchCheckReverse">Reverse switch checkbox input</label>
    </div>
  </section>
  <section class="mb-4">
    <p class="fw-bold">————— 切换按钮 —————</p>
    <div class="d-flex gap-3 flex-wrap">
      <div>
        <input type="checkbox" class="btn-check" id="btn-check" autocomplete="off" value="1" v-model="checkVal" />
        <label class="btn btn-outline-primary" for="btn-check">check btn 1</label>
      </div>
      <div>
        <input type="checkbox" class="btn-check" id="btn-check-2" autocomplete="off" value="2" v-model="checkVal" />
        <label class="btn btn-outline-primary" for="btn-check-2">check btn 2</label>
      </div>
      <div>
        <input type="checkbox" class="btn-check" id="btn-check-3" autocomplete="off" value="3" v-model="checkVal" />
        <label class="btn btn-outline-primary" for="btn-check-3">check btn 3</label>
      </div>
    </div>
  </section>
  <section class="mb-4">
    <p class="fw-bold">————— 不带标签 —————</p>
    <input class="form-check-input" type="checkbox" value="" aria-label="..." />
  </section>
</template>

<script setup>
import { onMounted, ref } from 'vue';
const checkIndeterminateRef = ref(null);
const checkIndeterminateDisabledRef = ref(null);

const checkVal = ref([]);

onMounted(() => {
  checkIndeterminateRef.value.indeterminate = true;
  checkIndeterminateDisabledRef.value.indeterminate = true;
});
</script>
