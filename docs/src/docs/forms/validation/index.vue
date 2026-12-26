<template>
  <article class="docs-content">
    <h1>{{ title }}</h1>
    <p class="lead">{{ description }}</p>

    <div class="docs-callout docs-callout-info">
      <a href="https://bootstrap-zh.cn/docs/5.3/forms/validation/">Bootstrap 表单验证</a> 适合简单的输入检查。对于更灵活的规则，可以使用
      <a href="https://zod.dev/" target="_blank" rel="noopener noreferrer">Zod</a> 验证工具。
    </div>

    <p>下面的示例使用 <code>zod</code> 定义验证规则，在字段变更时验证单个字段，并在提交时显示所有错误。先需安装它。</p>
    <CodeWrapper code="npm i zod" lang="shell" />

    <h2 id="basic-usage">基础用法<a class="anchor-link" aria-label="Link to this section: 基础用法" href="#basic-usage"> </a></h2>
    <p>
      使用 <code>.is-invalid</code>
      样式类指示无效表单字段，使用 <code>.invalid-feedback</code> 样式类显示错误信息。<strong>注意</strong>：<code>.invalid-feedback</code>
      元素应紧跟具有 <code>.is-invalid</code> 类的元素，以便正确显示。
    </p>
    <div class="docs-example">
      <BasicUsage />
    </div>
    <CodeWrapper :code="BasicUsageCode" />

    <h2 id="complex-form">复杂表单<a class="anchor-link" aria-label="复杂表单" href="#complex-form"> </a></h2>
    <div class="docs-example">
      <ComplexForm />
    </div>
    <CodeWrapper :code="ComplexFormCode" />

    <DocsPager />
  </article>

  <nav v-scrollspy class="docs-toc" aria-label="本页目录">
    <ul>
      <li><a href="#basic-usage">基础用法</a></li>
      <li><a href="#complex-form">复杂表单</a></li>
    </ul>
  </nav>
</template>

<script setup>
const title = '表单验证';
const description = '浏览器原生提供的多行输入框，用于大量文本输入。';

import BasicUsage from './basic-usage.vue';
import ComplexForm from './complex-form.vue';

import BasicUsageCode from './basic-usage.vue?raw';
import ComplexFormCode from './complex-form.vue?raw';

import CodeWrapper from '@/components/CodeWrapper.vue';
import DocsPager from '@/components/DocsPager.vue';
import { useSeoMeta } from '@unhead/vue';
import data from '@/assets/data.js';
useSeoMeta({
  title: `${title} - ${data.title}`,
  description: description
});
</script>
