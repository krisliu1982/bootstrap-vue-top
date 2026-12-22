<template>
  <article class="docs-content">
    <h1>按钮组</h1>
    <p class="lead">将一系列按钮组合在同一行中，或将它们堆叠成一列。</p>

    <p class="lead">
      我们对按钮组没有提供扩展，其官方 API 可直接使用。以下是部分示例，了解更多请阅读
      <a href="https://bootstrap-zh.cn/docs/5.3/components/button-group">Bootstrap ButtonGroup</a>。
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
  title: `按钮组 - BootstrapVueTop v${data.docVersion}`,
  description: '将一系列按钮组合在同一行中，或将它们堆叠成一列。'
});
</script>
