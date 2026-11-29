<template>
  <article class="docs-content">
    <h1>Select 选择框</h1>
    <p class="lead">使用自定义 CSS 定制原生 `&lt;select&gt;`，改变元素的初始外观。了解更多请阅读 <a href="https://bs53.bootstrap-vue.top/forms/select" target="_blank">Bootstrap Select</a>。</p>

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
