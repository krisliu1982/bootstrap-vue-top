<template>
  <div class="d-flex flex-wrap gap-4">
    <figure class="mb-0">
      <a href="#" class="d-block" aria-label="从第一张开始预览" @click.prevent="showStartingFromFirst">
        <img src="https://picsum.photos/id/110/150/150" width="150" height="150" alt="从第一张开始预览" />
      </a>
      <figcaption class="small text-body-secondary mt-2">未传入索引 · 默认 0</figcaption>
    </figure>
    <figure class="mb-0">
      <a href="#" class="d-block" aria-label="从第三张开始预览" @click.prevent="showStartingFromThird">
        <img src="https://picsum.photos/id/112/150/150" width="150" height="150" alt="从第三张开始预览" />
      </a>
      <figcaption class="small text-body-secondary mt-2">指定索引 2 · 显示 3 / 5</figcaption>
    </figure>
  </div>
</template>

<script setup>
import { imagePreview } from 'bootstrap-vue-top';

const images = [
  'https://picsum.photos/id/110/800/800',
  'https://picsum.photos/id/111/800/800',
  'https://picsum.photos/id/112/800/800',
  'https://picsum.photos/id/113/800/800',
  'https://picsum.photos/id/114/800/800'
];

function showStartingFromFirst() {
  imagePreview(images);
}

function showStartingFromThird() {
  imagePreview(images, 2);
}
</script>
