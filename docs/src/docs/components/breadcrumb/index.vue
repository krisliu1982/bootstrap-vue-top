<template>
  <article class="docs-content">
    <h1>{{ title }}</h1>
    <p class="lead">{{ description }}</p>
    <div class="docs-callout docs-callout-info">
      面包屑使用 <a href="https://bootstrap-zh.cn/docs/5.3/components/breadcrumb/">Bootstrap Breadcrumb</a> 样式，本组件库未对其提供额外的 Vue 封装。
      示例使用带有 Bootstrap 类名的 HTML，可直接放入 Vue 模板中使用。
    </div>

    <h2 id="basic-usage">基本用法<a class="anchor-link" href="#basic-usage" aria-label="基本用法"></a></h2>
    <p>
      在 <code>&lt;nav&gt;</code> 中使用带 <code>.breadcrumb</code> 类名的有序列表。为当前页面的 <code>.breadcrumb-item</code> 添加 <code>.active</code> 和
      <code>aria-current="page"</code>，其他层级可使用链接。 面包屑项目会换行，适合放置较长的路径。
    </p>
    <div class="docs-example"><BasicUsage /></div>
    <CodeWrapper :code="BasicUsageCode" />

    <h2 id="dividers">自定义分隔符<a class="anchor-link" href="#dividers" aria-label="自定义分隔符"></a></h2>
    <p>
      默认分隔符由 CSS 生成，可通过 <code>--bs-breadcrumb-divider</code> 自定义。以下分别使用大于号和空字符串，将分隔符改为
      <code>&gt;</code> 或将其隐藏。分隔符由 CSS 生成，不会被辅助技术当作导航文字读取；如需在文本中包含分隔符，可添加 <code>.visually-hidden</code> 说明。
    </p>
    <div class="docs-example"><Dividers /></div>
    <CodeWrapper :code="DividersCode" />

    <h2 id="api">样式参考<a class="anchor-link" href="#api" aria-label="样式参考"></a></h2>
    <div class="table-responsive">
      <table class="table">
        <thead>
          <tr>
            <th>类名或变量</th>
            <th>说明</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>.breadcrumb</code></td>
            <td>设置面包屑列表的布局、间距和背景等基础样式。</td>
          </tr>
          <tr>
            <td><code>.breadcrumb-item</code></td>
            <td>标记单个导航项，并在相邻项之间自动添加分隔符。</td>
          </tr>
          <tr>
            <td><code>.breadcrumb-item.active</code></td>
            <td>设置当前项的强调文字颜色，通常与 <code>aria-current="page"</code> 配合使用。</td>
          </tr>
          <tr>
            <td><code>--bs-breadcrumb-divider</code></td>
            <td>在面包屑容器上设置分隔符，例如 <code>--bs-breadcrumb-divider: '&gt;'</code>。</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p>
      更多样式和用法请阅读
      <a href="https://bootstrap-zh.cn/docs/5.3/components/breadcrumb/">Bootstrap Breadcrumb 官方文档</a>。
    </p>
    <DocsPager />
  </article>

  <nav v-scrollspy class="docs-toc" aria-label="本页目录">
    <ul>
      <li><a href="#basic-usage">基本用法</a></li>
      <li><a href="#dividers">自定义分隔符</a></li>
      <li><a href="#api">样式参考</a></li>
    </ul>
  </nav>
</template>

<script setup>
import BasicUsage from './basic-usage.vue';
import Dividers from './dividers.vue';
import BasicUsageCode from './basic-usage.vue?raw';
import DividersCode from './dividers.vue?raw';

import CodeWrapper from '@/components/CodeWrapper.vue';
import DocsPager from '@/components/DocsPager.vue';
import { useSeoMeta } from '@unhead/vue';
import data from '@/assets/data.js';

const title = '面包屑导航';
const description = '在导航层级中指示当前页面的位置，并通过 CSS 自动添加分隔符。';

useSeoMeta({
  title: `${title} - ${data.title}`,
  description
});
</script>
