<template>
  <article class="docs-content">
    <h1>FloatingLabel 浮动标签</h1>
    <p class="lead">创建简洁美观、浮动在输入框上方的表单标签。了解更多请阅读 <a href="https://bs53.bootstrap-vue.top/forms/floating-labels" target="_blank">Bootstrap FloatingLabel</a>。</p>

    <h2 id="example">示例<a class="anchor-link" href="#example" aria-label="示例"></a></h2>
    <p>我们对浮动标签没有提供扩展，其官方 API 可直接使用。</p>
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
