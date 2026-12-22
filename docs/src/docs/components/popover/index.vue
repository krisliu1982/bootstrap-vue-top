<template>
  <article class="docs-content">
    <h1>弹出框</h1>
    <p class="lead">如何向站点中的任意元素添加 Bootstrap 弹出框（类似 iOS 中的弹出框）的文档和示例。</p>

    <p class="lead">
      我们仅为弹出框提供 <code>v-popover</code> 启用指令，其官方 API 可直接使用。以下是部分示例，了解更多请阅读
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
  description: '如何向站点中的任意元素添加 Bootstrap 弹出框（类似 iOS 中的弹出框）的文档和示例。'
});
</script>
