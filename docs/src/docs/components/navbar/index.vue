<template>
  <article class="docs-content">
    <h1>导航栏</h1>
    <p class="lead">Bootstrap 强大且响应式的导航头部——导航栏的文档与示例。包含对品牌、导航等内容的支持，也包括对我们折叠插件的支持。</p>

    <p class="lead">
      我们对导航栏没有提供扩展，其官方 API 可直接使用。以下是部分示例，了解更多请阅读
      <a href="https://bootstrap-zh.cn/docs/5.3/components/navbar">Bootstrap Navbar</a>。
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
  title: `导航栏 - BootstrapVueTop v${data.docVersion}`,
  description: 'Bootstrap 强大且响应式的导航头部——导航栏的文档与示例。包含对品牌、导航等内容的支持，也包括对我们折叠插件的支持。'
});
</script>
