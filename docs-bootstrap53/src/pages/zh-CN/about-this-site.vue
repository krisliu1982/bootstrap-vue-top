<template>
  <article class="bd-content" data-pagefind-body>
    <h1>关于本站</h1>
    <p class="lead">本站是 Bootstrap 5.3 文档的非官方中文翻译版本，旨在帮助中文开发者阅读和使用 Bootstrap。</p>

    <h2 id="original">原作品<a class="anchor-link" href="#original" aria-label="原作品链接"></a></h2>
    <ul>
      <li><strong>作品名称</strong>：Bootstrap Documentation</li>
      <li><strong>原始来源</strong>：<a href="https://getbootstrap.com/docs/5.3/">https://getbootstrap.com/docs/5.3/</a></li>
      <li><strong>原文档许可证</strong>：<a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a></li>
    </ul>
    <h2 id="translation">本翻译作品<a class="anchor-link" href="#translation" aria-label="本翻译作品链接"></a></h2>
    <ul>
      <li><strong>许可证</strong>：本中文翻译同样采用 <a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a> 许可证。</li>
      <li><strong>修改说明</strong>：本站内容为英文原版文档的中文翻译，对原文进行了语言转换，技术内容未作实质性改动。</li>
      <li><strong>免责声明</strong>：本站为非官方翻译，内容仅供参考。如与 Bootstrap 官方英文文档 存在差异，以官方英文原版为准。本站不对因使用本站内容而产生的任何问题承担责任。</li>
    </ul>
    <DocsPager />
  </article>

  <nav class="bd-toc" aria-label="本页目录">
    <h6>本页目录</h6>
    <ul>
      <li><a href="#original">原作品</a></li>
      <li><a href="#translation">本翻译作品</a></li>
    </ul>
  </nav>
</template>

<script setup>
import { usePage } from '@/components/use-page.js';
usePage();
</script>
