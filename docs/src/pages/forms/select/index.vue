<template>
  <article class="docs-content">
    <h1>选择框 Select</h1>
    <p class="lead">使用自定义 CSS 定制原生 `&lt;select&gt;`，改变元素的初始外观。</p>

    <p class="lead">我们对选择框没有提供扩展，其官方 API 可直接使用。了解更多请阅读 <a href="https://bs53.bootstrap-vue.top/forms/select">Bootstrap Select</a>。</p>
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
  title: '选择框 Select - BootstrapVueTop v1.2',
  description: '使用自定义 CSS 定制原生 `&lt;select&gt;`，改变元素的初始外观。',
  ogTitle: '选择框 Select - BootstrapVueTop v1.2',
  ogDescription: '使用自定义 CSS 定制原生 `&lt;select&gt;`，改变元素的初始外观。'
});
</script>
