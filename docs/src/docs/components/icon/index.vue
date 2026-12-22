<template>
  <article class="docs-content">
    <h1>图标</h1>
    <p class="lead">Bootstrap Icons 是一个不断丰富的 SVG 图标库。就像 Bootstrap 一样，我们的图标集基于 MIT 许可，向所有人开放。</p>

    <h2 id="usage">如何使用<a class="anchor-link" href="#basic-usage" aria-label="如何使用"></a></h2>
    <p>使用 unplugin-icons 方式按需打包，只有你实际用到的图标才会进入最终构建产物，适合大多数 Vite 项目。</p>
    <ol class="ps-3">
      <li>
        <p><strong>安装依赖</strong></p>
        <CodeWrapper code="npm i -D unplugin-icons unplugin-vue-components @iconify-json/bi" lang="shell" />
      </li>
      <li>
        <p>
          <strong>配置 <code>vite.config.js</code></strong>
        </p>
        <CodeWrapper :code="ViteConfigJSCode" lang="javascript" />
      </li>
      <li>
        <p>
          <strong>在 CSS 中添加 <code>.bi</code> 样式类</strong>
        </p>
        <CodeWrapper
          code=".bi {
  width: 1em;
  height: 1em;
  line-height: 1;
  display: inline-block;
  vertical-align: -0.125em;
  fill: currentColor;
}"
          lang="css"
        />
      </li>
      <li>
        <p><strong>在模板中使用</strong></p>
        <div class="docs-example">
          <Usage />
        </div>
        <CodeWrapper :code="UsageCode" />
        <p class="lead">
          以上是部分图标，更多图标请阅读 <a href="https://icons.getbootstrap.com/" target="_blank" rel="noopener noreferrer">Bootstrap Icons</a>。
        </p>
      </li>
    </ol>

    <DocsPager />
  </article>

  <nav v-scrollspy class="docs-toc" aria-label="本页目录">
    <ul>
      <li><a href="#usage">如何使用</a></li>
    </ul>
  </nav>
</template>

<script setup>
import ViteConfigJSCode from './vite.config.js?raw';

import Usage from './usage.vue';
import UsageCode from './usage.vue?raw';

import CodeWrapper from '@/components/CodeWrapper.vue';
import DocsPager from '@/components/DocsPager.vue';
import { useSeoMeta } from '@unhead/vue';
import data from '@/assets/data.js';
useSeoMeta({
  title: `图标 - BootstrapVueTop v${data.docVersion}`,
  description: 'Bootstrap Icons 是一个不断丰富的 SVG 图标库。就像 Bootstrap 一样，我们的图标集基于 MIT 许可，向所有人开放。'
});
</script>
