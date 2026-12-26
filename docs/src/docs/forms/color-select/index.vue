<template>
  <article class="docs-content">
    <h1>{{ title }}</h1>
    <p class="lead">{{ description }}</p>

    <div class="docs-callout docs-callout-info">
      颜色选择器是基于 <a href="https://bootstrap-zh.cn/docs/5.3/forms/form-control">Bootstrap 表单控件</a> 做了一些 Vue 示例，其官方 API 可直接使用。
    </div>

    <h2 id="basic-usage">基础用法<a class="anchor-link" href="#basic-usage" aria-label="基础用法"></a></h2>
    <p>HTML 原生实现方式 <code>&lt;input type="color"&gt;</code>，添加 <code>.form-control-color</code>。颜色值省略或无效时默认为 <code>#000000</code>。</p>
    <div class="docs-example">
      <BasicUsage />
    </div>
    <CodeWrapper :code="BasicUsageCode" />

    <h2 id="size">尺寸<a class="anchor-link" href="#size" aria-label="尺寸"></a></h2>
    <p>使用 <code>.form-control-lg</code> 和 <code>.form-control-sm</code> 等类设置高度。</p>
    <div class="docs-example">
      <Size />
    </div>
    <CodeWrapper :code="SizeCode" />

    <h2 id="disabled-status">禁用状态<a class="anchor-link" href="#disabled-status" aria-label="禁用状态"></a></h2>
    <p>在颜色选择器上添加 <code>disabled</code> 布尔属性可使其显示为灰色、移除指针事件并阻止聚焦。</p>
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
const description = '浏览器原生提供的颜色选择器控件，不需要任何第三方库就能让用户选颜色。';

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
