<template>
  <article class="docs-content">
    <h1>单选框 Radio</h1>
    <p class="lead">使用我们完全重写的复选框组件，创建跨浏览器、跨设备且外观一致的单选框。</p>

    <p>我们对单选框没有提供扩展，其官方 API 可直接使用。了解更多请阅读 <a href="https://bs53.bootstrap-vue.top/forms/checks-radios">Bootstrap Checks & Radios</a>。</p>
    <div class="docs-example">
      <Example />
    </div>
    <CodeWrapper :code="ExampleCode" />
    <DocsPager />
  </article>
</template>

<script setup>
import Example from './example.vue';
import ExampleCode from './example.vue?raw';

import { useSeoMeta } from '@unhead/vue';
useSeoMeta({
  title: '单选框 Radio - BootstrapVueTop v1.2',
  description: '使用我们完全重写的复选框组件，创建跨浏览器、跨设备且外观一致的单选框。',
  ogTitle: '单选框 Radio - BootstrapVueTop v1.2',
  ogDescription: '使用我们完全重写的复选框组件，创建跨浏览器、跨设备且外观一致的单选框。'
});
</script>
