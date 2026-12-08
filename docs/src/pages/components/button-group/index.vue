<template>
  <article class="docs-content">
    <h1>按钮组 ButtonGroup</h1>
    <p class="lead">将一系列按钮组合在同一行中，或将它们堆叠成一列。</p>

    <p class="lead">我们对按钮组没有提供扩展，其官方 API 可直接使用。了解更多请阅读 <a href="https://bs53.bootstrap-vue.top/components/button-group">Bootstrap ButtonGroup</a>。</p>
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
  title: '按钮组 ButtonGroup - BootstrapVueTop v1.2',
  description: '将一系列按钮组合在同一行中，或将它们堆叠成一列。'
});
</script>
