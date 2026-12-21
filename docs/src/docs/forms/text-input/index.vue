<template>
  <article class="docs-content">
    <h1>文本输入框</h1>
    <p class="lead">只能输入一行文本，通常用于收集短文本信息。</p>

    <p class="fw-bold">文本输入框是基于 <a href="https://bootstrap-zh.cn/docs/5.3/forms/form-control">Bootstrap 表单控件</a> 做了一些 Vue 示例，其官方 API 可直接使用。</p>

    <h2 id="basic-usage">基础用法<a class="anchor-link" href="#basic-usage" aria-label="基础用法"></a></h2>
    <p>HTML 原生实现方式 <code>&lt;input type="text"&gt;</code>。</p>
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
      每个 <code>&lt;input&gt;</code> 都必须具有非空的 <code>placeholder</code> 属性。<strong>另外请注意</strong>，<code>&lt;input&gt;</code> 必须放在前面，这样才能使用同级选择器（即
      <code>~</code>）。了解更多见 <a href="https://bootstrap-zh.cn/docs/5.3/forms/floating-labels/">Bootstrap 浮动标签</a>。
    </p>
    <div class="docs-example">
      <FloatLabel />
    </div>
    <CodeWrapper :code="FloatLabel" />

    <h2 id="size">尺寸<a class="anchor-link" href="#size" aria-label="尺寸"></a></h2>
    <p>使用 <code>.form-control-lg</code> 和 <code>.form-control-sm</code> 等类设置高度。</p>
    <div class="docs-example">
      <Size />
    </div>
    <CodeWrapper :code="SizeCode" />

    <h2 id="text-tip">文本提示<a class="anchor-link" href="#text-tip" aria-label="文本提示"></a></h2>
    <p>输入框下方的文本提示可以使用 <code>.form-text</code> 设置样式。如果使用块级元素，则会添加上外边距，以便与上方的输入框之间留出间距。</p>
    <p class="text-bg-warning">
      如有无障碍需求，应使用 <code>aria-describedby</code> 属性将表单文本明确关联到它所属的表单控件。这将确保辅助技术——例如屏幕阅读器——在用户聚焦或进入控件时朗读该文本提示。
    </p>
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
    <p>
      如果你希望表单中的 <code>&lt;input readonly&gt;</code> 元素以纯文本样式显示，请将 <code>.form-control</code> 替换为 <code>.form-control-plaintext</code>，以移除默认的表单字段样式并保留正确的
      <code>margin</code> 和 <code>padding</code>。
    </p>
    <div class="docs-example">
      <ReadonlyText />
    </div>
    <CodeWrapper :code="ReadonlyTextCode" />

    <h2 id="group">组合型输入框<a class="anchor-link" href="#group" aria-label="组合型输入框"></a></h2>
    <p>通过在文本输入框的任意一侧添加文本、按钮或按钮组，轻松扩展文本输入框。了解更多见 <a href="https://bootstrap-zh.cn/docs/5.3/forms/input-group/">Bootstrap 输入框组</a>。</p>
    <h3 id="group-text">文本附加项<a class="anchor-link" href="#group-text" aria-label="文本附加项"></a></h3>
    <p>在输入框的任一侧放置一个文本。你也可以在输入框的两侧各放置一个。</p>
    <div class="docs-example">
      <GroupText />
    </div>
    <CodeWrapper :code="GroupTextCode" />
    <h3 id="group-button">按钮附加项<a class="anchor-link" href="#group-button" aria-label="按钮附加项"></a></h3>
    <div class="docs-example">
      <GroupButton />
    </div>
    <CodeWrapper :code="GroupButtonCode" />
    <h3 id="group-many">多个输入框<a class="anchor-link" href="#group-many" aria-label="多个输入框"></a></h3>
    <div class="docs-example">
      <GroupMany />
    </div>
    <CodeWrapper :code="GroupManyCode" />
    <h3 id="group-dropdown">下拉菜单附加项<a class="anchor-link" href="#group-dropdown" aria-label="下拉菜单附加项"></a></h3>
    <div class="docs-example">
      <GroupDropdown />
    </div>
    <CodeWrapper :code="GroupDropdownCode" />
    <h3 id="group-check-radio">复选框和单选框<a class="anchor-link" href="#group-check-radio" aria-label="复选框和单选框"></a></h3>
    <p>在输入框组的附加项中放置任意复选框或单选框选项，而不是文本。当输入框旁边没有可见文本时，我们建议为 <code>.form-check-input</code> 添加 <code>.mt-0</code>。</p>
    <div class="docs-example">
      <GroupCheckRadio />
    </div>
    <CodeWrapper :code="GroupCheckRadioCode" />
    <h3 id="group-size">组合型尺寸<a class="anchor-link" href="#group-size" aria-label="组合型尺寸"></a></h3>
    <p>将输入框组尺寸类添加到 <code>.input-group</code> 本身，其中的内容将自动调整尺寸——无需在每个元素上重复输入框组尺寸类。</p>
    <p><strong>不支持对单个输入框组元素设置尺寸。</strong></p>
    <div class="docs-example">
      <GroupSize />
    </div>
    <CodeWrapper :code="GroupSizeCode" />

    <h2 id="input-len-limit">输入长度限制<a class="anchor-link" href="#input-len-limit" aria-label="输入长度限制"></a></h2>
    <p>通过 <code>maxlength</code> 属性设置最大输入长度。</p>
    <div class="docs-example">
      <InputLenLimit />
    </div>
    <CodeWrapper :code="InputLenLimitCode" />

    <h2 id="datalist">数据列表 datalist<a class="anchor-link" href="#datalist" aria-label="数据列表 datalist"></a></h2>
    <p>
      数据列表允许你创建一组可以在 <code>&lt;input&gt;</code> 中访问（并自动完成）的 <code>&lt;option&gt;</code>。它们与
      <code>&lt;select&gt;</code> 元素类似，但在菜单样式方面有更多的限制和差异。虽然大多数浏览器和操作系统都对 <code>&lt;datalist&gt;</code> 元素提供了一定支持，但它们最多只能算样式不一致。
    </p>
    <div class="docs-example">
      <Datalist />
    </div>
    <CodeWrapper :code="DatalistCode" />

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
      <li><a href="#readonly-text">只读纯文本</a></li>
      <li>
        <a href="#group">组合型输入框</a>
        <ul>
          <li><a href="#group-text">文本附加项</a></li>
          <li><a href="#group-button">按钮附加项</a></li>
          <li><a href="#group-many">多个输入框</a></li>
          <li><a href="#group-dropdown">下拉菜单附加项</a></li>
          <li><a href="#group-check-radio">复选框和单选框</a></li>
          <li><a href="#group-size">组合型尺寸</a></li>
        </ul>
      </li>
      <li><a href="#input-len-limit">输入长度限制</a></li>
      <li><a href="#datalist">数据列表 datalist</a></li>
    </ul>
  </nav>
