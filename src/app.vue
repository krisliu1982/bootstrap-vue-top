<template>
  <div class="container">
    <div class="mt-5">
      <h1 class="text-body-emphasis fw-bold">BootstrapVueTop : Vue 3 的 Bootstrap 组件库</h1>
      <p class="lead mb-4">对 Bootstrap 做 Vue 扩展，不改动 Bootstrap 本身。既能继续用 Bootstrap 快速设计和定制以移动优先的响应式网站，又能用扩展提高开发效率。</p>

      <div>
        <p>
          <a href="https://v1.bootstrap-vue.top" class="btn btn-primary btn-lg" rel="noopener noreferrer">阅读文档 <span
              class="badge text-bg-secondary">v1.2.2</span></a>
        </p>
      </div>
    </div>

    <nav class="mt-5">
      <h2 class="h5">以下是 Bootstrap 文档</h2>
      <ul class="ps-3">
        <li class="py-1">
          <a href="https://bs53.bootstrap-vue.top" rel="noopener noreferrer">Bootstrap v5.3 中文文档</a>
        </li>
        <li class="py-1">
          <a href="https://getbootstrap.com/docs/5.3" target="_blank" rel="noopener noreferrer">Bootstrap v5.3 官方文档（英文）</a>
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
  },
  title: 'BootstrapVueTop 中文文档 - Vue 3 的 Bootstrap 组件库',
  meta: [
    {
      name: 'description',
      content:
        'BootstrapVueTop 为 Bootstrap 提供 Vue 3 扩展，支持移动优先响应式设计与快速定制，附完整中文文档与示例。'
    },
    { property: 'og:title', content: 'BootstrapVueTop 中文文档 - Vue 3 的 Bootstrap 组件库' },
    {
      property: 'og:description',
      content: 'Bootstrap 的 Vue 3 扩展，移动优先、响应式、可定制，附完整中文文档。'
    },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: 'https://bootstrap-vue.top/' },
    { name: 'twitter:card', content: 'summary' }
  ],
  link: [{ rel: 'canonical', href: 'https://bootstrap-vue.top/' }],
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'BootstrapVueTop',
        url: 'https://bootstrap-vue.top/',
        inLanguage: 'zh-CN',
        description: 'Bootstrap 的 Vue 3 扩展组件库中文文档站。'
      })
    }
  ]
});
</script>
