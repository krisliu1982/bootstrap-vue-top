<template>
  <article class="docs-content">
    <h1>Progress 进度条</h1>
    <p class="lead">
      使用 Bootstrap 自定义进度条的文档和示例，包括对堆叠条形、动画背景和文本标签的支持。了解更多请阅读
      <a href="https://bs53.bootstrap-vue.top/components/progress" target="_blank">Bootstrap Progress</a>。
    </p>

    <h2 id="example">示例<a class="anchor-link" href="#example" aria-label="示例"></a></h2>
    <p>
      我们对进度条没有提供扩展，其官方 API 可直接使用。了解更多请阅读
      <a href="https://bs53.bootstrap-vue.top/components/progress" target="_blank">Bootstrap Progress</a>。
    </p>
    <div class="docs-example"><Example /></div>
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
