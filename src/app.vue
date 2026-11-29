<template>
  <div class="container">
    <div class="mt-5">
      <h1 class="text-body-emphasis fw-bold">BootstrapVueTop</h1>
      <p class="lead mb-4">对 Bootstrap 做 Vue 扩展，不改动 Bootstrap 本身。既能继续用 Bootstrap 快速设计和定制以移动优先的响应式网站，又能用扩展提高开发效率。</p>

      <div>
        <p>
          <a href="https://v1.bootstrap-vue.top" class="btn btn-primary btn-lg" target="_blank">阅读文档 <span
              class="badge text-bg-secondary">v1.2.2</span></a>
        </p>
      </div>
    </div>

    <nav class="mt-5">
      <h5>以下是 Bootstrap 文档</h5>
      <ul class="ps-3">
        <li class="py-1">
          <a href="https://bs53.bootstrap-vue.top">Bootstrap v5.3 中文文档</a>
        </li>
        <li class="py-1">
          <a href="https://getbootstrap.com/docs/5.3">Bootstrap v5.3 官方文档</a>
        </li>
      </ul>
    </nav>
  </div>
</template>

<script setup>
import { useHead } from '@unhead/vue';

useHead({
  htmlAttrs: {
    lang: 'zh-CN'
  }
});
</script>
