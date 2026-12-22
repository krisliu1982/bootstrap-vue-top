<template>
  <article class="docs-content">
    <h1>下拉菜单</h1>
    <p class="lead">使用 Bootstrap 下拉菜单插件切换上下文浮层，以显示链接列表等内容。</p>

    <p class="lead">
      我们对下拉菜单没有提供扩展，其官方 API 可直接使用。以下是部分示例，了解更多请阅读
      <a href="https://bootstrap-zh.cn/docs/5.3/components/dropdowns">Bootstrap Dropdown</a>。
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
  title: `下拉菜单 - BootstrapVueTop v${data.docVersion}`,
  description: '使用 Bootstrap 下拉菜单插件切换上下文浮层，以显示链接列表等内容。'
});
</script>
