<template>
  <article class="docs-content">
    <h1>{{ title }}</h1>
    <p class="lead">{{ description }}</p>
    <div class="docs-callout docs-callout-info">
      列表组使用 <a href="https://bootstrap-zh.cn/docs/5.3/components/list-group/">Bootstrap List group</a> 样式，本组件库未对其提供额外的 Vue 封装。 示例使用带
      Bootstrap 类名的 HTML，可直接放入 Vue 模板；列表项的行为由所用元素及自行绑定的交互决定。
    </div>

    <h2 id="basic-usage">基础用法<a class="anchor-link" href="#basic-usage" aria-label="基础用法"></a></h2>
    <p>
      在 <code>.list-group</code> 容器中放置若干 <code>.list-group-item</code>，即可创建纵向列表，相邻项之间以边框分隔。 默认列表组会占满父容器的宽度，下例使用
      <code>18rem</code> 的宽度便于展示；可按需要调整或使用工具类。
    </p>
    <div class="docs-example"><BasicUsage /></div>
    <CodeWrapper :code="BasicUsageCode" />

    <h2 id="links-and-buttons">链接与按钮<a class="anchor-link" href="#links-and-buttons" aria-label="链接与按钮"></a></h2>
    <p>
      使用 <code>&lt;a&gt;</code> 或 <code>&lt;button&gt;</code> 作为交互项，并附加 <code>.list-group-item-action</code>，使其在悬停、聚焦时显示反馈。
      当前项使用 <code>.active</code> 和 <code>aria-current="true"</code>。禁用链接需同时使用 <code>.disabled</code> 和 <code>aria-disabled="true"</code>；
      原生按钮则使用 <code>disabled</code> 属性。下例链接仅用于展示交互样式，点击时阻止默认跳转，不会真正导航。
    </p>
    <div class="docs-example"><LinksAndButtons /></div>
    <CodeWrapper :code="LinksAndButtonsCode" />

    <h2 id="with-badges">配合徽章<a class="anchor-link" href="#with-badges" aria-label="配合徽章"></a></h2>
    <p>
      使用 <code>.d-flex</code> 将列表项设为弹性布局，再用 <code>.justify-content-between.align-items-center</code> 将标签和计数分列两端。 徽章使用
      <code>.text-bg-*</code> 设置对比清楚的前景色和背景色，并使用圆角样式显示计数。
    </p>
    <div class="docs-example"><WithBadges /></div>
    <CodeWrapper :code="WithBadgesCode" />

    <h2 id="numbered">编号列表<a class="anchor-link" href="#numbered" aria-label="编号列表"></a></h2>
    <p>
      在有序列表的 <code>.list-group</code> 上添加 <code>.list-group-numbered</code>，可通过 CSS 计数器生成编号。每个 <code>&lt;li&gt;</code> 添加
      <code>.list-group-item</code>，可在内容中组合标题和说明文字。示例用 <code>.d-flex</code> 排布文本和徽章，并为文本区域添加
      <code>.me-auto</code>，让它占据余下空间。
    </p>
    <div class="docs-example"><Numbered /></div>
    <CodeWrapper :code="NumberedCode" />

    <h2 id="horizontal">横排<a class="anchor-link" href="#horizontal" aria-label="横排"></a></h2>
    <p>
      使用 <code>.list-group-horizontal</code> 可将列表项横向排列，边框也相应变为项与项之间的竖线。还可根据视口调整方向，例如下例的
      <code>.list-group-horizontal-md</code>：小屏纵向显示，达到 <code>md</code> 断点后横向显示。调整浏览器宽度可查看效果。
    </p>
    <div class="docs-example"><Horizontal /></div>
    <CodeWrapper :code="HorizontalCode" />

    <h2 id="contextual-classes">上下文颜色<a class="anchor-link" href="#contextual-classes" aria-label="上下文颜色"></a></h2>
    <p>
      为列表项添加 <code>.list-group-item-{context}</code>，可设置该项的背景、文字和边框颜色。支持
      <code>primary | secondary | success | danger | warning | info | light | dark</code> 八种颜色。示例同时使用
      <code>.list-group-item-action</code>，为项添加交互反馈；这些项只使用普通 <code>&lt;li&gt;</code> 元素，自身不执行操作。
    </p>
    <div class="docs-example"><ContextualClasses /></div>
    <CodeWrapper :code="ContextualClassesCode" />

    <h2 id="flush">无边框列表<a class="anchor-link" href="#flush" aria-label="无边框列表"></a></h2>
    <p>
      添加
      <code>.list-group-flush</code> 可移除列表组外侧边框、首尾项的上下边框和圆角，仅保留各项之间的分隔线。它适用于需要与容器边缘贴合的场合，例如下方卡片内部。
    </p>
    <div class="docs-example"><Flush /></div>
    <CodeWrapper :code="FlushCode" />

    <h2 id="checkboxes">复选框列表<a class="anchor-link" href="#checkboxes" aria-label="复选框列表"></a></h2>
    <p>
      可在列表项内放入 Bootstrap 的 <code>.form-check</code> 和 <code>.form-check-input</code>。本例使用
      <code>&lt;label&gt;</code> 包住整个列表项，让文字和复选框都可点击；用 <code>v-model</code> 绑定各项的选中状态。这里使用
      <code>.mb-0</code> 去除复选框标签的默认下边距，选中变化由 Vue 管理。
    </p>
    <div class="docs-example"><Checkboxes /></div>
    <CodeWrapper :code="CheckboxesCode" />

    <h2 id="api">样式参考<a class="anchor-link" href="#api" aria-label="样式参考"></a></h2>
    <div class="table-responsive">
      <table class="table">
        <thead>
          <tr>
            <th>类名</th>
            <th>说明</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>.list-group</code></td>
            <td>创建纵向列表组容器并设置边框圆角。</td>
          </tr>
          <tr>
            <td><code>.list-group-item</code></td>
            <td>设置单个列表项的内边距、背景和边框。</td>
          </tr>
          <tr>
            <td><code>.list-group-item-action</code></td>
            <td>为可交互的链接或按钮项添加宽度、文字对齐和悬停、聚焦状态；也可搭配 <code>.active</code>。</td>
          </tr>
          <tr>
            <td><code>.list-group-numbered</code></td>
            <td>为有序列表添加自动编号。</td>
          </tr>
          <tr>
            <td><code>.list-group-horizontal*</code></td>
            <td>将列表项横向排列，可追加断点后缀，如 <code>-md</code>。</td>
          </tr>
          <tr>
            <td><code>.list-group-item-{context}</code></td>
            <td>为列表项设置相应的上下文内容颜色，配合 <code>.list-group-item-action</code> 仍保留交互状态。</td>
          </tr>
          <tr>
            <td><code>.list-group-flush</code></td>
            <td>移除列表组的外框和圆角，让列表与外部容器贴合。</td>
          </tr>
          <tr>
            <td><code>--bs-list-group-*</code></td>
            <td>通过 CSS 变量自定义列表组和列表项的间距、配色、边框等局部样式。</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p>
      更多样式与用法请阅读
      <a href="https://bootstrap-zh.cn/docs/5.3/components/list-group/">Bootstrap List group 官方文档</a>。
    </p>
    <DocsPager />
  </article>

  <nav v-scrollspy class="docs-toc" aria-label="本页目录">
    <ul>
      <li><a href="#basic-usage">基础用法</a></li>
      <li><a href="#links-and-buttons">链接与按钮</a></li>
      <li><a href="#with-badges">配合徽章</a></li>
      <li><a href="#numbered">编号列表</a></li>
      <li><a href="#horizontal">横排</a></li>
      <li><a href="#contextual-classes">上下文颜色</a></li>
      <li><a href="#flush">无边框列表</a></li>
      <li><a href="#checkboxes">复选框列表</a></li>
      <li><a href="#api">样式参考</a></li>
    </ul>
  </nav>
