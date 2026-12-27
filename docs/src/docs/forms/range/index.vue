<template>
  <article class="docs-content">
    <h1>{{ title }}</h1>
    <p class="lead">{{ description }}</p>
    <div class="docs-callout docs-callout-info">
      范围滑块基于 <a href="https://bootstrap-zh.cn/docs/5.3/forms/range/">Bootstrap 范围滑块</a>。以下示例使用原生
      <code>&lt;input type="range"&gt;</code> 元素，配合 Bootstrap 的 <code>.form-range</code> 样式类与 Vue 的
      <code>v-model</code> 实现，原生属性与 Bootstrap 类名均可直接使用。
    </div>

    <h2 id="basic-usage">基础用法<a class="anchor-link" href="#basic-usage" aria-label="基础用法"></a></h2>
    <p>
      使用原生 <code>&lt;input type="range"&gt;</code> 并添加 <code>.form-range</code> 样式类，即可创建跨浏览器外观一致的范围滑块，并通过
      <code>v-model</code> 绑定当前值。示例通过 <code>&lt;label&gt;</code> 的 <code>for</code>
      属性关联滑块的 <code>id</code>，点击标签即可聚焦滑块，同时提升可访问性。
    </p>
    <p class="small text-body-secondary">
      <code>&lt;input type="range"&gt;</code> 默认最小值为 <code>0</code>、最大值为 <code>100</code>、步长为
      <code>1</code>，支持鼠标或触屏拖动以及键盘方向键调整。示例均使用 <code>v-model.number</code>：滑块的原始
      <code>value</code> 是字符串，添加 <code>.number</code> 修饰符后 Vue 会将其转换为数字，便于直接比较或计算。
    </p>
    <div class="docs-example">
      <BasicUsage />
    </div>
    <CodeWrapper :code="BasicUsageCode" />

    <h2 id="disabled-status">禁用状态<a class="anchor-link" href="#disabled-status" aria-label="禁用状态"></a></h2>
    <p>
      在滑块上添加 <code>disabled</code> 布尔属性可禁用滑块，阻止鼠标或触屏拖动及键盘操作，并应用 Bootstrap
      的禁用样式；其值也不会随表单提交。示例同样通过 <code>&lt;label&gt;</code> 的 <code>for</code> 与滑块的
      <code>id</code> 关联标签。
    </p>
    <div class="docs-example">
      <DisabledStatus />
    </div>
    <CodeWrapper :code="DisabledStatusCode" />

    <h2 id="min-max">最小值和最大值<a class="anchor-link" href="#min-max" aria-label="最小值和最大值"></a></h2>
    <p>
      使用 <code>min</code> 和 <code>max</code> 属性指定滑块允许选择的最小值和最大值，未设置时默认为 <code>0</code> 和
      <code>100</code>。示例将范围限制为 <code>0</code> 到 <code>5</code>，并通过 <code>&lt;output&gt;</code>
      实时显示当前值；<code>&lt;output&gt;</code> 的 <code>for</code> 属性与滑块的 <code>id</code> 对应，用于建立二者的关联。
    </p>
    <div class="docs-example">
      <MinMax />
    </div>
    <CodeWrapper :code="MinMaxCode" />

    <h2 id="step">步长<a class="anchor-link" href="#step" aria-label="步长"></a></h2>
    <p>
      使用 <code>step</code> 属性指定相邻可选值之间的间隔，未设置时默认为 <code>1</code>。示例将范围限制为
      <code>0</code> 到 <code>5</code>，并将步长设为 <code>0.5</code>，因此可选值为 <code>0</code>、<code>0.5</code>、<code>1</code> …… <code>5</code>；当前值同样通过
      <code>&lt;output&gt;</code> 实时展示。示例使用 <code>v-model.number</code>，保证绑定值为数字类型，便于直接参与计算或展示。
    </p>
    <div class="docs-example">
      <Step />
    </div>
    <CodeWrapper :code="StepCode" />

    <h2 id="output-value">显示当前值<a class="anchor-link" href="#output-value" aria-label="显示当前值"></a></h2>
    <p>
      使用 <code>&lt;output&gt;</code> 元素可以实时展示滑块的当前值，并通过 <code>for</code> 属性关联滑块的
      <code>id</code>。示例将 <code>&lt;output&gt;</code> 放在 <code>&lt;label&gt;</code> 内，再利用
      <code>.d-flex</code> 与 <code>.justify-content-between</code> 让标签文字和当前值分居左右两侧；其滑块设置了
      <code>min="0"</code> 和 <code>max="100"</code>，适合音量等百分比场景。
    </p>
    <div class="docs-example">
      <OutputValue />
    </div>
    <CodeWrapper :code="OutputValueCode" />

    <h2 id="label-not">不带标签<a class="anchor-link" href="#label-not" aria-label="不带标签"></a></h2>
    <p>
      不需要显示可见标签时，可以直接使用 <code>.form-range</code> 并通过 <code>aria-label</code>
      为辅助技术提供可读名称。示例中的 <code>aria-label="Volume"</code> 用于表明这是一个音量滑块，实际使用时应替换为与滑块用途相符的文字，并同样使用
      <code>v-model.number</code> 绑定数值。
    </p>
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
const description = '浏览器原生范围滑块，用于在连续或离散的数值区间内选择一个值，典型场景包括音量、亮度、价格筛选等；示例结合 Bootstrap 样式类与 Vue 的 v-model 绑定数值。';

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
