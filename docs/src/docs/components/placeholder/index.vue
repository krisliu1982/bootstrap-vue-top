<template>
  <article class="docs-content">
    <h1>{{ title }}</h1>
    <p class="lead">{{ description }}</p>
    <div class="docs-callout docs-callout-info">
      Placeholder 是 Bootstrap 5.3 提供的 CSS 样式，不是 Vue 组件，也不负责加载数据。加载逻辑需由应用实现；占位元素用于在内容加载完成前预留空间并提示加载状态。
    </div>

    <h2 id="card">卡片骨架<a class="anchor-link" href="#card" aria-label="卡片骨架"></a></h2>
    <p>
      将 <code>.placeholder</code> 与列宽工具类组合，替代尚未加载的标题、正文和按钮。可在骨架容器上添加
      <code>aria-hidden="true"</code>，避免屏幕阅读器逐个朗读装饰性占位块。
    </p>
    <div class="docs-example"><Card /></div>
    <CodeWrapper :code="CardCode" />

    <h2 id="width">宽度<a class="anchor-link" href="#width" aria-label="宽度"></a></h2>
    <p>
      使用 <code>.col-*</code> 网格列类或 <code>.w-*</code> 宽度工具类设置占位块长度。列类适合网格布局，宽度工具类可直接控制单条占位内容的宽度；
      这些类只控制占位块尺寸，不会改变加载内容的逻辑。
    </p>
    <div class="docs-example"><Width /></div>
    <CodeWrapper :code="WidthCode" />

    <h2 id="colors">颜色<a class="anchor-link" href="#colors" aria-label="颜色"></a></h2>
    <p>
      使用 <code>.placeholder-{context}</code> 上下文类设置占位块颜色，支持主题色、状态色和灰阶颜色。浅色占位块放在深色背景上时，注意保持足够的对比度。
    </p>
    <div class="docs-example"><Colors /></div>
    <CodeWrapper :code="ColorsCode" />

    <h2 id="sizing">尺寸<a class="anchor-link" href="#sizing" aria-label="尺寸"></a></h2>
    <p>使用 <code>.placeholder-lg</code>、<code>.placeholder-sm</code> 或 <code>.placeholder-xs</code> 改变占位块高度，默认尺寸与普通文本行高相近。</p>
    <div class="docs-example"><Sizing /></div>
    <CodeWrapper :code="SizingCode" />

    <h2 id="animation">动画<a class="anchor-link" href="#animation" aria-label="动画"></a></h2>
    <p>
      在骨架内容的父级添加 <code>.placeholder-glow</code> 可显示柔和的闪烁效果；添加 <code>.placeholder-wave</code> 可显示扫过效果。
      动画类应放在包裹占位元素的容器上，而不是单个 <code>.placeholder</code> 上。
    </p>
    <div class="docs-example"><Animation /></div>
    <CodeWrapper :code="AnimationCode" />

    <p>
      更多样式和用法请参阅
      <a href="https://bootstrap-zh.cn/docs/5.3/components/placeholders/">Bootstrap 5.3 Placeholder 文档</a>。
    </p>
    <DocsPager />
  </article>

  <nav v-scrollspy class="docs-toc" aria-label="本页目录">
    <ul>
      <li><a href="#card">卡片骨架</a></li>
      <li><a href="#width">宽度</a></li>
      <li><a href="#colors">颜色</a></li>
      <li><a href="#sizing">尺寸</a></li>
      <li><a href="#animation">动画</a></li>
    </ul>
  </nav>
</template>

<script setup>
import Animation from './animation.vue';
import Colors from './colors.vue';
import Card from './card.vue';
import Sizing from './sizing.vue';
import Width from './width.vue';

import AnimationCode from './animation.vue?raw';
import ColorsCode from './colors.vue?raw';
import CardCode from './card.vue?raw';
import SizingCode from './sizing.vue?raw';
import WidthCode from './width.vue?raw';

import CodeWrapper from '@/components/CodeWrapper.vue';
import DocsPager from '@/components/DocsPager.vue';
import { useSeoMeta } from '@unhead/vue';
import data from '@/assets/data.js';

const title = '占位符';
const description = '使用 Bootstrap 5.3 Placeholder 样式创建加载骨架，并自定义其宽度、颜色、尺寸和动画。';

useSeoMeta({
  title: `${title} - ${data.title}`,
  description
});
</script>
