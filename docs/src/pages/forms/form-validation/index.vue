<template>
  <article class="docs-content">
    <h1>FormValidation 表单校验</h1>
    <p class="lead">
      通过浏览器默认行为，或自定义样式与 JavaScript，利用 HTML5 表单校验为你的用户提供有价值且可操作的反馈。了解更多请阅读
      <a href="https://bs53.bootstrap-vue.top/forms/validation" target="_blank">Bootstrap FormValidation</a>。
    </p>

    <h2 id="example">示例<a class="anchor-link" href="#example" aria-label="示例"></a></h2>
    <p>我们对表单校验没有提供扩展，其官方 API 可直接使用。</p>
    <div class="docs-example">
      <Example />
    </div>
    <CodeWrapper :code="ExampleCode" />
    <DocsPager />
  </article>

  <nav class="docs-toc" aria-label="本页目录">
    <ul>
      <li><a href="#example">示例</a></li>
    </ul>
  </nav>
</template>

<script setup>
import Example from './example.vue';
import ExampleCode from './example.vue?raw';
</script>
