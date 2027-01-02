<template>
  <article class="docs-content">
    <h1>{{ title }}</h1>
    <p class="lead">{{ description }}</p>
    <div class="docs-callout docs-callout-info">
      进度条使用 Bootstrap 5.3 CSS 样式，本组件库未提供额外的 Vue 封装。只需组合 <code>.progress</code> 与
      <code>.progress-bar</code>，进度值和动态更新逻辑由应用自行管理。
    </div>

    <h2 id="basic-usage">基础用法<a class="anchor-link" href="#basic-usage" aria-label="基础用法"></a></h2>
    <p>通过进度条填充区域的宽度表示进度百分比；将 <code>width</code> 设置为当前进度对应的百分比。</p>
    <div class="docs-example"><BasicUsage /></div>
    <CodeWrapper :code="BasicUsageCode" />

    <h2 id="labels">文本标签<a class="anchor-link" href="#labels" aria-label="文本标签"></a></h2>
    <p>在 <code>.progress-bar</code> 内添加文本即可显示百分比或进度说明；颜色较浅时可搭配合适的文字颜色，确保对比度。</p>
    <div class="docs-example"><Labels /></div>
    <CodeWrapper :code="LabelsCode" />

    <h2 id="height">高度<a class="anchor-link" href="#height" aria-label="高度"></a></h2>
    <p>进度条默认高度由 Bootstrap CSS 变量控制，也可通过设置外层 <code>.progress</code> 的高度自定义尺寸。</p>
    <div class="docs-example"><Height /></div>
    <CodeWrapper :code="HeightCode" />

    <h2 id="backgrounds">背景颜色<a class="anchor-link" href="#backgrounds" aria-label="背景颜色"></a></h2>
    <p>为 <code>.progress-bar</code> 添加 Bootstrap 背景颜色工具类，例如 <code>.bg-success</code>、<code>.bg-info</code>、<code>.bg-warning</code> 或 <code>.bg-danger</code>。</p>
    <div class="docs-example"><Backgrounds /></div>
    <CodeWrapper :code="BackgroundsCode" />

    <h2 id="stacked">堆叠进度条<a class="anchor-link" href="#stacked" aria-label="堆叠进度条"></a></h2>
    <p>
      使用 <code>.progress-stacked</code> 包裹多个独立的 <code>.progress</code>，并分别设置每段的宽度和进度值。各段宽度合计不必超过
      <code>100%</code>；未被填充的部分显示为轨道背景。
    </p>
    <div class="docs-example"><Stacked /></div>
    <CodeWrapper :code="StackedCode" />

    <h2 id="animation">条纹与动画<a class="anchor-link" href="#animation" aria-label="条纹与动画"></a></h2>
    <p>
      添加 <code>.progress-bar-striped</code> 显示斜向条纹；再添加 <code>.progress-bar-animated</code> 可让条纹持续移动。
      动画适合表示正在进行的任务，不应替代真实进度值。
    </p>
    <div class="docs-example"><Animation /></div>
    <CodeWrapper :code="AnimationCode" />

    <h2 id="accessibility">无障碍<a class="anchor-link" href="#accessibility" aria-label="无障碍"></a></h2>
    <p>
      为进度条轨道设置 <code>role="progressbar"</code>、描述用途的 <code>aria-label</code>、当前值
      <code>aria-valuenow</code> 和范围 <code>aria-valuemin</code>/<code>aria-valuemax</code>。这些辅助属性应与可视进度保持一致。
      堆叠进度条中的每段也应分别提供有意义的标签和数值。
    </p>

    <p>
      更多用法和配置请参阅
      <a href="https://bootstrap-zh.cn/docs/5.3/components/progress/">Bootstrap 5.3 Progress 文档</a>。
    </p>
    <DocsPager />
  </article>

  <nav v-scrollspy class="docs-toc" aria-label="本页目录">
    <ul>
      <li><a href="#basic-usage">基础用法</a></li>
      <li><a href="#labels">文本标签</a></li>
      <li><a href="#height">高度</a></li>
      <li><a href="#backgrounds">背景颜色</a></li>
      <li><a href="#stacked">堆叠进度条</a></li>
      <li><a href="#animation">条纹与动画</a></li>
      <li><a href="#accessibility">无障碍</a></li>
    </ul>
  </nav>
</template>

<script setup>
import Animation from './animation.vue';
import Backgrounds from './backgrounds.vue';
import BasicUsage from './basic-usage.vue';
import Height from './height.vue';
import Labels from './labels.vue';
import Stacked from './stacked.vue';

import AnimationCode from './animation.vue?raw';
import BackgroundsCode from './backgrounds.vue?raw';
import BasicUsageCode from './basic-usage.vue?raw';
import HeightCode from './height.vue?raw';
import LabelsCode from './labels.vue?raw';
import StackedCode from './stacked.vue?raw';

import CodeWrapper from '@/components/CodeWrapper.vue';
import DocsPager from '@/components/DocsPager.vue';
import { useSeoMeta } from '@unhead/vue';
import data from '@/assets/data.js';

const title = '进度条';
const description = '使用 Bootstrap 5.3 Progress 样式展示任务进度，支持文本标签、不同颜色、堆叠、条纹和动画。';

useSeoMeta({
  title: `${title} - ${data.title}`,
  description
});
</script>
