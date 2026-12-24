<template>
  <article class="docs-content">
    <h1>弹出框</h1>
    <p class="lead">使用基于 Bootstrap 样式、由 Floating UI 定位的 Vue 弹出框组件，或使用 Bootstrap JS 指令。</p>

    <p class="lead">
      <code>BvPopover</code> 不依赖 Bootstrap JavaScript；<code>v-popover</code> 指令仍使用 Bootstrap JS。了解更多样式选项请阅读
      <a href="https://bootstrap-zh.cn/docs/5.3/components/popovers">Bootstrap Popovers</a>。
    </p>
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
  title: `弹出框 - BootstrapVueTop v${data.docVersion}`,
  description: '使用基于 Bootstrap 样式、由 Floating UI 定位的 Vue 弹出框组件，或使用 Bootstrap JS 指令。'
});
</script>
