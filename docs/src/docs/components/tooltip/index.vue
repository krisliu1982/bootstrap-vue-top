<template>
  <article class="docs-content">
    <h1>文字提示</h1>
    <p class="lead">如何使用 CSS 和 JavaScript 添加自定义 Bootstrap 文字提示的文档和示例，其中使用 CSS3 实现动画，并使用 data-bs-* 属性实现本地标题存储。</p>

    <p class="lead">
      我们仅提供 <code>v-tooltip</code> 启用指令，其官方 API 可直接使用。以下是部分示例，了解更多请阅读
      <a href="https://bootstrap-zh.cn/docs/5.3/components/tooltips">Bootstrap Tooltips</a>。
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
  title: `文字提示 - BootstrapVueTop v${data.docVersion}`,
  description: '如何使用 CSS 和 JavaScript 添加自定义 Bootstrap 文字提示的文档和示例，其中使用 CSS3 实现动画，并使用 data-bs-* 属性实现本地标题存储。'
});
</script>
