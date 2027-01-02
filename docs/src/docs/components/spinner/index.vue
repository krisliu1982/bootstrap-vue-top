<template>
  <article class="docs-content">
    <h1>{{ title }}</h1>
    <p class="lead">{{ description }}</p>
    <div class="docs-callout docs-callout-info">
      Bootstrap Spinner 使用 HTML 和 CSS 绘制加载动画，不依赖 JavaScript。为辅助技术提供 <code>role="status"</code> 和隐藏的状态文本，让用户了解加载状态。
    </div>

    <h2 id="border">边框旋转动画<a class="anchor-link" href="#border" aria-label="边框旋转动画"></a></h2>
    <p>
      使用 <code>.spinner-border</code> 创建边框旋转动画。可使用 <code>.text-*</code> 工具类设置颜色；浅色动画应放在深色背景上，以保持可见性。
    </p>
    <div class="docs-example"><Border /></div>
    <CodeWrapper :code="BorderCode" />

    <h2 id="grow">渐进动画<a class="anchor-link" href="#grow" aria-label="渐进动画"></a></h2>
    <p>使用 <code>.spinner-grow</code> 显示逐渐放大的动画，也可搭配文本颜色工具类改变颜色。</p>
    <div class="docs-example"><Grow /></div>
    <CodeWrapper :code="GrowCode" />

    <h2 id="size">尺寸<a class="anchor-link" href="#size" aria-label="尺寸"></a></h2>
    <p>
      <code>.spinner-border-sm</code> 和 <code>.spinner-grow-sm</code> 提供小尺寸动画。需要其他尺寸时，可通过
      <code>width</code> 和 <code>height</code> 设置自定义大小。
    </p>
    <div class="docs-example"><Size /></div>
    <CodeWrapper :code="SizeCode" />

    <h2 id="alignment">对齐方式<a class="anchor-link" href="#alignment" aria-label="对齐方式"></a></h2>
    <p>加载动画是行内元素，可配合 Flexbox、文本对齐和间距工具类放置在页面内容中。</p>
    <div class="docs-example"><Alignment /></div>
    <CodeWrapper :code="AlignmentCode" />

    <h2 id="buttons">按钮中的加载状态<a class="anchor-link" href="#buttons" aria-label="按钮中的加载状态"></a></h2>
    <p>可将加载动画放在按钮文字旁边。加载期间可禁用按钮，避免重复操作；动画本身不负责管理按钮状态或异步任务。</p>
    <div class="docs-example"><Buttons /></div>
    <CodeWrapper :code="ButtonsCode" />

    <h2 id="accessibility">无障碍<a class="anchor-link" href="#accessibility" aria-label="无障碍"></a></h2>
    <p>
      独立的加载动画可使用 <code>role="status"</code>，并在其中放置 <code>.visually-hidden</code> 文本说明状态；纯装饰性的动画可加
      <code>aria-hidden="true"</code>，同时确保附近有可读的加载提示。Bootstrap 的 CSS 动画支持减少动态效果偏好。
    </p>

    <p>更多变体和用法请参阅 <a href="https://bootstrap-zh.cn/docs/5.3/components/spinners/">Bootstrap 5.3 Spinners 文档</a>。</p>
    <DocsPager />
  </article>

  <nav v-scrollspy class="docs-toc" aria-label="本页目录">
    <ul>
      <li><a href="#border">边框旋转动画</a></li>
      <li><a href="#grow">渐进动画</a></li>
      <li><a href="#size">尺寸</a></li>
      <li><a href="#alignment">对齐方式</a></li>
      <li><a href="#buttons">按钮中的加载状态</a></li>
      <li><a href="#accessibility">无障碍</a></li>
    </ul>
  </nav>
</template>

<script setup>
import Alignment from './alignment.vue';
import Buttons from './buttons.vue';
import Border from './border.vue';
import Grow from './grow.vue';
import Size from './size.vue';

import AlignmentCode from './alignment.vue?raw';
import ButtonsCode from './buttons.vue?raw';
import BorderCode from './border.vue?raw';
import GrowCode from './grow.vue?raw';
import SizeCode from './size.vue?raw';

import CodeWrapper from '@/components/CodeWrapper.vue';
import DocsPager from '@/components/DocsPager.vue';
import { useSeoMeta } from '@unhead/vue';
import data from '@/assets/data.js';

const title = '加载动画';
const description = '使用 Bootstrap 5.3 Spinner 样式指示加载状态，包含边框、渐进、尺寸、对齐和按钮用法。';

useSeoMeta({
  title: `${title} - ${data.title}`,
  description
});
</script>
