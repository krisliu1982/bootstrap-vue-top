<template>
  <article class="docs-content">
    <h1>{{ title }}</h1>
    <p class="lead">{{ description }}</p>

    <div class="docs-callout docs-callout-info">
      多行输入框基于 <a href="https://bootstrap-zh.cn/docs/5.3/forms/form-control">Bootstrap 表单控件</a>。以下示例使用原生
      <code>&lt;textarea&gt;</code> 元素，配合 Bootstrap 样式类与 Vue 的 <code>v-model</code> 实现，原生属性与 Bootstrap 类名均可直接使用。
    </div>

    <h2 id="basic-usage">基础用法<a class="anchor-link" href="#basic-usage" aria-label="基础用法"></a></h2>
    <p>
      使用原生 <code>&lt;textarea&gt;</code> 元素并添加 <code>.form-control</code> 样式类，通过 <code>rows</code> 设置初始可见行数，并使用
      <code>v-model</code> 双向绑定文本内容。与 <code>&lt;input&gt;</code> 不同，<code>&lt;textarea&gt;</code> 的初始值不是
      <code>value</code> 属性，而是标签内部的文本；浏览器默认允许用户拖拽调整其大小。
    </p>
    <div class="docs-example">
      <BasicUsage />
    </div>
    <CodeWrapper :code="BasicUsageCode" />

    <h2 id="with-label">普通标签<a class="anchor-link" href="#with-label" aria-label="普通标签"></a></h2>
    <p>
      使用 <code>&lt;label&gt;</code> 的 <code>for</code> 属性关联多行输入框的
      <code>id</code>，既能提升可访问性，也能在点击标签时聚焦输入框。示例包含基础标签、水平排列的表单标签（<code>.col-form-label</code>），以及配合
      <code>.form-control-sm</code>、<code>.form-control-lg</code> 和 <code>.col-form-label-sm</code>、<code>.col-form-label-lg</code>
      使用的小、大尺寸组合。
    </p>
    <div class="docs-example">
      <WithLabel />
    </div>
    <CodeWrapper :code="WithLabelCode" />

    <h2 id="float-label">浮动标签<a class="anchor-link" href="#float-label" aria-label="浮动标签"></a></h2>
    <p>
      将 <code>&lt;textarea&gt;</code> 和 <code>&lt;label&gt;</code> 放在 <code>.form-floating</code> 容器中即可启用浮动标签。多行输入框必须具有非空的
      <code>placeholder</code> 属性，<strong>并且必须放在 <code>&lt;label&gt;</code> 前面</strong>。
    </p>
    <p>
      要为 <code>&lt;textarea&gt;</code> 设置自定义高度，请不要使用 <code>rows</code> 属性，而应设置明确的 <code>height</code>（通过内联样式或自定义
      CSS），示例使用内联样式设置了 <code>height: 100px</code>。更多示例见
      <a href="https://bootstrap-zh.cn/docs/5.3/forms/floating-labels/">Bootstrap 浮动标签</a>。
    </p>
    <div class="docs-example">
      <FloatLabel />
    </div>
    <CodeWrapper :code="FloatLabelCode" />

    <h2 id="size">尺寸<a class="anchor-link" href="#size" aria-label="尺寸"></a></h2>
    <p>使用 <code>.form-control-lg</code> 和 <code>.form-control-sm</code> 调整多行输入框的高度、内边距和字号；不添加尺寸类时为默认大小。</p>
    <div class="docs-example">
      <Size />
    </div>
    <CodeWrapper :code="SizeCode" />

    <h2 id="text-tip">文本提示<a class="anchor-link" href="#text-tip" aria-label="文本提示"></a></h2>
    <p>
      输入框下方的文本提示可以使用 <code>.form-text</code> 设置样式。如果使用块级元素，则会添加上外边距，以便与上方的输入框之间留出间距。示例中的多行输入框通过
      <code>aria-describedby</code> 关联到下方的提示文本。
    </p>
    <div class="docs-callout docs-callout-warning">
      <strong>无障碍提示：</strong>应使用 <code>aria-describedby</code> 属性，将文本提示的 <code>id</code>
      关联到它所属的表单控件。这能确保屏幕阅读器等辅助技术在用户聚焦或进入控件时朗读该提示。
    </div>
    <div class="docs-example">
      <TextTip />
    </div>
    <CodeWrapper :code="TextTipCode" />

    <h2 id="disabled-status">禁用状态<a class="anchor-link" href="#disabled-status" aria-label="禁用状态"></a></h2>
    <p>
      在输入框上添加 <code>disabled</code> 布尔属性可使其显示为灰色、移除指针事件并阻止聚焦，其值也不会随表单提交。示例包含仅设置
      <code>disabled</code> 的多行输入框，以及同时设置 <code>disabled</code> 和 <code>readonly</code> 的写法。
    </p>
    <div class="docs-example">
      <DisabledStatus />
    </div>
    <CodeWrapper :code="DisabledStatusCode" />

    <h2 id="readonly-status">只读状态<a class="anchor-link" href="#readonly-status" aria-label="只读状态"></a></h2>
    <p>
      在输入框上添加 <code>readonly</code> 布尔属性可阻止用户修改 <code>&lt;textarea&gt;</code> 的值，但值仍会随表单提交。<code>readonly</code>
      多行输入框仍然可以聚焦和选中，而 <code>disabled</code> 输入框则不能。
    </p>
    <div class="docs-example">
      <ReadonlyStatus />
    </div>
    <CodeWrapper :code="ReadonlyStatusCode" />

    <h2 id="group">组合型输入框<a class="anchor-link" href="#group" aria-label="组合型输入框"></a></h2>
    <p>
      通过在 <code>&lt;textarea&gt;</code> 的左侧或右侧添加文本、按钮或按钮组来扩展输入框，附加项和多行输入框需放在同一个
      <code>.input-group</code> 中。示例展示了使用 <code>@</code> 文本附加项，以及将附加项与
      <code>.form-floating</code> 浮动标签组合使用的写法。更多输入框组示例（按钮、下拉菜单、尺寸等）见 <a href="/docs/forms/text-input#group">组合型输入框</a>。
    </p>
    <div class="docs-example">
      <Group />
    </div>
    <CodeWrapper :code="GroupCode" />

    <h2 id="input-len-limit">输入长度限制<a class="anchor-link" href="#input-len-limit" aria-label="输入长度限制"></a></h2>
    <p>
      通过 <code>maxlength</code> 属性设置最大输入长度。示例将其设为 <code>200</code>，并使用 <code>v-model</code> 绑定文本、通过字符串的
      <code>length</code> 实时显示已输入字数，计数以 <code>.form-text</code> 右对齐显示在输入框下方。
    </p>
    <p class="small text-body-secondary">
      <code>maxlength</code> 由浏览器限制用户的输入长度，但仍应在服务端校验最终提交的数据；另外 <code>length</code> 按 UTF-16 码元计数，部分字符（如
      emoji）会占用两个长度。
    </p>
    <div class="docs-example">
      <InputLenLimit />
    </div>
    <CodeWrapper :code="InputLenLimitCode" />

    <h2 id="autosize">自适应高度<a class="anchor-link" href="#autosize" aria-label="自适应高度"></a></h2>
    <p>
      示例通过监听 <code>@input</code> 并根据元素的 <code>scrollHeight</code> 动态设置 <code>height</code>，让
      <code>&lt;textarea&gt;</code> 随内容自动增高，最大为 10 行；超过最大高度后改为在内部滚动（<code>overflow-y: auto</code
      >），未超过时隐藏滚动条。输入框初始使用 <code>rows="1"</code>，并通过 <code>style="resize: none"</code> 禁用了浏览器默认的拖拽调整大小。
    </p>
    <p>
      最大高度由 <code>getMaxHeight</code> 根据元素的计算样式（行高、上下内边距和边框）计算，以适配不同字号或尺寸；每次计算前会先将 <code>height</code> 重置为
      <code>auto</code>，这样删除内容时高度也能随之回缩。除 <code>@input</code> 外，示例还在 <code>onMounted</code> 中初始化高度，并监听
      <code>v-model</code> 的变化，以覆盖通过外部代码修改内容的场景。
    </p>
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
const description = '浏览器原生提供的多行文本输入控件，可用于输入大段文本，适用于留言、备注、描述等需要多行内容的场景。';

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
