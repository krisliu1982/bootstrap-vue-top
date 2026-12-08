<template>
  <article class="docs-content">
    <h1>面包屑导航 Breadcrumb</h1>
    <p class="lead">在导航层级中指示当前页面的位置，并通过 CSS 自动添加分隔符。</p>

    <p class="lead">我们对面包屑导航没有提供扩展，其官方 API 可直接使用。了解更多请阅读 <a href="https://bs53.bootstrap-vue.top/components/breadcrumb">Bootstrap Breadcrumb</a>。</p>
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
  title: '面包屑导航 Breadcrumb - BootstrapVueTop v1.2',
  description: '在导航层级中指示当前页面的位置，并通过 CSS 自动添加分隔符。'
});
</script>
