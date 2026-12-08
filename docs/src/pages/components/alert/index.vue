<template>
  <article class="docs-content">
    <h1>警示框 Alert</h1>
    <p class="lead">使用少量灵活可用的警告消息，为典型的用户操作提供情境反馈。</p>
    <p class="lead">我们对警示框没有提供扩展，其官方 API 可直接使用。了解更多请阅读 <a href="https://bs53.bootstrap-vue.top/components/alerts">Bootstrap Alert</a>。</p>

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
  title: '警示框 Alert - BootstrapVueTop v1.2',
  description: '使用少量灵活可用的警告消息，为典型的用户操作提供情境反馈。'
});
</script>
