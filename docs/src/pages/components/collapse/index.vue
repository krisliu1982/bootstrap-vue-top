<template>
  <article class="docs-content">
    <h1>折叠 Collapse</h1>
    <p class="lead">使用少量类和我们的 JavaScript 插件，即可在整个项目中切换内容的可见性。</p>

    <p class="lead">我们对折叠没有提供扩展，其官方 API 可直接使用。了解更多请阅读 <a href="https://bs53.bootstrap-vue.top/components/collapse">Bootstrap Collapse</a>。</p>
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
  title: '折叠 Collapse - BootstrapVueTop v1.2',
  description: '使用少量类和我们的 JavaScript 插件，即可在整个项目中切换内容的可见性。'
});
</script>
