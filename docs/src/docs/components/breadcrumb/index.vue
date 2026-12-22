<template>
  <article class="docs-content">
    <h1>面包屑导航</h1>
    <p class="lead">在导航层级中指示当前页面的位置，并通过 CSS 自动添加分隔符。</p>

    <p class="lead">
      我们对面包屑导航没有提供扩展，其官方 API 可直接使用。以下是部分示例，了解更多请阅读
      <a href="https://bootstrap-zh.cn/docs/5.3/components/breadcrumb">Bootstrap Breadcrumb</a>。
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
  title: `面包屑导航 - BootstrapVueTop v${data.docVersion}`,
  description: '在导航层级中指示当前页面的位置，并通过 CSS 自动添加分隔符。'
});
</script>
