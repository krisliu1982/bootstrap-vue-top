<template>
  <BvBacktop :color="color" :size="size" />

  <fieldset class="mb-3">
    <legend class="h6">颜色设置</legend>
    <div v-for="item in colors" class="form-check form-check-inline">
      <input class="form-check-input" type="radio" :id="`backtop-color-${item}`" :value="item" v-model="color" />
      <label class="form-check-label" :for="`backtop-color-${item}`"
        ><span :class="`text-${item}`">{{ item }}</span></label
      >
    </div>
  </fieldset>

  <fieldset>
    <legend class="h6">尺寸设置</legend>
    <div v-for="item in sizes" class="form-check form-check-inline">
      <input class="form-check-input" type="radio" :id="`backtop-size-${item}`" :value="item" v-model="size" />
      <label class="form-check-label" :for="`backtop-size-${item}`">{{ item }}</label>
    </div>
  </fieldset>
</template>

<script setup>
import { ref } from 'vue';

const colors = ['primary', 'secondary', 'success', 'danger', 'warning', 'info', 'light', 'dark'];
const color = ref('primary');

const sizes = ['sm', 'md', 'lg'];
const size = ref('md');
</script>
