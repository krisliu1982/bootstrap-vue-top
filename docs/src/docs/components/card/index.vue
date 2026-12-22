<template>
  <article class="docs-content">
    <h1>卡片</h1>
    <p class="lead">Bootstrap 的卡片提供了一个灵活且可扩展的内容容器，并带有多种变体和选项。</p>

    <p class="lead">
      我们对卡片没有提供扩展，其官方 API 可直接使用。以下是部分示例，了解更多请阅读
      <a href="https://bootstrap-zh.cn/docs/5.3/components/card">Bootstrap Card</a>。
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
  title: `卡片 - BootstrapVueTop v${data.docVersion}`,
  description: 'Bootstrap 的卡片提供了一个灵活且可扩展的内容容器，并带有多种变体和选项。'
});
</script>
