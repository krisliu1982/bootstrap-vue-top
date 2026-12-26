<template>
  <label for="helpTextarea" class="form-label">Message</label>
  <textarea type="message" id="helpTextarea" class="form-control" placeholder="Please input" aria-describedby="messageHelpBlock" v-model="message"></textarea>
  <div id="messageHelpBlock" class="form-text">帮助文本提示</div>
</template>

<script setup>
import { ref } from 'vue';

const message = ref('');
</script>
