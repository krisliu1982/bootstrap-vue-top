<template>
  <article class="docs-content">
    <h1>输入框组</h1>
    <p class="lead">通过在文本输入框、自定义选择框和自定义文件输入框的任意一侧添加文本、按钮或按钮组，轻松扩展表单控件。</p>

    <p class="lead">我们对输入框组没有提供扩展，其官方 API 可直接使用。以下是部分示例，了解更多请阅读 <a href="https://bootstrap-zh.cn/docs/5.3/forms/input-group">Bootstrap InputGroup</a>。</p>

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
  title: `输入框组 - BootstrapVueTop v${data.docVersion}`,
  description: '通过在文本输入框、自定义选择框和自定义文件输入框的任意一侧添加文本、按钮或按钮组，轻松扩展表单控件。'
});
</script>
