<template>
  <article class="docs-content">
    <h1>按钮</h1>
    <p class="lead">使用 Bootstrap 的自定义按钮样式，为表单、对话框等中的操作提供支持，并支持多种尺寸、状态等。</p>

    <p class="lead">
      我们对按钮没有提供扩展，其官方 API 可直接使用。以下是部分示例，了解更多请阅读
      <a href="https://bootstrap-zh.cn/docs/5.3/components/buttons">Bootstrap Button</a>。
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
  title: `按钮 - BootstrapVueTop v${data.docVersion}`,
  description: '使用 Bootstrap 的自定义按钮样式，为表单、对话框等中的操作提供支持，并支持多种尺寸、状态等。'
});
</script>
