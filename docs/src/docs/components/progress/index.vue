<template>
  <article class="docs-content">
    <h1>进度条</h1>
    <p class="lead">使用 Bootstrap 自定义进度条的文档和示例，包括对堆叠条形、动画背景和文本标签的支持。</p>

    <p class="lead">
      我们对进度条没有提供扩展，其官方 API 可直接使用。了解更多请阅读
      <a href="https://bootstrap-zh.cn/docs/5.3/components/progress">Bootstrap Progress</a>。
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
  title: `进度条 - BootstrapVueTop v${data.docVersion}`,
  description: '使用 Bootstrap 自定义进度条的文档和示例，包括对堆叠条形、动画背景和文本标签的支持。'
});
</script>
