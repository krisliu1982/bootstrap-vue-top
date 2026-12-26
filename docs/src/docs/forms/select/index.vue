<template>
  <article class="docs-content">
    <h1>{{ title }}</h1>
    <p class="lead">{{ description }}</p>

    <div class="docs-callout docs-callout-info">
      选择框是基于 <a href="https://bootstrap-zh.cn/docs/5.3/forms/select/">Bootstrap 选择框</a> 做了一些 Vue 示例，其官方 API 可直接使用。
    </div>

    <h2 id="basic-usage">基础用法<a class="anchor-link" href="#basic-usage" aria-label="基础用法"></a></h2>
    <p>使用原生实现方式 <code>&lt;select&gt;</code>，添加 <code>.form-select</code> 即可触发自定义样式。</p>
    <div class="docs-example">
      <BasicUsage />
    </div>
    <CodeWrapper :code="BasicUsageCode" />

    <h2 id="multiple">多选选择框<a class="anchor-link" href="#multiple" aria-label="多选选择框"></a></h2>
    <p>
      添加 <code>multiple</code> 属性后，用户可以同时选择多个选项，并可通过 <code>size</code> 属性设置可见的选项行数。使用 <code>v-model</code>
      时应将绑定值初始化为数组；未选中任何选项时，绑定值为空数组。按住 Ctrl（Windows、Linux）或 Command（macOS）可追加或取消选择选项。
    </p>
    <div class="docs-example">
      <Multiple />
    </div>
    <CodeWrapper :code="MultipleCode" />

    <h2 id="size">尺寸<a class="anchor-link" href="#size" aria-label="尺寸"></a></h2>
    <p>使用 <code>.form-select-lg</code> 和 <code>.form-select-sm</code> 类设置高度，以匹配我们尺寸相仿的单行输入框</p>
    <div class="docs-example">
      <Size />
    </div>
    <CodeWrapper :code="SizeCode" />

    <h2 id="disabled-status">禁用状态<a class="anchor-link" href="#disabled-status" aria-label="禁用状态"></a></h2>
    <p>在选择框上添加 <code>disabled</code> 布尔属性可使其显示为灰色、移除指针事件并阻止聚焦。</p>
    <div class="docs-example">
      <DisabledStatus />
    </div>
    <CodeWrapper :code="DisabledStatusCode" />

    <DocsPager />
  </article>

  <nav v-scrollspy class="docs-toc" aria-label="本页目录">
    <ul>
      <li><a href="#basic-usage">基础用法</a></li>
      <li><a href="#multiple">多选选择框</a></li>
      <li><a href="#size">尺寸</a></li>
      <li><a href="#disabled-status">禁用状态</a></li>
    </ul>
  </nav>
</template>

<script setup>
const title = '选择框';
const description = '浏览器原生下拉选择框，用来让用户从一组预定义选项中选一个或多个值。';

import BasicUsage from './basic-usage.vue';
import Multiple from './multiple.vue';
import Size from './size.vue';
import DisabledStatus from './disabled-status.vue';

import BasicUsageCode from './basic-usage.vue?raw';
import MultipleCode from './multiple.vue?raw';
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
