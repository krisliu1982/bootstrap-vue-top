<template>
  <article class="docs-content">
        <h1>{{ title }}</h1>
    <p class="lead">{{ description }}</p>
    <div class="docs-callout docs-callout-info">
      范围滑块是基于 <a href="https://bootstrap-zh.cn/docs/5.3/forms/range/">Bootstrap 范围滑块</a> 做了一些 Vue 示例，其官方 API 可直接使用。
    </div>

    <h2 id="basic-usage">基础用法<a class="anchor-link" href="#basic-usage" aria-label="基础用法"></a></h2>
    <p>使用 <code>&lt;input type="range"&gt;</code> 和 <code>.form-range</code> 创建范围滑块，并通过 <code>v-model</code> 绑定当前值。</p>
    <div class="docs-example">
      <BasicUsage />
    </div>
    <CodeWrapper :code="BasicUsageCode" />

    <h2 id="disabled-status">禁用状态<a class="anchor-link" href="#disabled-status" aria-label="禁用状态"></a></h2>
    <p>添加 <code>disabled</code> 布尔属性可禁用滑块，阻止拖动和键盘操作，并应用禁用样式。</p>
    <div class="docs-example">
      <DisabledStatus />
    </div>
    <CodeWrapper :code="DisabledStatusCode" />

    <h2 id="min-max">最小值和最大值<a class="anchor-link" href="#min-max" aria-label="最小值和最大值"></a></h2>
    <p>使用 <code>min</code> 和 <code>max</code> 指定滑块允许选择的最小值和最大值，默认为 0 和 100。</p>
    <div class="docs-example">
      <MinMax />
    </div>
    <CodeWrapper :code="MinMaxCode" />

    <h2 id="step">步长<a class="anchor-link" href="#step" aria-label="步长"></a></h2>
    <p>使用 <code>step</code> 指定两个可选值之间的间隔。下面的示例只能以 0.5 为步长选择数值。</p>
    <div class="docs-example">
      <Step />
    </div>
    <CodeWrapper :code="StepCode" />

    <h2 id="output-value">显示当前值<a class="anchor-link" href="#output-value" aria-label="显示当前值"></a></h2>
    <p>使用 <code>&lt;output&gt;</code> 展示滑块当前的值，并通过 <code>for</code> 关联对应的滑块。</p>
    <div class="docs-example">
      <OutputValue />
    </div>
    <CodeWrapper :code="OutputValueCode" />

    <h2 id="label-not">不带标签<a class="anchor-link" href="#label-not" aria-label="不带标签"></a></h2>
    <p>不显示可见标签时，应为滑块添加 <code>aria-label</code>，让辅助技术仍能识别其用途。</p>
    <div class="docs-example">
      <LabelNot />
    </div>
    <CodeWrapper :code="LabelNotCode" />

    <DocsPager />
  </article>

  <nav v-scrollspy class="docs-toc" aria-label="本页目录">
    <ul>
      <li><a href="#basic-usage">基础用法</a></li>
      <li><a href="#disabled-status">禁用状态</a></li>
      <li><a href="#min-max">最小值和最大值</a></li>
      <li><a href="#step">步长</a></li>
      <li><a href="#output-value">显示当前值</a></li>
      <li><a href="#label-not">不带标签</a></li>
    </ul>
  </nav>
</template>

<script setup>
const title = '范围滑块';
const description = '浏览器原生范围滑块，用于在连续或离散的数值区间内选择一个值，典型场景是音量、亮度、价格区间等。';

import BasicUsage from './basic-usage.vue';
import DisabledStatus from './disabled-status.vue';
import MinMax from './min-max.vue';
import Step from './step.vue';
import OutputValue from './output-value.vue';
import LabelNot from './label-not.vue';

import BasicUsageCode from './basic-usage.vue?raw';
import DisabledStatusCode from './disabled-status.vue?raw';
import MinMaxCode from './min-max.vue?raw';
import StepCode from './step.vue?raw';
import OutputValueCode from './output-value.vue?raw';
import LabelNotCode from './label-not.vue?raw';

import CodeWrapper from '@/components/CodeWrapper.vue';
import DocsPager from '@/components/DocsPager.vue';
import { useSeoMeta } from '@unhead/vue';
import data from '@/assets/data.js';
useSeoMeta({
  title: `${title} - ${data.title}`,
  description: description
});
</script>
