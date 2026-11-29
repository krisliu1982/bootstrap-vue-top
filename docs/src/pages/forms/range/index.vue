<template>
  <article class="docs-content">
    <h1>Range 范围滑块</h1>
    <p class="lead">使用我们自定义的范围输入框，获得一致的跨浏览器样式和内置的自定义能力。了解更多请阅读 <a href="https://bs53.bootstrap-vue.top/forms/range" target="_blank">Bootstrap Range</a>。</p>

    <h2 id="example">示例<a class="anchor-link" href="#example" aria-label="示例"></a></h2>
    <p>我们对范围滑块没有提供扩展，其官方 API 可直接使用。</p>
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
