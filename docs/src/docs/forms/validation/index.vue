<template>
  <article class="docs-content">
    <h1>表单校验</h1>
    <p class="lead">通过浏览器默认行为，或自定义样式与 JavaScript，利用 HTML5 表单校验为你的用户提供有价值且可操作的反馈。</p>

    <p class="lead">
      我们对表单校验没有提供扩展，其官方 API 可直接使用。以下是部分示例，了解更多请阅读
      <a href="https://bootstrap-zh.cn/docs/5.3/forms/validation">Bootstrap Validation</a>。
    </p>

    <p>
      尽管 Bootstrap 提供浏览器原生的校验方式。但对于更为灵活的校验场景很难满足其要求，我们这里给出一种参考方案处理更为灵活的场景。可以使用
      <a href="https://github.com/jquense/yup" target="_blank" rel="noopener noreferrer">yup</a> 或
      <a href="https://zod.dev/" target="_blank" rel="noopener noreferrer">zod</a> 校验工具来处理复杂校验的场景。
    </p>
    <p>这里我们选用 <code>yup</code> 校验工具和 <code>es-toolkit</code> 工具库来演示表单验证。先需安装它们。</p>
    <CodeWrapper code="npm i yup es-toolkit" lang="shell" />

    <h2 id="validation-form">表单校验<a class="anchor-link" aria-label="Link to this section: 表单校验" href="#validation-form"> </a></h2>
    <p>
      使用 <code>.is-invalid</code> 样式类指示无效表单字段，使用 <code>.invalid-feedback</code> 样式类用于错误信息反馈。<strong>注意</strong>:
      <code>.invalid-feedback</code> 元素在 <code>.is-invalid</code> 元素下方。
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
