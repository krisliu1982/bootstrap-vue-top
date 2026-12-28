<template>
  <article class="docs-content">
    <h1>{{ title }}</h1>
    <p class="lead">{{ description }}</p>
    <div class="docs-callout docs-callout-info">
      单选框基于 <a href="https://bootstrap-zh.cn/docs/5.3/forms/checks-radios/">Bootstrap 复选框与单选框</a>。以下示例使用原生
      <code>&lt;input type="radio"&gt;</code> 元素，配合 Bootstrap 的 <code>.form-check</code> 等样式类与 Vue 的 <code>v-model</code> 实现，原生属性与 Bootstrap
      类名均可直接使用。
    </div>

    <h2 id="basic-usage">基础用法<a class="anchor-link" href="#basic-usage" aria-label="基础用法"></a></h2>
    <p>
      使用原生 <code>&lt;input type="radio"&gt;</code>，并搭配 <code>.form-check</code> 容器、<code>.form-check-input</code> 输入框和
      <code>.form-check-label</code> 标签。每个输入框的 <code>id</code> 应与标签的 <code>for</code>
      一致，这样点击标签也能选中对应选项，并提升可访问性。
    </p>
    <p class="small text-body-secondary">
      同一组单选框应共用同一个 <code>v-model</code>，<code>v-model</code> 绑定的是当前选中项的 <code>value</code>
      字符串，Vue 会自动维护同组单选框的互斥关系。与复选框不同，单选框选中后再次点击已选项不会取消选中，如需恢复未选中状态需由代码修改绑定值。
    </p>
    <div class="docs-example">
      <BasicUsage />
    </div>
    <CodeWrapper :code="BasicUsageCode" />

    <h2 id="disabled-status">禁用状态<a class="anchor-link" href="#disabled-status" aria-label="禁用状态"></a></h2>
    <p>
      在单选框上添加
      <code>disabled</code>
      布尔属性可使其显示为灰色、移除指针事件并阻止聚焦，其值也不会随表单提交。无论是否选中，都可以应用禁用状态；示例同时展示了未选中与已选中的禁用单选框，但它们都无法被用户修改。
    </p>
    <div class="docs-example">
      <DisabledStatus />
    </div>
    <CodeWrapper :code="DisabledStatusCode" />

    <h2 id="inline">行内排列<a class="anchor-link" href="#inline" aria-label="行内排列"></a></h2>
    <p>
      在 <code>.form-check</code> 上同时添加
      <code>.form-check-inline</code>，可以让多个单选框在同一行水平排列，禁用状态也可以与行内排列组合使用。示例中的三个单选框共用同一个
      <code>v-model</code>，其中包含一个处于禁用状态的选项。
    </p>
    <div class="docs-example">
      <Inline />
    </div>
    <CodeWrapper :code="InlineCode" />

    <h2 id="reverse">反向排列<a class="anchor-link" href="#reverse" aria-label="反向排列"></a></h2>
    <p>
      在 <code>.form-check</code> 上添加
      <code>.form-check-reverse</code> 可将单选框与标签的位置反转，使单选框位于文字右侧，同时保留原有的间距与对齐方式。示例中的单选框共用同一个
      <code>v-model</code>，并包含一个禁用的反向单选框。
    </p>
    <div class="docs-example">
      <Reverse />
    </div>
    <CodeWrapper :code="ReverseCode" />

    <h2 id="btn-check">按钮组切换<a class="anchor-link" href="#btn-check" aria-label="按钮组切换"></a></h2>
    <p>
      使用 <code>.btn-check</code> 将 <code>&lt;input type="radio"&gt;</code> 与 <code>.btn</code> 样式的
      <code>&lt;label&gt;</code> 组合：输入框会被隐藏，点击按钮标签即可选择该项，<code>id</code> 与 <code>for</code> 负责关联二者，<code>value</code> 决定写入
      <code>v-model</code> 的值。输入框需要紧挨对应的按钮标签，Bootstrap 通过相邻兄弟选择器设置选中样式；同一组单选框由共享的
      <code>v-model</code> 保持互斥，只能选中一项。
    </p>
    <p class="small text-body-secondary">
      示例包含两组按钮组，均使用 <code>role="group"</code> 与 <code>aria-label</code> 提供分组说明。第一组使用
      <code>.btn-outline-secondary</code> 样式；第二组使用 <code>.btn-outline-primary</code>，并根据 <code>val === '...'</code> 的结果在
      <code>BiCheckCircleFill</code> 与 <code>BiCircle</code> 图标之间切换。两组按钮共用同一个
      <code>v-model</code> 和相同取值，任意一组的选择都会同步到另一组；每组中的第四项均被禁用，无法点击。
    </p>
    <div class="docs-example">
      <BtnCheck />
    </div>
    <CodeWrapper :code="BtnCheckCode" />

    <h2 id="label-not">不带标签<a class="anchor-link" href="#label-not" aria-label="不带标签"></a></h2>
    <p>
      不需要显示可见标签时（例如表格行内的单选按钮），可以单独使用 <code>.form-check-input</code> 而不包裹 <code>.form-check</code>，并添加
      <code>aria-label</code> 为辅助技术提供可读名称。示例中的 <code>aria-label="Select option 1"</code> 应根据实际业务用途调整，并使用
      <code>v-model</code> 绑定选中值。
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
      <li><a href="#inline">行内排列</a></li>
      <li><a href="#reverse">反向排列</a></li>
      <li><a href="#btn-check">按钮组切换</a></li>
      <li><a href="#label-not">不带标签</a></li>
    </ul>
  </nav>
</template>

<script setup>
const title = '单选框';
const description = '浏览器原生单选框，用于让用户从一组互斥选项中只能选择一个值；示例结合 Bootstrap 样式类与 Vue 的 v-model 管理选中状态。';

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
