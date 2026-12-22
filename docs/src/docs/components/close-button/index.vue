<template>
  <article class="docs-content">
    <h1>关闭按钮</h1>
    <p class="lead">一个通用的关闭按钮，用于关闭模态框和警示框等内容。</p>

    <p class="lead">
      我们对关闭按钮没有提供扩展，其官方 API 可直接使用。以下是部分示例，了解更多请阅读
      <a href="https://bootstrap-zh.cn/docs/5.3/components/close-button">Bootstrap CloseButton</a>。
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
  title: `关闭按钮 - BootstrapVueTop v${data.docVersion}`,
  description: '一个通用的关闭按钮，用于关闭模态框和警示框等内容。'
});
</script>
