<template>
  <article class="docs-content">
    <h1>表单布局 Layout</h1>
    <p class="lead">借助我们的表单布局选项，为表单赋予结构——从行内布局、水平布局到自定义网格实现，应有尽有。</p>

    <p class="lead">我们对表单布局没有提供扩展，其官方 API 可直接使用。了解更多请阅读 <a href="https://bs53.bootstrap-vue.top/forms/layout">Bootstrap Layout</a>。</p>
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

import { useSeoMeta } from '@unhead/vue';
useSeoMeta({
  title: '表单布局 Layout - BootstrapVueTop v1.2',
  description: '借助我们的表单布局选项，为表单赋予结构——从行内布局、水平布局到自定义网格实现，应有尽有。',
  ogTitle: '表单布局 Layout - BootstrapVueTop v1.2',
  ogDescription: '借助我们的表单布局选项，为表单赋予结构——从行内布局、水平布局到自定义网格实现，应有尽有。'
});
</script>
