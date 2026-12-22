<template>
  <article class="docs-content">
    <h1>选择框</h1>
    <p class="lead">使用自定义 CSS 定制原生 `&lt;select&gt;`，改变元素的初始外观。</p>

    <p class="lead">
      我们对选择框没有提供扩展，其官方 API 可直接使用。以下是部分示例，了解更多请阅读
      <a href="https://bootstrap-zh.cn/docs/5.3/forms/select">Bootstrap Select</a>。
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
  title: `选择框 - BootstrapVueTop v${data.docVersion}`,
  description: '使用自定义 CSS 定制原生 `&lt;select&gt;`，改变元素的初始外观。'
});
</script>
