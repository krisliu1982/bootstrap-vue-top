<template>
  <article class="docs-content">
    <h1>{{ title }}</h1>
    <p class="lead">{{ description }}</p>
    <div class="docs-callout docs-callout-info">在页面右下角显示回到顶部按钮。页面向下滚动达到 <code>200px</code> 时按钮出现，点击图标即可返回顶部。</div>

    <h2 id="basic-usage">基础用法<a class="anchor-link" href="#basic-usage" aria-label="基础用法"></a></h2>
    <p>
      引入并使用 <code>BvBacktop</code>，无需绑定事件。页面滚动超过 <code>200px</code> 后，按钮淡入并固定在页面右下角；点击后，
      页面滚动位置会重置为顶部，按钮随即淡出。
    </p>
    <p>在当前页面继续向下滚动，查看固定于右下角的按钮，或点击下方按钮开始体验。</p>
    <p><button type="button" class="btn btn-outline-primary mt-3" @click="scrollToDemo">滚动到示例区域</button></p>
    <CodeWrapper :code="BasicUsageCode" />
    
    <h2 id="options">颜色与尺寸<a class="anchor-link" href="#options" aria-label="颜色与尺寸"></a></h2>
    <p>
      通过 <code>color</code> 设置图标颜色，支持 <code>primary | secondary | success | danger | warning | info | light | dark</code>，默认值为
      <code>primary</code>。通过 <code>size</code> 设置图标尺寸，支持 <code>sm | md | lg</code>，默认值为 <code>md</code>。
    </p>
    <div class="table-responsive">
      <table class="table">
        <thead>
          <tr>
            <th><code>size</code></th>
            <th>图标大小</th>
            <th>对应样式类</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>md</code>（默认值）</td>
            <td>中等</td>
            <td><code>.display-4</code></td>
          </tr>
          <tr>
            <td><code>sm</code></td>
            <td>小</td>
            <td><code>.display-6</code></td>
          </tr>
          <tr>
            <td><code>lg</code></td>
            <td>大</td>
            <td><code>.display-2</code></td>
          </tr>
        </tbody>
      </table>
    </div>
        <div class="docs-example"><ColorSize /></div>
    <CodeWrapper :code="ColorSizeCode" />
    <p>可在上方的示例中切换颜色和尺寸，查看按钮图标的变化。</p>

    <h2 id="api">API<a class="anchor-link" href="#api" aria-label="API"></a></h2>
    <div class="table-responsive">
      <table class="table">
        <thead>
          <tr>
            <th>属性</th>
            <th>类型</th>
            <th>默认值</th>
            <th>说明</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>color</code></td>
            <td><code>String</code></td>
            <td><code>'primary'</code></td>
            <td>图标颜色，使用 Bootstrap 的上下文文本颜色。</td>
          </tr>
          <tr>
            <td><code>size</code></td>
            <td><code>String</code></td>
            <td><code>'md'</code></td>
            <td>图标尺寸，可选 <code>sm</code>、<code>md</code>、<code>lg</code>。</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p>
      <code>BvBacktop</code> 使用固定定位，组件没有提供插槽或自定义事件。
    </p>
    <DocsPager />
  </article>

  <nav v-scrollspy class="docs-toc" aria-label="本页目录">
    <ul>
      <li><a href="#basic-usage">基础用法</a></li>
      <li><a href="#options">颜色与尺寸</a></li>
      <li><a href="#api">API</a></li>
    </ul>
  </nav>
</template>

<script setup>
import ColorSize from './color-size.vue';

import BasicUsageCode from './basic-usage.vue?raw';
import ColorSizeCode from './color-size.vue?raw';

import CodeWrapper from '@/components/CodeWrapper.vue';
import DocsPager from '@/components/DocsPager.vue';
import { useSeoMeta } from '@unhead/vue';
import data from '@/assets/data.js';

const title = '回到顶部';
const description = '使用固定在右下角的按钮，快速返回页面顶部。';

function scrollToDemo() {
  document.getElementById('basic-usage')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

useSeoMeta({
  title: `${title} - ${data.title}`,
  description
});
</script>
