<template>
  <article class="docs-content">
    <h1>{{ title }}</h1>
    <p class="lead">{{ description }}</p>

    <div class="docs-callout docs-callout-info">
      <a href="https://bootstrap-zh.cn/docs/5.3/forms/validation/">Bootstrap 表单验证</a> 提供了校验样式（默认依赖浏览器原生约束校验）。对于手机号格式、字段关联等自定义规则，以下示例使用
      <a href="https://zod.dev/" target="_blank" rel="noopener noreferrer">Zod</a> 定义规则，再通过 Vue 控制错误样式和反馈内容。
    </div>

    <p>以下示例均使用 <code>zod</code>。请先安装它：</p>
    <CodeWrapper code="npm i zod" lang="shell" />

    <h2 id="basic-usage">基础示例<a class="anchor-link" href="#basic-usage" aria-label="基础示例"></a></h2>
    <p>
      使用 <code>.is-invalid</code>
      样式类指示无效表单字段，使用 <code>.invalid-feedback</code> 样式类显示错误信息。<strong>注意</strong>：<code>.invalid-feedback</code>
      元素应紧跟具有 <code>.is-invalid</code> 类的元素，以便正确显示。
    </p>
    <p class="small text-body-secondary">验证码所在的输入组额外添加了 <code>.has-validation</code>，以处理右侧边框圆角的问题。由于当时浏览器支持的限制，border-radius 样式只能应用于 .input-group 类内的第一个和最后一个子元素。位于这些位置上的任何不可见元素都会导致输入框组渲染不正确。</p>
    <div class="docs-example">
      <BasicUsage />
    </div>
    <CodeWrapper :code="BasicUsageCode" />

    <h2 id="cross-field">跨字段验证<a class="anchor-link" href="#cross-field" aria-label="跨字段验证"></a></h2>
    <p>
      有些规则需要结合多个字段才能判断，例如两次输入的密码必须一致。使用 Zod 的
      <code>.refine()</code> 在对象级别添加跨字段规则，并通过 <code>path</code> 把错误关联到“确认密码”字段，错误信息就会显示在该输入框下方。
    </p>
    <p class="small text-body-secondary">
      “确认密码”的校验依赖“密码”的值，因此修改密码后会联动重新校验已填写或已显示错误的“确认密码”：两次输入不一致时提示错误，改为一致后错误自动清除。
    </p>
    <div class="docs-example">
      <CrossField />
    </div>
    <CodeWrapper :code="CrossFieldCode" />

    <h2 id="complex-form">复杂表单<a class="anchor-link" href="#complex-form" aria-label="复杂表单"></a></h2>
    <p>复杂表单将字段级校验扩展到更多类型的控件，既保留字段级反馈，也展示数组规则：</p>
    <ul class="ps-3">
      <li>邮箱、密码和下拉选择框必填，邮箱还须符合格式；单选框组须选择一项，复选框组至少选择一项。</li>
      <li>明细表至少一行，且每行的姓名（去除首尾空白后）不能为空，数字范围为 1–10；备注可选。上表本身可通过 <code>.is-invalid</code> 显示数组级错误。</li>
      <li>用户须上传至少一个文件并同意条款。上传组件将选中的文件交给原生文件输入事件处理函数，示例在 <code>file-list</code> 中添加文件记录，删除文件后会重新校验。</li>
    </ul>
    <div class="docs-callout docs-callout-info">
      <strong class="d-block mb-1">明细行为什么使用稳定的 <code>keyId</code>？</strong>
      <p class="mb-0">
        示例中的 <code>:key="item.keyId"</code> 用于让 Vue 识别“同一个明细项”。<code>index</code> 是位置，不是标识：增删、插入、移动或重新排序后，原数据项的位置会改变。如果把
        <code>index</code> 用作 <code>key</code>，Vue 会按位置复用 DOM 节点，可能让节点和组件状态对应到另一条数据，造成输入内容、焦点、内部状态和错误反馈错位。当前示例没有排序、删除或插入行，所以通常不会直接看到这个问题；一旦扩展这些操作，稳定的
        key 就很重要。
      </p>
      <p class="mt-2 mb-0">
        这里在创建明细时用 <code>useId()</code> 为每行生成 <code>keyId</code>，而不是使用可编辑的姓名、数字等业务字段。可编辑内容变化后不能作为身份依据，位置索引也会随操作改变。即使只用
        <code>v-model</code> 和 DOM 输入框而不使用子组件，复用节点也会影响错误状态与用户的输入体验。
      </p>
      <p class="mt-2 mb-0">
        <code>useId()</code> 生成的是组件实例内稳定的 Vue 键，不是数据库主键或网络请求 ID，不必保存到后端。重置表单时会重新创建明细并分配新键；若保留已有记录（例如来自服务端的明细），应使用该记录本身稳定唯一的 ID。这里的
        <code>key</code> 只给 <code>v-for</code> 做 diff 标识，不需要加入 Zod 校验结构，也不应提交给服务端。
      </p>
    </div>
    <p class="small text-body-secondary">明细的 <code>errors</code> 仍然按 <code>details.0.name</code> 这样的索引路径绑定；它用于定位当前数据中的字段，和 <code>keyId</code> 的用途不同。</p>
    <p>
      示例调用 <code>schema.safeParse()</code> 收集错误：提交时显示整个表单的全部错误，字段变更时只更新对应字段或明细路径。明细字段通过路径数组（如
      <code>['details', index, 'name']</code>）定位，错误按 <code>details.0.name</code> 这样的路径保存，并分别绑定到对应行的输入框。单选框组、复选框组和上传区域等使用容器上的
      <code>.is-invalid</code> 和对应的 <code>.invalid-feedback</code> 展示整体错误。重置按钮会恢复初始数据和选项。
    </p>
    <div class="docs-example">
      <ComplexForm />
    </div>
    <CodeWrapper :code="ComplexFormCode" />

    <DocsPager />
  </article>

  <nav v-scrollspy class="docs-toc" aria-label="本页目录">
    <ul>
      <li><a href="#basic-usage">基础示例</a></li>
      <li><a href="#cross-field">跨字段验证</a></li>
      <li><a href="#complex-form">复杂表单</a></li>
    </ul>
  </nav>
</template>

<script setup>
const title = '表单验证';
const description = '使用 Bootstrap 校验样式与 Zod 规则，为登录表单、跨字段验证和复杂表单提供逐字段校验、错误反馈和提交验证。';

import BasicUsage from './basic-usage.vue';
import CrossField from './cross-field.vue';
import ComplexForm from './complex-form.vue';

import BasicUsageCode from './basic-usage.vue?raw';
import CrossFieldCode from './cross-field.vue?raw';
import ComplexFormCode from './complex-form.vue?raw';

import CodeWrapper from '@/components/CodeWrapper.vue';
import DocsPager from '@/components/DocsPager.vue';
import { useSeoMeta } from '@unhead/vue';
import data from '@/assets/data.js';
useSeoMeta({
  title: `${title} - ${data.title}`,
  description: description
});
</script>
