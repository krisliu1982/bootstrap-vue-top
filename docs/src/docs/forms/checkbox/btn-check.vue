<template>
    <div class="btn-group mb-3" role="group" aria-label="Checkbox toggle buttons">
    <input type="checkbox" class="btn-check" id="btn-check-1" value="1" v-model="val" />
    <label class="btn btn-outline-primary" for="btn-check-1">
      Check button 1
    </label>

    <input type="checkbox" class="btn-check" id="btn-check-2" value="2" v-model="val" />
    <label class="btn btn-outline-primary" for="btn-check-2">
      Check button 2
    </label>

    <input type="checkbox" class="btn-check" id="btn-check-3" value="3" v-model="val" />
    <label class="btn btn-outline-primary" for="btn-check-3">
      Check button 3
    </label>

    <input type="checkbox" class="btn-check" id="btn-check-4" value="4" disabled v-model="val" />
    <label class="btn btn-outline-primary" for="btn-check-4">
      Disabled checkbox
    </label>
  </div>

  <div class="btn-group" role="group" aria-label="Checkbox toggle buttons">
    <input type="checkbox" class="btn-check" id="btn-check-1" value="1" v-model="val" />
    <label class="btn btn-outline-primary" for="btn-check-1">
      <BiCheckSquareFill v-if="val.includes('1')" class="me-1" /><BiSquare v-else class="me-1" />Check button 1
    </label>

    <input type="checkbox" class="btn-check" id="btn-check-2" value="2" v-model="val" />
    <label class="btn btn-outline-primary" for="btn-check-2">
      <BiCheckSquareFill v-if="val.includes('2')" class="me-1" /><BiSquare v-else class="me-1" />Check button 2
    </label>

    <input type="checkbox" class="btn-check" id="btn-check-3" value="3" v-model="val" />
    <label class="btn btn-outline-primary" for="btn-check-3">
      <BiCheckSquareFill v-if="val.includes('3')" class="me-1" /><BiSquare v-else class="me-1" />Check button 3
    </label>

    <input type="checkbox" class="btn-check" id="btn-check-4" value="4" disabled v-model="val" />
    <label class="btn btn-outline-primary" for="btn-check-4">
      <BiCheckSquareFill v-if="val.includes('4')" class="me-1" /><BiSquare v-else class="me-1" />Disabled checkbox
    </label>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const val = ref([]);
</script>