<template>
  <button type="button" class="btn btn-primary" @click="handleClick">Alert Confirm</button>
</template>

<script setup>
import { alertConfirm, alertMessage } from 'bootstrap-vue-top';

function handleClick() {
  alertConfirm({
    message: 'This is a message.',
    confirm: function () {
      setTimeout(() => {
        alertMessage({ type: 'success', message: 'A confirm message.' });
      }, 1000);
    }
  });
}
</script>
