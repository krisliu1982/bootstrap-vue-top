<template>
  <article class="docs-content">
    <h1>{{ title }}</h1>
    <p class="lead">{{ description }}</p>
    <div class="docs-callout docs-callout-info">
      徽章使用 <a href="https://bootstrap-zh.cn/docs/5.3/components/badge/">Bootstrap Badge</a> 样式，本组件库未对其提供额外的 Vue 封装。 示例为带有 Bootstrap
      样式的 HTML；在 Vue 单文件组件中把标记放入 <code>&lt;template&gt;</code> 并使用这些类名即可。
    </div>

    <h2 id="headings">标题中的徽章<a class="anchor-link" href="#headings" aria-label="标题中的徽章"></a></h2>
    <p>将徽章放入标题中，可用于标记新内容。徽章默认与所在标题的基准字号一致，建议搭配 <code>.text-bg-*</code> 选择与标题背景有足够对比度的颜色。</p>
    <div class="docs-example"><Headings /></div>
    <CodeWrapper :code="HeadingsCode" />

    <h2 id="buttons">按钮中的徽章<a class="anchor-link" href="#buttons" aria-label="按钮中的徽章"></a></h2>
    <p>将徽章放在按钮内部，可用于显示通知或计数，例如未读消息数量。</p>
    <div class="docs-example"><Buttons /></div>
    <CodeWrapper :code="ButtonsCode" />

    <h2 id="positioned">定位徽章<a class="anchor-link" href="#positioned" aria-label="定位徽章"></a></h2>
    <p>
      为按钮添加 <code>.position-relative</code>，将徽章设为 <code>.position-absolute</code>，配合位置与平移工具类，即可把它放在按钮的右上角。 可使用
      <code>.visually-hidden</code> 为计数或状态提供辅助技术可读的说明。
    </p>
    <div class="docs-example"><Positioned /></div>
    <CodeWrapper :code="PositionedCode" />

    <h2 id="background-colors">背景颜色<a class="anchor-link" href="#background-colors" aria-label="背景颜色"></a></h2>
    <p>
      使用 <code>.text-bg-{context}</code> 设置徽章的前景色和背景色，使文字与背景具有足够的对比度。支持
      <code>primary | secondary | success | danger | warning | info | light | dark</code>。
    </p>
    <div class="docs-example"><BackgroundColors /></div>
    <CodeWrapper :code="BackgroundColorsCode" />

    <h2 id="pill-badges">胶丸徽章<a class="anchor-link" href="#pill-badges" aria-label="胶丸徽章"></a></h2>
    <p>为徽章添加 <code>.rounded-pill</code>，可获得更圆润的两端，适合显示较短的文字或数字。</p>
    <div class="docs-example"><PillBadges /></div>
    <CodeWrapper :code="PillBadgesCode" />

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
            <td><code>.badge</code></td>
            <td>设置徽章的基础样式，如内边距、圆角、字号和字重。</td>
          </tr>
          <tr>
            <td><code>.text-bg-{context}</code></td>
            <td>设置徽章的文字颜色和背景色。</td>
          </tr>
          <tr>
            <td><code>.rounded-pill</code></td>
            <td>将徽章改为胶丸形状。</td>
          </tr>
          <tr>
            <td><code>.position-absolute</code></td>
            <td>配合定位工具类，将徽章放置在容器中的指定位置。</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p>
      更多样式和用法请阅读
      <a href="https://bootstrap-zh.cn/docs/5.3/components/badge/">Bootstrap Badge 官方文档</a>。
    </p>
    <DocsPager />
  </article>

  <nav v-scrollspy class="docs-toc" aria-label="本页目录">
    <ul>
      <li><a href="#headings">标题中的徽章</a></li>
      <li><a href="#buttons">按钮中的徽章</a></li>
      <li><a href="#positioned">定位徽章</a></li>
      <li><a href="#background-colors">背景颜色</a></li>
      <li><a href="#pill-badges">胶丸徽章</a></li>
      <li><a href="#api">样式参考</a></li>
    </ul>
  </nav>
</template>

<script setup>
import BackgroundColors from './background-colors.vue';
import Buttons from './buttons.vue';
import Headings from './headings.vue';
import PillBadges from './pill-badges.vue';
import Positioned from './positioned.vue';

import BackgroundColorsCode from './background-colors.vue?raw';
import ButtonsCode from './buttons.vue?raw';
import HeadingsCode from './headings.vue?raw';
import PillBadgesCode from './pill-badges.vue?raw';
import PositionedCode from './positioned.vue?raw';

import CodeWrapper from '@/components/CodeWrapper.vue';
import DocsPager from '@/components/DocsPager.vue';
import { useSeoMeta } from '@unhead/vue';
import data from '@/assets/data.js';

const title = '徽章';
const description = '将小型徽章添加到标题、按钮或其他元素中，用于计数、状态标记和界面提示。';

useSeoMeta({
  title: `${title} - ${data.title}`,
  description
});
</script>
