<template>
  <article class="docs-content">
    <h1>浮动标签</h1>
    <p class="lead">创建简洁美观、浮动在输入框上方的表单标签。</p>
    <p class="lead">我们对浮动标签没有提供扩展，其官方 API 可直接使用。以下是部分示例，了解更多请阅读 <a href="https://bootstrap-zh.cn/docs/5.3/forms/floating-labels">Bootstrap FloatingLabel</a>。</p>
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
  title: `浮动标签 - BootstrapVueTop v${data.docVersion}`,
  description: '创建简洁美观、浮动在输入框上方的表单标签。'
});
</script>
