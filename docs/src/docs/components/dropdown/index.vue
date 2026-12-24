<template>
  <article class="docs-content">
    <h1>下拉菜单</h1>
    <p class="lead">使用基于 Bootstrap 样式和 Floating UI 定位的 Vue 下拉菜单显示链接或操作列表。</p>

    <p class="lead">
      <code>BvDropdown</code> 使用 Bootstrap 下拉菜单样式，并通过 Floating UI 定位，无需 Bootstrap JavaScript。以下也包含 Bootstrap 原生用法示例，了解更多请阅读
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
  description: '使用基于 Bootstrap 样式和 Floating UI 定位的 Vue 下拉菜单显示链接或操作列表。'
});
</script>
