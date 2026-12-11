<template>
  <a href="#" @click.prevent="handleImageManyPreview">
    <img src="https://picsum.photos/id/110/150/150" width="150" height="150" alt="缩略图" />
  </a>
</template>

<script setup>
import { imagePreview } from 'bootstrap-vue-top';

function handleImageManyPreview() {
  const images = [
    'https://picsum.photos/id/110/800/800',
    'https://picsum.photos/id/111/800/800',
    'https://picsum.photos/id/112/800/800',
    'https://picsum.photos/id/113/800/800',
    'https://picsum.photos/id/114/800/800'
  ];
  imagePreview(images, 0);
}
</script>
