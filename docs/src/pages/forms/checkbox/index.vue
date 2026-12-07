<template>
  <article class="docs-content">
    <h1>复选框 Checkbox</h1>
    <p class="lead">使用我们完全重写的复选框组件，创建跨浏览器、跨设备且外观一致的复选框。</p>
    <p class="lead">我们对复选框没有提供扩展，其官方 API 可直接使用。了解更多请阅读 <a href="https://bs53.bootstrap-vue.top/forms/checks-radios">Bootstrap Checks & Radios</a>。</p>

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
  title: '复选框 Checkbox - BootstrapVueTop v1.2',
  description: '使用我们完全重写的复选框组件，创建跨浏览器、跨设备且外观一致的复选框。',
  ogTitle: '复选框 Checkbox - BootstrapVueTop v1.2',
  ogDescription: '使用我们完全重写的复选框组件，创建跨浏览器、跨设备且外观一致的复选框。'
});
</script>
