<template>
  <div class="btn-group mb-3" role="group" aria-label="Radio toggle buttons">
    <input type="radio" class="btn-check" id="option1" value="1" v-model="val" />
    <label class="btn btn-outline-secondary" for="option1">Radio 1</label>

    <input type="radio" class="btn-check" id="option2" value="2" v-model="val" />
    <label class="btn btn-outline-secondary" for="option2">Radio 2</label>

    <input type="radio" class="btn-check" id="option3" value="3" v-model="val" />
    <label class="btn btn-outline-secondary" for="option3">Radio 3</label>

    <input type="radio" class="btn-check" id="option4" value="4" disabled v-model="val" />
    <label class="btn btn-outline-secondary" for="option4">Disabled radio</label>
  </div>

  <div class="btn-group" role="group" aria-label="Radio toggle buttons">
    <input type="radio" class="btn-check" id="option1" value="1" v-model="val" />
    <label class="btn btn-outline-primary" for="option1"> <BiCheckCircleFill v-if="val === '1'" class="me-1" /><BiCircle v-else class="me-1" />Radio 1 </label>

    <input type="radio" class="btn-check" id="option2" value="2" v-model="val" />
    <label class="btn btn-outline-primary" for="option2"> <BiCheckCircleFill v-if="val === '2'" class="me-1" /><BiCircle v-else class="me-1" />Radio 2 </label>

    <input type="radio" class="btn-check" id="option3" value="3" v-model="val" />
    <label class="btn btn-outline-primary" for="option3"> <BiCheckCircleFill v-if="val === '3'" class="me-1" /><BiCircle v-else class="me-1" />Radio 3 </label>

    <input type="radio" class="btn-check" id="option4" value="4" disabled v-model="val" />
    <label class="btn btn-outline-primary" for="option4">
      <BiCheckCircleFill v-if="val === '4'" class="me-1" /><BiCircle v-else class="me-1" />Disabled radio
    </label>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const val = ref('2');
</script>
