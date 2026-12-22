<template>
  <article class="docs-content">
    <h1>折叠</h1>
    <p class="lead">使用少量类和我们的 JavaScript 插件，即可在整个项目中切换内容的可见性。</p>

    <p class="lead">
      我们对折叠没有提供扩展，其官方 API 可直接使用。以下是部分示例，了解更多请阅读
      <a href="https://bootstrap-zh.cn/docs/5.3/components/collapse">Bootstrap Collapse</a>。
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
  title: `折叠 - BootstrapVueTop v${data.docVersion}`,
  description: '使用少量类和我们的 JavaScript 插件，即可在整个项目中切换内容的可见性。'
});
</script>
