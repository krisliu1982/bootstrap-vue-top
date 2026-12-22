<template>
  <article class="docs-content">
    <h1>范围滑块</h1>
    <p class="lead">使用我们自定义的范围输入框，获得一致的跨浏览器样式和内置的自定义能力。</p>

    <p class="lead">
      我们对范围滑块没有提供扩展，其官方 API 可直接使用。以下是部分示例，了解更多请阅读
      <a href="https://bootstrap-zh.cn/docs/5.3/forms/range">Bootstrap Range</a>。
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
  title: `范围滑块 - BootstrapVueTop v${data.docVersion}`,
  description: '使用我们自定义的范围输入框，获得一致的跨浏览器样式和内置的自定义能力。'
});
</script>
