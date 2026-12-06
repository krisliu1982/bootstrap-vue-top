<template>
  <article class="docs-content">
    <h1>ButtonGroup 按钮组</h1>
    <p class="lead">将一系列按钮组合在同一行中，或将它们堆叠成一列。了解更多请阅读 <a href="https://bs53.bootstrap-vue.top/components/button-group">Bootstrap ButtonGroup</a>。</p>

    <h2 id="example">示例<a class="anchor-link" href="#example" aria-label="示例"></a></h2>
    <p>我们对按钮组没有提供扩展，其官方 API 可直接使用。</p>
    <div class="docs-example">
      <Example />
    </div>
    <CodeWrapper :code="ExampleCode" />
    <DocsPager />
  </article>

  <nav v-scrollspy class="docs-toc" aria-label="本页目录">
    <ul>
      <li><a href="#example">示例</a></li>
    </ul>
  </nav>
</template>

<script setup>
import Example from './example.vue';
import ExampleCode from './example.vue?raw';
</script>
