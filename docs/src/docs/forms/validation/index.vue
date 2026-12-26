<template>
  <article class="docs-content">
    <h1>表单校验</h1>
    <p class="lead">通过浏览器默认行为，或自定义样式与 JavaScript，利用 HTML5 表单校验为你的用户提供有价值且可操作的反馈。</p>

    <p class="lead">
      我们对表单校验没有提供扩展，其官方 API 可直接使用。以下是部分示例，了解更多请阅读
      <a href="https://bootstrap-zh.cn/docs/5.3/forms/validation">Bootstrap Validation</a>。
    </p>

    <p>
      Bootstrap 原生校验适合简单的输入检查。对于更灵活的规则，可以使用
      <a href="https://github.com/jquense/yup" target="_blank" rel="noopener noreferrer">yup</a> 或
      <a href="https://zod.dev/" target="_blank" rel="noopener noreferrer">Zod</a> 校验工具。
    </p>
    <p>下面的完整表单示例使用 <code>zod</code> 定义校验规则，在字段变更时校验单个字段，并在提交时显示所有错误。先需安装它。</p>
    <CodeWrapper code="npm i zod" lang="shell" />

    <h2 id="validation-form">表单校验<a class="anchor-link" aria-label="Link to this section: 表单校验" href="#validation-form"> </a></h2>
    <p>
      使用 <code>schema.safeParse()</code> 校验数据，并从 <code>error.issues</code> 中记录字段路径和错误消息。使用 <code>.is-invalid</code>
      样式类指示无效表单字段，使用 <code>.invalid-feedback</code> 样式类显示错误信息。<strong>注意</strong>：<code>.invalid-feedback</code>
      元素应紧跟具有 <code>.is-invalid</code> 类的元素，以便正确显示。数字输入框通过 <code>v-model.number</code> 绑定为数字，避免被当作字符串校验。
    </p>
    <div class="docs-example">
      <ValidationForm />
    </div>
    <CodeWrapper :code="ValidationFormCode" />

    <h2 id="validation-field">表单项校验<a class="anchor-link" aria-label="表单项校验" href="#validation-field"> </a></h2>
    <p>为了解决边框圆角的问题，输入组需要添加一个额外的 <code>.has-validation</code> 类。</p>
    <div class="docs-example">
      <ValidationField />
    </div>
    <CodeWrapper :code="ValidationFieldCode" />

    <DocsPager />
  </article>

  <nav v-scrollspy class="docs-toc" aria-label="本页目录">
    <ul>
      <li><a href="#validation-form">表单校验</a></li>
      <li><a href="#validation-field">表单项校验</a></li>
    </ul>
  </nav>
</template>

<script setup>
import ValidationField from './validation-field.vue';
import ValidationForm from './validation-form.vue';

import ValidationFieldCode from './validation-field.vue?raw';
import ValidationFormCode from './validation-form.vue?raw';

import CodeWrapper from '@/components/CodeWrapper.vue';
import DocsPager from '@/components/DocsPager.vue';
import { useSeoMeta } from '@unhead/vue';
import data from '@/assets/data.js';
useSeoMeta({
  title: `表单校验 - BootstrapVueTop v${data.docVersion}`,
  description: '通过浏览器默认行为，或自定义样式与 JavaScript，利用 HTML5 表单校验为你的用户提供有价值且可操作的反馈。'
});
</script>
