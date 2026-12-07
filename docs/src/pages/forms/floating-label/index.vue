<template>
  <article class="docs-content">
    <h1>浮动标签 FloatingLabel</h1>
    <p class="lead">创建简洁美观、浮动在输入框上方的表单标签。</p>
    <p class="lead">我们对浮动标签没有提供扩展，其官方 API 可直接使用。了解更多请阅读 <a href="https://bs53.bootstrap-vue.top/forms/floating-labels">Bootstrap FloatingLabel</a>。</p>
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
  title: '浮动标签 FloatingLabel - BootstrapVueTop v1.2',
  description: '创建简洁美观、浮动在输入框上方的表单标签。',
  ogTitle: '浮动标签 FloatingLabel - BootstrapVueTop v1.2',
  ogDescription: '创建简洁美观、浮动在输入框上方的表单标签。'
});
</script>
