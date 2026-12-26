<template>
  <article class="docs-content">
    <h1>{{ title }}</h1>
    <p class="lead">{{ description }}</p>
    <div class="docs-callout docs-callout-info">
      单选框是基于 <a href="https://bootstrap-zh.cn/docs/5.3/forms/checks-radios/">Bootstrap 复选框与单选框</a> 做了一些 Vue 示例，其官方 API
      可直接使用。
    </div>

    <h2 id="basic-usage">基础用法<a class="anchor-link" href="#basic-usage" aria-label="基础用法"></a></h2>
    <p>HTML 原生实现方式 <code>&lt;input type="radio"&gt;</code>，使用 <code>.form-check</code> 包裹单选框，并添加 <code>.form-check-input</code>。</p>
    <div class="docs-example">
      <BasicUsage />
    </div>
    <CodeWrapper :code="BasicUsageCode" />

    <h2 id="disabled-status">禁用状态<a class="anchor-link" href="#disabled-status" aria-label="禁用状态"></a></h2>
    <p>在单选框上添加 <code>disabled</code> 布尔属性可使其显示为灰色，并阻止选中。无论是否选中，都可以应用禁用状态。</p>
    <div class="docs-example">
      <DisabledStatus />
    </div>
    <CodeWrapper :code="DisabledStatusCode" />

    <h2 id="inline">行内排列<a class="anchor-link" href="#inline" aria-label="行内排列"></a></h2>
    <p>将多个单选框放在同一行时，在 <code>.form-check</code> 上添加 <code>.form-check-inline</code>。禁用状态同样可以与行内排列组合使用。</p>
    <div class="docs-example">
      <Inline />
    </div>
    <CodeWrapper :code="InlineCode" />

    <h2 id="reverse">反向排列<a class="anchor-link" href="#reverse" aria-label="反向排列"></a></h2>
    <p>添加 <code>.form-check-reverse</code> 可将标签和单选框的位置反转。禁用状态同样支持反向排列。</p>
    <div class="docs-example">
      <Reverse />
    </div>
    <CodeWrapper :code="ReverseCode" />

    <h2 id="btn-check">按钮组切换<a class="anchor-link" href="#btn-check" aria-label="按钮组切换"></a></h2>
    <p>使用 <code>.btn-check</code> 将单选框与按钮组合，点击按钮即可切换选项，同一组中只能选中一个。</p>
    <div class="docs-example">
      <BtnCheck />
    </div>
    <CodeWrapper :code="BtnCheckCode" />

    <h2 id="label-not">不带标签<a class="anchor-link" href="#label-not" aria-label="不带标签"></a></h2>
    <p>不显示可见标签时，应为单选框添加 <code>aria-label</code>，让辅助技术仍能识别其用途。</p>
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
      <li><a href="#inline">行内排列</a></li>
      <li><a href="#reverse">反向排列</a></li>
      <li><a href="#btn-check">按钮组切换</a></li>
      <li><a href="#label-not">不带标签</a></li>
    </ul>
  </nav>
</template>

<script setup>
const title = '单选框';
const description = '浏览器原生单选框，用于让用户从一组互斥选项中只能选一个。';

import BasicUsage from './basic-usage.vue';
import DisabledStatus from './disabled-status.vue';
import Inline from './inline.vue';
import Reverse from './reverse.vue';
import BtnCheck from './btn-check.vue';
import LabelNot from './label-not.vue';

import BasicUsageCode from './basic-usage.vue?raw';
import DisabledStatusCode from './disabled-status.vue?raw';
import InlineCode from './inline.vue?raw';
import ReverseCode from './reverse.vue?raw';
import BtnCheckCode from './btn-check.vue?raw';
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
