<template>
  <article class="docs-content">
    <h1>FormLayout 表单布局</h1>
    <p class="lead">
      借助我们的表单布局选项，为表单赋予结构——从行内布局、水平布局到自定义网格实现，应有尽有。了解更多请阅读
      <a href="https://bs53.bootstrap-vue.top/forms/layout" target="_blank">Bootstrap FormLayout</a>。
    </p>

    <h2 id="example">示例<a class="anchor-link" href="#example" aria-label="示例"></a></h2>
    <p>我们对警示框没有提供扩展，其官方 API 可直接使用。</p>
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