</template>

<script setup>
import BasicUsage from './basic-usage.vue';
import Checkboxes from './checkboxes.vue';
import ContextualClasses from './contextual-classes.vue';
import Flush from './flush.vue';
import Horizontal from './horizontal.vue';
import LinksAndButtons from './links-and-buttons.vue';
import Numbered from './numbered.vue';
import WithBadges from './with-badges.vue';

import BasicUsageCode from './basic-usage.vue?raw';
import CheckboxesCode from './checkboxes.vue?raw';
import ContextualClassesCode from './contextual-classes.vue?raw';
import FlushCode from './flush.vue?raw';
import HorizontalCode from './horizontal.vue?raw';
import LinksAndButtonsCode from './links-and-buttons.vue?raw';
import NumberedCode from './numbered.vue?raw';
import WithBadgesCode from './with-badges.vue?raw';

import CodeWrapper from '@/components/CodeWrapper.vue';
import DocsPager from '@/components/DocsPager.vue';
import { useSeoMeta } from '@unhead/vue';
import data from '@/assets/data.js';

const title = '列表组';
const description = '使用灵活可扩展的 Bootstrap 列表组展示内容、链接和按钮，支持徽章、编号、横排和多选列表。';

useSeoMeta({
  title: `${title} - ${data.title}`,
  description
});
</script>
