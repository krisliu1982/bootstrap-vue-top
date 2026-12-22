<template>
  <article class="docs-content">
    <h1>复选框</h1>
    <p class="lead">使用 Bootstrap 完全重写的复选框组件，创建跨浏览器、跨设备且外观一致的复选框。</p>
    <p class="lead">
      我们对复选框没有提供扩展，其官方 API 可直接使用。以下是部分示例，了解更多请阅读
      <a href="https://bootstrap-zh.cn/docs/5.3/forms/checks-radios">Bootstrap Checks & Radios</a>。
    </p>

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

import CodeWrapper from '@/components/CodeWrapper.vue';
import DocsPager from '@/components/DocsPager.vue';
import { useSeoMeta } from '@unhead/vue';
import data from '@/assets/data.js';
useSeoMeta({
  title: `复选框 - BootstrapVueTop v${data.docVersion}`,
  description: '使用 Bootstrap 完全重写的复选框组件，创建跨浏览器、跨设备且外观一致的复选框。'
});
</script>
