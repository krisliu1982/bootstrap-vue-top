<template>
  <article class="docs-content">
    <h1>{{ title }}</h1>
    <p class="lead">{{ description }}</p>

    <div class="docs-callout docs-callout-info">
      颜色选择器基于 <a href="https://bootstrap-zh.cn/docs/5.3/forms/form-control">Bootstrap 表单控件</a>。以下示例使用原生
      <code>&lt;input type="color"&gt;</code> 元素，配合 Bootstrap 的 <code>.form-control</code>、<code>.form-control-color</code> 样式类与 Vue 的
      <code>v-model</code> 实现，原生属性与 Bootstrap 类名均可直接使用。
    </div>

    <h2 id="basic-usage">基础用法<a class="anchor-link" href="#basic-usage" aria-label="基础用法"></a></h2>
    <p>
      使用原生 <code>&lt;input type="color"&gt;</code> 元素并添加 <code>.form-control</code> 和
      <code>.form-control-color</code> 样式类，即可创建原生颜色选择器。示例通过 <code>&lt;label&gt;</code> 的 <code>for</code> 属性关联输入框的
      <code>id</code>，使用 <code>v-model</code> 绑定颜色值，并在下方 <code>&lt;output&gt;</code> 中实时显示当前值；<code>title</code> 属性用于提供悬停提示。
    </p>
    <p class="small text-body-secondary">
      <code>&lt;input type="color"&gt;</code> 的值为 <code>#rrggbb</code> 格式的十六进制颜色字符串，不支持透明度；省略值或设置无效值时会回退为
      <code>#000000</code>。原生取色器的界面和交互由浏览器与操作系统决定。
    </p>
    <div class="docs-example">
      <BasicUsage />
    </div>
    <CodeWrapper :code="BasicUsageCode" />

    <h2 id="size">尺寸<a class="anchor-link" href="#size" aria-label="尺寸"></a></h2>
    <p>
      使用 <code>.form-control-lg</code> 和 <code>.form-control-sm</code>
      调整颜色选择器的高度；不添加尺寸类时为默认大小。示例按大、默认、小三种尺寸横向排列，三个输入框共用同一个
      <code>v-model</code> 绑定值，选择任意一个颜色时其他输入框的颜色会同步更新。
    </p>
    <div class="docs-example">
      <Size />
    </div>
    <CodeWrapper :code="SizeCode" />

    <h2 id="disabled-status">禁用状态<a class="anchor-link" href="#disabled-status" aria-label="禁用状态"></a></h2>
    <p>
      在颜色选择器上添加 <code>disabled</code> 布尔属性可使其显示为灰色、移除指针事件并阻止聚焦，其值也不会随表单提交。示例中的输入框仍通过
      <code>v-model</code> 绑定了初始颜色 <code>#563d7c</code>，但用户无法打开取色器修改它。
    </p>
    <div class="docs-example">
      <DisabledStatus />
    </div>
    <CodeWrapper :code="DisabledStatusCode" />

    <DocsPager />
  </article>

  <nav v-scrollspy class="docs-toc" aria-label="本页目录">
    <ul>
      <li><a href="#basic-usage">基础用法</a></li>
      <li><a href="#size">尺寸</a></li>
      <li><a href="#disabled-status">禁用状态</a></li>
    </ul>
  </nav>
</template>

<script setup>
const title = '颜色选择器';
const description = '浏览器原生提供的颜色选择器控件，无需第三方库即可让用户选择颜色，绑定值为十六进制颜色字符串，适用于主题色、标签色等颜色设置场景。';

import BasicUsage from './basic-usage.vue';
import Size from './size.vue';
import DisabledStatus from './disabled-status.vue';

import BasicUsageCode from './basic-usage.vue?raw';
import SizeCode from './size.vue?raw';
import DisabledStatusCode from './disabled-status.vue?raw';

import CodeWrapper from '@/components/CodeWrapper.vue';
import DocsPager from '@/components/DocsPager.vue';
import { useSeoMeta } from '@unhead/vue';
import data from '@/assets/data.js';
useSeoMeta({
  title: `${title} - ${data.title}`,
  description: description
});
</script>
