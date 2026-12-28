<template>
  <article class="docs-content">
    <h1>{{ title }}</h1>
    <p class="lead">{{ description }}</p>
    <div class="docs-callout docs-callout-info">
      复选框基于 <a href="https://bootstrap-zh.cn/docs/5.3/forms/checks-radios/">Bootstrap 复选框与单选框</a>。以下示例使用原生
      <code>&lt;input type="checkbox"&gt;</code> 元素，配合 Bootstrap 的 <code>.form-check</code> 等样式类与 Vue 的 <code>v-model</code> 实现，原生属性与
      Bootstrap 类名均可直接使用。
    </div>

    <h2 id="basic-usage">基础用法<a class="anchor-link" href="#basic-usage" aria-label="基础用法"></a></h2>
    <p>
      使用原生 <code>&lt;input type="checkbox"&gt;</code>，并搭配 <code>.form-check</code> 容器、<code>.form-check-input</code> 输入框和
      <code>.form-check-label</code> 标签。每个输入框的 <code>id</code> 应与标签的 <code>for</code>
      一致，这样点击标签也能切换选中状态，并提升可访问性。
    </p>
    <p class="small text-body-secondary">
      当多个复选框共享同一个 <code>v-model</code> 时，模型应为数组，每个复选框 <code>value</code> 属性的值会作为对应项写入数组；示例初始值
      <code>['1']</code> 使第一个复选框处于选中状态。单个独立的复选框则通常直接绑定布尔值。
    </p>
    <div class="docs-example">
      <BasicUsage />
    </div>
    <CodeWrapper :code="BasicUsageCode" />

    <h2 id="indeterminate-status">不确定状态<a class="anchor-link" href="#indeterminate-status" aria-label="不确定状态"></a></h2>
    <p>
      <code>indeterminate</code> 是 DOM 元素的属性而非 HTML 属性，只能通过 JavaScript
      设置，用于表示复选框处于“部分选中”的第三种视觉状态，例如全选控制中只选中了部分子项。它不等同于 <code>checked</code> 或
      <code>v-model</code> 的值，也不会作为表单值提交。
    </p>
    <p class="small text-body-secondary">
      示例在 <code>onMounted</code> 中通过 <code>document.getElementById('checkIndeterminate').indeterminate = true</code> 设置该状态，同时使用布尔类型的
      <code>v-model</code> 绑定复选框自身是否被勾选。用户点击后浏览器会自动清除 <code>indeterminate</code>
      并正常切换选中状态；如需再次显示不确定状态，需要在业务逻辑中重新设置该属性。
    </p>
    <div class="docs-example">
      <IndeterminateStatus />
    </div>
    <CodeWrapper :code="IndeterminateStatusCode" />

    <h2 id="disabled-status">禁用状态<a class="anchor-link" href="#disabled-status" aria-label="禁用状态"></a></h2>
    <p>
      在复选框上添加 <code>disabled</code> 布尔属性可使其显示为灰色、移除指针事件并阻止聚焦，其值也不会随表单提交。示例中两个禁用的复选框共享数组
      <code>v-model</code>，初始值 <code>['2']</code> 使第二个复选框显示为已选中，但用户无法点击修改。
    </p>
    <div class="docs-example">
      <DisabledStatus />
    </div>
    <CodeWrapper :code="DisabledStatusCode" />

    <h2 id="inline">行内排列<a class="anchor-link" href="#inline" aria-label="行内排列"></a></h2>
    <p>
      在 <code>.form-check</code> 上同时添加 <code>.form-check-inline</code>，可以让多个复选框在同一行水平排列。示例中三个选项共用同一个数组
      <code>v-model</code>，<code>value</code> 分别为 <code>1</code>、<code>2</code>、<code>3</code>，勾选结果会以数组形式收集选中项的值。
    </p>
    <div class="docs-example">
      <Inline />
    </div>
    <CodeWrapper :code="InlineCode" />

    <h2 id="reverse">反向排列<a class="anchor-link" href="#reverse" aria-label="反向排列"></a></h2>
    <p>
      在 <code>.form-check</code> 上添加
      <code>.form-check-reverse</code>
      可将复选框与标签的位置反转，使复选框位于文字右侧，同时保留原有的间距与对齐方式。示例包含两个可用的反向复选框和一个禁用的反向复选框，它们共用数组类型的
      <code>v-model</code>。
    </p>
    <div class="docs-example">
      <Reverse />
    </div>
    <CodeWrapper :code="ReverseCode" />

    <h2 id="switch">开关<a class="anchor-link" href="#switch" aria-label="开关"></a></h2>
    <p>
      在 <code>.form-check</code> 上添加 <code>.form-switch</code> 即可将复选框显示为开关样式，输入框本身仍是
      <code>&lt;input type="checkbox"&gt;</code>。示例通过 <code>role="switch"</code> 向辅助技术声明其开关语义，并使用布尔类型的
      <code>v-model</code> 绑定开关状态，初始值为 <code>false</code>（关闭）。
    </p>
    <div class="docs-example">
      <Switch />
    </div>
    <CodeWrapper :code="SwitchCode" />

    <h3 id="switch-native">原生开关<a class="anchor-link" href="#switch-native" aria-label="原生开关"></a></h3>
    <p>
      在 <code>.form-check.form-switch</code> 的复选框上添加
      <code>switch</code> 属性，可在支持该特性的浏览器中启用原生开关控件及其系统交互（例如触感反馈）；不支持的浏览器仍会显示由
      <code>.form-switch</code> 提供的样式化开关。示例同样使用布尔类型的 <code>v-model</code> 绑定开关状态，初始值为
      <code>false</code>（关闭），该属性不会改变复选框原有的表单语义与键盘操作。
    </p>
    <div class="docs-example">
      <SwitchNative />
    </div>
    <CodeWrapper :code="SwitchNativeCode" />

    <h2 id="btn-check">按钮组切换<a class="anchor-link" href="#btn-check" aria-label="按钮组切换"></a></h2>
    <p>
      使用 <code>.btn-check</code> 将 <code>&lt;input type="checkbox"&gt;</code> 与 <code>.btn</code> 样式的
      <code>&lt;label&gt;</code> 组合：输入框会被隐藏，点击按钮标签即可切换选中状态，<code>id</code> 与 <code>for</code> 负责关联二者，<code>value</code>
      决定写入 <code>v-model</code> 数组的值。输入框需要紧挨对应的按钮标签，Bootstrap 通过相邻兄弟选择器设置选中样式。
    </p>
    <p class="small text-body-secondary">
      示例包含两组按钮组，均使用 <code>role="group"</code> 与 <code>aria-label</code> 提供分组说明。第一组展示默认的
      <code>.btn-outline-secondary</code> 按钮样式；第二组使用 <code>.btn-outline-primary</code>，并根据 <code>val.includes(...)</code> 的结果在
      <code>BiCheckSquareFill</code> 与 <code>BiSquare</code> 图标之间切换。两组按钮共用同一个数组
      <code>v-model</code> 和相同取值，任意一组的选中状态都会同步到另一组；第四项被禁用，无法点击切换。
    </p>
    <div class="docs-example">
      <BtnCheck />
    </div>
    <CodeWrapper :code="BtnCheckCode" />

    <h2 id="label-not">不带标签<a class="anchor-link" href="#label-not" aria-label="不带标签"></a></h2>
    <p>
      不需要显示可见标签时（例如表格中的全选复选框），可以单独使用 <code>.form-check-input</code> 而不包裹 <code>.form-check</code>，并添加
      <code>aria-label</code> 为辅助技术提供可读名称。示例中的 <code>aria-label="Select all rows"</code> 应根据实际业务用途调整，复选框使用布尔类型的
      <code>v-model</code>，初始为未选中。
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
      <li><a href="#indeterminate-status">不确定状态</a></li>
      <li><a href="#disabled-status">禁用状态</a></li>
      <li><a href="#inline">行内排列</a></li>
      <li><a href="#reverse">反向排列</a></li>
      <li>
        <a href="#switch">开关</a>
        <ul>
          <li><a href="#switch-native">原生开关</a></li>
        </ul>
      </li>
      <li><a href="#btn-check">按钮组切换</a></li>
      <li><a href="#label-not">不带标签</a></li>
    </ul>
  </nav>
</template>

<script setup>
const title = '复选框';
const description =
  '浏览器原生复选框，可用于在一组独立选项中勾选零个或多个，也可单独用于布尔开关（同意条款、记住登录等）；示例结合 Bootstrap 样式类与 Vue 的 v-model 管理选中状态。';

import BasicUsage from './basic-usage.vue';
import IndeterminateStatus from './indeterminate-status.vue';
import DisabledStatus from './disabled-status.vue';
import Inline from './inline.vue';
import Reverse from './reverse.vue';
import Switch from './switch.vue';
import SwitchNative from './switch-native.vue';
import BtnCheck from './btn-check.vue';
import LabelNot from './label-not.vue';

import BasicUsageCode from './basic-usage.vue?raw';
import IndeterminateStatusCode from './indeterminate-status.vue?raw';
import DisabledStatusCode from './disabled-status.vue?raw';
import InlineCode from './inline.vue?raw';
import ReverseCode from './reverse.vue?raw';
import SwitchCode from './switch.vue?raw';
import SwitchNativeCode from './switch-native.vue?raw';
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