</template>

<script setup>
import BasicUsage from './basic-usage.vue';
import WithLabel from './with-label.vue';
import FloatLabel from './float-label.vue';
import Size from './size.vue';
import TextTip from './text-tip.vue';
import DisabledStatus from './disabled-status.vue';
import ReadonlyStatus from './readonly-status.vue';
import ReadonlyText from './readonly-text.vue';
import GroupText from './group-text.vue';
import GroupButton from './group-button.vue';
import GroupMany from './group-many.vue';
import GroupDropdown from './group-dropdown.vue';
import GroupCheckRadio from './group-check-radio.vue';
import GroupSize from './group-size.vue';
import InputLenLimit from './input-len-limit.vue';
import Datalist from './datalist.vue';

import BasicUsageCode from './basic-usage.vue?raw';
import WithLabelCode from './with-label.vue?raw';
import FloatLabelCode from './float-label.vue?raw';
import SizeCode from './size.vue?raw';
import TextTipCode from './text-tip.vue?raw';
import DisabledStatusCode from './disabled-status.vue?raw';
import ReadonlyStatusCode from './readonly-status.vue?raw';
import ReadonlyTextCode from './readonly-text.vue?raw';
import GroupTextCode from './group-text.vue?raw';
import GroupButtonCode from './group-button.vue?raw';
import GroupManyCode from './group-many.vue?raw';
import GroupDropdownCode from './group-dropdown.vue?raw';
import GroupCheckRadioCode from './group-check-radio.vue?raw';
import GroupSizeCode from './group-size.vue?raw';
import InputLenLimitCode from './input-len-limit.vue?raw';
import DatalistCode from './datalist.vue?raw';

import CodeWrapper from '@/components/CodeWrapper.vue';
import DocsPager from '@/components/DocsPager.vue';
import { useSeoMeta } from '@unhead/vue';
import data from '@/assets/data.js';
useSeoMeta({
  title: `输入框 - BootstrapVueTop v${data.docVersion}`,
  description: '通过自定义样式、尺寸、聚焦状态等，升级 `&lt;input&gt;` 和 `&lt;textarea&gt;` 等文本表单控件。'
});
</script>
