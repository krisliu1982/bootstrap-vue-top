<template>
    <div class="form-check">
      <input class="form-check-input" type="checkbox" value="1" id="checkDisabled1" disabled v-model="val" />
      <label class="form-check-label" for="checkDisabled1"> Disabled checkbox 1</label>
    </div>
    <div class="form-check">
      <input class="form-check-input" type="checkbox" value="2" id="checkDisabled2" disabled v-model="val"/>
      <label class="form-check-label" for="checkDisabled2"> Disabled checkbox 2</label>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const val = ref(['2']);
</script>
