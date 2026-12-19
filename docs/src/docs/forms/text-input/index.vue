<template>
  <article class="docs-content">
    <h1>文本输入框</h1>
    <p class="lead">只能输入一行文本，通常用于收集短文本信息。</p>

    <p class="text-body-secondary">文本输入框是基于 <a href="https://bootstrap-zh.cn/docs/5.3/forms/form-control">Bootstrap Input</a> 做了一些 Vue 示例，其官方 API 可直接使用。</p>
    
    <h2 id="basic-usage">基础用法<a class="anchor-link" href="#basic-usage" aria-label="基础用法"></a></h2>
    <p>HTML 原生实现方式 <code>&lt;input type="text"&gt;</code>。</p>
    <div class="docs-example">
      <BasicUsage />
    </div>
    <CodeWrapper :code="BasicUsageCode" />

        <h2 id="with-label">带标签<a class="anchor-link" href="#with-label" aria-label="带标签"></a></h2>
<p>用 <code>label</code> 关联 <code>input</code> 可提升可访问性，点击标签也能聚焦输入框。</p>    
<div class="docs-example">
      <WithLabel />
    </div>
    <CodeWrapper :code="WithLabelCode" />

        <h2 id="size">尺寸<a class="anchor-link" href="#size" aria-label="尺寸"></a></h2>
        <p>使用 <code>.form-control-lg</code> 和 <code>.form-control-sm</code> 等类设置高度。</p>
            <div class="docs-example">
      <Size />
    </div>
    <CodeWrapper :code="SizeCode" />

    <h2 id="text-tip">文本提示<a class="anchor-link" href="#text-tip" aria-label="文本提示"></a></h2>
    <p>输入框下方的文本提示可以使用 <code>.form-text</code> 设置样式。如果使用块级元素，则会添加上外边距，以便与上方的输入框之间留出间距。</p>
    <p class="text-bg-warning">如有无障碍需求，应使用 <code>aria-describedby</code> 属性将表单文本明确关联到它所属的表单控件。这将确保辅助技术——例如屏幕阅读器——在用户聚焦或进入控件时朗读该文本提示。</p>   
    <div class="docs-example">
      <TextTip />
    </div>
    <CodeWrapper :code="TextTipCode" />

    <h2 id="disabled-status">禁用状态<a class="anchor-link" href="#disabled-status" aria-label="禁用状态"></a></h2>
    <p>在文本输入框上添加 <code>disabled</code> 布尔属性可使其显示为灰色、移除指针事件并阻止聚焦。</p>
            <div class="docs-example">
      <DisabledStatus />
    </div>
    <CodeWrapper :code="DisabledStatusCode" />
    
    <h2 id="readonly-status">只读状态<a class="anchor-link" href="#readonly-status" aria-label="只读状态"></a></h2>
    <p>在文本输入框上添加 <code>readonly</code> 布尔属性可阻止修改输入框的值。<code>readonly</code> 输入框仍然可以聚焦和选中，而 <code>disabled</code> 输入框则不能。</p>
            <div class="docs-example">
      <ReadonlyStatus />
    </div>
    <CodeWrapper :code="ReadonlyStatusCode" />
    
    <h2 id="readonly-text">只读纯文本<a class="anchor-link" href="#readonly-text" aria-label="只读纯文本"></a></h2>
    <p>如果你希望表单中的 <code>&lt;input readonly&gt;</code> 元素以纯文本样式显示，请将 <code>.form-control</code> 替换为 <code>.form-control-plaintext</code>，以移除默认的表单字段样式并保留正确的 <code>margin</code> 和 <code>padding</code>。</p>
            <div class="docs-example">
      <ReadonlyText />
    </div>
    <CodeWrapper :code="ReadonlyTextCode" />
    
    <h2 id="group">组合型输入框<a class="anchor-link" href="#group" aria-label="组合型输入框"></a></h2>
            <div class="docs-example">
      <Group />
    </div>
    <CodeWrapper :code="GroupCode" />
    
    <h2 id="format">格式化显示<a class="anchor-link" href="#format" aria-label="格式化显示"></a></h2>
            <div class="docs-example">
      <Format />
    </div>
    <CodeWrapper :code="FormatCode" />
    
<h2 id="input-len-limit">输入长度限制<a class="anchor-link" href="#input-len-limit" aria-label="输入长度限制"></a></h2>
        <div class="docs-example">
      <InputLenLimit />
    </div>
    <CodeWrapper :code="InputLenLimitCode" />

    <h2 id="input-len-limit">输入长度限制<a class="anchor-link" href="#input-len-limit" aria-label="输入长度限制"></a></h2>
        <div class="docs-example">
      <InputLenLimit />
    </div>
    <CodeWrapper :code="InputLenLimitCode" />
    
    <DocsPager />
  </article>

    <nav v-scrollspy class="docs-toc" aria-label="本页目录">
    <ul>
      <li><a href="#basic-usage">基础用法</a></li>
      <li><a href="#with-label">带标签</a></li>
      <li><a href="#size">尺寸</a></li>
      <li><a href="#text-tip">文本提示</a></li>
      <li><a href="#disabled-status">禁用状态</a></li>
      <li><a href="#readonly-status">只读状态</a></li>
      <li><a href="#readonly-text">只读纯文本</a></li>
      <li><a href="#group">组合型输入框</a></li>
      <li><a href="#format">格式化显示</a></li>
      <li><a href="#input-len-limit">输入长度限制</a></li>
      <li><a href="#datalist">从 datalist 选择</a></li>
    </ul>
  </nav>
</template>

<script setup>
import BasicUsage from './basic-usage.vue';
import WithLabel from './with-label.vue';
import Size from './size.vue';
import TextTip from './text-tip.vue';
import DisabledStatus from './disabled-status.vue';
import ReadonlyStatus from './readonly-status.vue';
import ReadonlyText from './readonly-text.vue';
import Group from './group.vue';
import Format from './format.vue';
import InputLenLimit from './input-len-limit.vue';


import BasicUsageCode from './basic-usage.vue?raw';
import WithLabelCode from './with-label.vue?raw';
import SizeCode from './size.vue?raw';
import TextTipCode from './text-tip.vue?raw';
import DisabledStatusCode from './disabled-status.vue?raw';
import ReadonlyStatusCode from './readonly-status.vue?raw';
import ReadonlyTextCode from './readonly-text.vue?raw';
import GroupCode from './group.vue?raw';
import FormatCode from './format.vue?raw';
import InputLenLimitCode from './input-len-limit.vue?raw';

import CodeWrapper from '@/components/CodeWrapper.vue';
import DocsPager from '@/components/DocsPager.vue';
import { useSeoMeta } from '@unhead/vue';
import data from '@/assets/data.js';
useSeoMeta({
  title: `输入框 - BootstrapVueTop v${data.docVersion}`,
  description: '通过自定义样式、尺寸、聚焦状态等，升级 `&lt;input&gt;` 和 `&lt;textarea&gt;` 等文本表单控件。'
});
</script>
