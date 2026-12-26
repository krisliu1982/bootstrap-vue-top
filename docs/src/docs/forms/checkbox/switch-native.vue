<template>
    <div class="form-check form-switch">
      <input class="form-check-input" type="checkbox" value="true" id="checkNativeSwitch" switch v-model="val"/>
      <label class="form-check-label" for="checkNativeSwitch"> Native switch haptics </label>
    </div>
</template>

<script setup>
import { ref } from 'vue';

const val = ref(false);
</script>
