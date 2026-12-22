<template>
  <article class="docs-content">
    <h1>警示框</h1>
    <p class="lead">使用少量灵活可用的警告消息，为典型的用户操作提供情境反馈。</p>
    <p class="lead">
      我们对警示框没有提供扩展，其官方 API 可直接使用。以下是部分示例，了解更多请阅读
      <a href="https://bootstrap-zh.cn/docs/5.3/components/alerts">Bootstrap Alert</a>。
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
  title: `警示框 - BootstrapVueTop v${data.docVersion}`,
  description: '使用少量灵活可用的警告消息，为典型的用户操作提供情境反馈。'
});
</script>
