<template>
  <article class="docs-content">
    <h1>卡片 Card</h1>
    <p class="lead">Bootstrap 的卡片提供了一个灵活且可扩展的内容容器，并带有多种变体和选项。</p>

    <p class="lead">我们对卡片没有提供扩展，其官方 API 可直接使用。了解更多请阅读 <a href="https://bs53.bootstrap-vue.top/components/card">Bootstrap Card</a>。</p>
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
  title: '卡片 Card - BootstrapVueTop v1.2',
  description: 'Bootstrap 的卡片提供了一个灵活且可扩展的内容容器，并带有多种变体和选项。'
});
</script>
