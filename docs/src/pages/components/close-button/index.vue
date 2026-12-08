<template>
  <article class="docs-content">
    <h1>关闭按钮 CloseButton</h1>
    <p class="lead">一个通用的关闭按钮，用于关闭模态框和警示框等内容。</p>

    <p class="lead">我们对关闭按钮没有提供扩展，其官方 API 可直接使用。了解更多请阅读 <a href="https://bs53.bootstrap-vue.top/components/close-button">Bootstrap CloseButton</a>。</p>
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
  title: '关闭按钮 CloseButton - BootstrapVueTop v1.2',
  description: '一个通用的关闭按钮，用于关闭模态框和警示框等内容。'
});
</script>
