<template>
  <article class="docs-content">
    <h1>范围滑块 Range</h1>
    <p class="lead">使用我们自定义的范围输入框，获得一致的跨浏览器样式和内置的自定义能力。</p>

    <p class="lead">我们对范围滑块没有提供扩展，其官方 API 可直接使用。了解更多请阅读 <a href="https://bs53.bootstrap-vue.top/forms/range">Bootstrap Range</a>。</p>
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
  title: '范围滑块 Range - BootstrapVueTop v1.2',
  description: '使用我们自定义的范围输入框，获得一致的跨浏览器样式和内置的自定义能力。',
  ogTitle: '范围滑块 Range - BootstrapVueTop v1.2',
  ogDescription: '使用我们自定义的范围输入框，获得一致的跨浏览器样式和内置的自定义能力。'
});
</script>
