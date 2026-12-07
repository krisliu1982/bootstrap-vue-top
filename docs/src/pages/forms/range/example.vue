<template>
  <section class="mb-4">
    <p class="fw-bold">————— 基础示例 —————</p>
    <label for="range1" class="form-label">Example range</label>
    <input type="range" class="form-range" id="range1" />
  </section>
  <section class="mb-4">
    <p class="fw-bold">————— 禁用状态 —————</p>
    <label for="disabledRange" class="form-label">Disabled range</label>
    <input type="range" class="form-range" id="disabledRange" disabled />
  </section>
  <section class="mb-4">
    <p class="fw-bold">————— 最小值与最大值 —————</p>
    <label for="range2" class="form-label">Example range</label>
    <input type="range" class="form-range" min="0" max="5" id="range2" />
  </section>
  <section class="mb-4">
    <p class="fw-bold">————— 步长 —————</p>
    <label for="range3" class="form-label">Example range</label>
    <input type="range" class="form-range" min="0" max="5" step="0.5" id="range3" />
  </section>
  <section class="mb-4">
    <p class="fw-bold">————— 输出值 —————</p>
    <label for="range4" class="form-label">Example range</label>
    <input type="range" class="form-range" min="0" max="100" id="range4" v-model.number="outVal" />
    <output for="range4" aria-hidden="true">{{ outVal }}</output>
  </section>
</template>

<script setup>
import { ref } from 'vue';
const outVal = ref(30);
</script>
