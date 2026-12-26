<template>
  <article class="docs-content">
    <h1>{{ title }}</h1>
    <p class="lead">{{ description }}</p>

    <div class="docs-callout docs-callout-info">
      多行输入框是基于 <a href="https://bootstrap-zh.cn/docs/5.3/forms/form-control">Bootstrap 表单控件</a> 做了一些 Vue 示例，其官方 API 可直接使用。
    </div>

    <h2 id="basic-usage">基础用法<a class="anchor-link" href="#basic-usage" aria-label="基础用法"></a></h2>
    <p>HTML 原生实现方式 <code>&lt;textarea&gt;</code>。</p>
    <div class="docs-example">
      <BasicUsage />
    </div>
    <CodeWrapper :code="BasicUsageCode" />

    <h2 id="with-label">普通标签<a class="anchor-link" href="#with-label" aria-label="普通标签"></a></h2>
    <p>用 <code>label</code> 关联 <code>input</code> 可提升可访问性，点击标签也能聚焦输入框。</p>
    <div class="docs-example">
      <WithLabel />
    </div>
    <CodeWrapper :code="WithLabelCode" />

    <h2 id="float-label">浮动标签<a class="anchor-link" href="#float-label" aria-label="浮动标签"></a></h2>
    <p>
      <code>&lt;textarea&gt;</code> 都必须具有非空的 <code>placeholder</code> 属性。<strong>另外请注意</strong>，<code>&lt;textarea&gt;</code> 必须放在前面。
    </p>
    <p>
      要为 <code>&lt;textarea&gt;</code> 设置自定义高度，请不要使用 <code>rows</code> 属性。而应设置明确的 <code>height</code>（通过内联样式或自定义
      CSS）。更多示例见 <a href="https://bootstrap-zh.cn/docs/5.3/forms/floating-labels/">Bootstrap 浮动标签</a>。
    </p>
    <div class="docs-example">
      <FloatLabel />
    </div>
    <CodeWrapper :code="FloatLabelCode" />

    <h2 id="size">尺寸<a class="anchor-link" href="#size" aria-label="尺寸"></a></h2>
    <p>使用 <code>.form-control-lg</code> 和 <code>.form-control-sm</code> 等类设置高度。</p>
    <div class="docs-example">
      <Size />
    </div>
    <CodeWrapper :code="SizeCode" />

    <h2 id="text-tip">文本提示<a class="anchor-link" href="#text-tip" aria-label="文本提示"></a></h2>
    <p>输入框下方的文本提示可以使用 <code>.form-text</code> 设置样式。如果使用块级元素，则会添加上外边距，以便与上方的输入框之间留出间距。</p>
    <p class="text-bg-warning">
      如有无障碍需求，应使用
      <code>aria-describedby</code> 属性将表单文本明确关联到它所属的表单控件。这将确保辅助技术——例如屏幕阅读器——在用户聚焦或进入控件时朗读该文本提示。
    </p>
    <div class="docs-example">
      <TextTip />
    </div>
    <CodeWrapper :code="TextTipCode" />

    <h2 id="disabled-status">禁用状态<a class="anchor-link" href="#disabled-status" aria-label="禁用状态"></a></h2>
    <p>在输入框上添加 <code>disabled</code> 布尔属性可使其显示为灰色、移除指针事件并阻止聚焦。</p>
    <div class="docs-example">
      <DisabledStatus />
    </div>
    <CodeWrapper :code="DisabledStatusCode" />

    <h2 id="readonly-status">只读状态<a class="anchor-link" href="#readonly-status" aria-label="只读状态"></a></h2>
    <p>
      在输入框上添加 <code>readonly</code> 布尔属性可阻止修改输入框的值。<code>readonly</code> 输入框仍然可以聚焦和选中，而 <code>disabled</code> 输入框则不能。
    </p>
    <div class="docs-example">
      <ReadonlyStatus />
    </div>
    <CodeWrapper :code="ReadonlyStatusCode" />

    <h2 id="group">组合型输入框<a class="anchor-link" href="#group" aria-label="组合型输入框"></a></h2>
    <p>通过在输入框的任意一侧添加文本、按钮或按钮组，轻松扩展输入框。更多示例见 <a href="/docs/forms/text-input#group">组合型输入框</a>。</p>
    <div class="docs-example">
      <Group />
    </div>
    <CodeWrapper :code="GroupCode" />

    <h2 id="input-len-limit">输入长度限制<a class="anchor-link" href="#input-len-limit" aria-label="输入长度限制"></a></h2>
    <p>通过 <code>maxlength</code> 属性设置最大输入长度。</p>
    <div class="docs-example">
      <InputLenLimit />
    </div>
    <CodeWrapper :code="InputLenLimitCode" />

    <h2 id="autosize">自适应高度<a class="anchor-link" href="#autosize" aria-label="自适应高度"></a></h2>
    <div class="docs-example">
      <Autosize />
    </div>
    <CodeWrapper :code="AutosizeCode" />

    <DocsPager />
  </article>

  <nav v-scrollspy class="docs-toc" aria-label="本页目录">
    <ul>
      <li><a href="#basic-usage">基础用法</a></li>
      <li><a href="#with-label">普通标签</a></li>
      <li><a href="#float-label">浮动标签</a></li>
      <li><a href="#size">尺寸</a></li>
      <li><a href="#text-tip">文本提示</a></li>
      <li><a href="#disabled-status">禁用状态</a></li>
      <li><a href="#readonly-status">只读状态</a></li>
      <li>
        <a href="#group">组合型输入框</a>
      </li>
      <li><a href="#input-len-limit">输入长度限制</a></li>
      <li><a href="#autosize">自适应高度</a></li>
    </ul>
  </nav>
</template>

<script setup>
const title = '多行输入框';
const description = '浏览器原生提供的多行输入框，用于大量文本输入。';

import BasicUsage from './basic-usage.vue';
import WithLabel from './with-label.vue';
import FloatLabel from './float-label.vue';
import Size from './size.vue';
import TextTip from './text-tip.vue';
import DisabledStatus from './disabled-status.vue';
import ReadonlyStatus from './readonly-status.vue';
import Group from './group.vue';
import InputLenLimit from './input-len-limit.vue';
import Autosize from './autosize.vue';

import BasicUsageCode from './basic-usage.vue?raw';
import WithLabelCode from './with-label.vue?raw';
import FloatLabelCode from './float-label.vue?raw';
import SizeCode from './size.vue?raw';
import TextTipCode from './text-tip.vue?raw';
import DisabledStatusCode from './disabled-status.vue?raw';
import ReadonlyStatusCode from './readonly-status.vue?raw';
import GroupCode from './group.vue?raw';
import InputLenLimitCode from './input-len-limit.vue?raw';
import AutosizeCode from './autosize.vue?raw';

import CodeWrapper from '@/components/CodeWrapper.vue';
import DocsPager from '@/components/DocsPager.vue';
import { useSeoMeta } from '@unhead/vue';
import data from '@/assets/data.js';
useSeoMeta({
  title: `${title} - ${data.title}`,
  description: description
});
</script>
