<template>
  <article class="docs-content">
    <h1>占位符</h1>
    <p class="lead">为你的组件或页面使用加载占位符（骨架屏加载器），以表示某些内容可能仍在加载中。</p>

    <p class="lead">
      我们对占位符没有提供扩展，其官方 API 可直接使用。以下是部分示例，了解更多请阅读
      <a href="https://bootstrap-zh.cn/docs/5.3/components/placeholders">Bootstrap Placeholder</a>。
    </p>
    <div class="docs-example"><Example /></div>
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
  title: `占位符 - BootstrapVueTop v${data.docVersion}`,
  description: '为你的组件或页面使用加载占位符（骨架屏加载器），以表示某些内容可能仍在加载中。'
});
</script>
