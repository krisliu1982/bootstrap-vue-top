<template>
  <article class="docs-content">
    <h1>文字提示</h1>
    <p class="lead">使用基于 Bootstrap 样式、由 Floating UI 定位的 Vue 文字提示组件，不依赖 Bootstrap JavaScript。</p>
    <p>了解更多样式选项请阅读 <a href="https://bootstrap-zh.cn/docs/5.3/components/tooltips">Bootstrap Tooltips</a>。</p>
    <p>组件不会生成触发按钮；外层触发区域可通过键盘聚焦，默认插槽用于触发内容，<code>#content</code> 插槽可自定义提示内容。</p>
    <div class="docs-example"><Example /></div>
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
  title: `文字提示 - BootstrapVueTop v${data.docVersion}`,
  description: '使用基于 Bootstrap 样式、由 Floating UI 定位的 Vue 文字提示组件，或使用 Bootstrap JS 指令。'
});
</script>
