<template>
  <article class="docs-content">
    <h1>徽章</h1>
    <p class="lead">徽章的文档和示例，这是我们用于计数和标记的小型组件。</p>

    <p class="lead">
      我们对徽章没有提供扩展，其官方 API 可直接使用。以下是部分示例，了解更多请阅读
      <a href="https://bootstrap-zh.cn/docs/5.3/components/badge">Bootstrap Badge</a>。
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
  title: `徽章 - BootstrapVueTop v${data.docVersion}`,
  description: '徽章的文档和示例，这是我们用于计数和标记的小型组件。'
});
</script>
