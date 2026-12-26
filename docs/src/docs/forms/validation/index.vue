<template>
  <article class="docs-content">
    <h1>{{ title }}</h1>
    <p class="lead">{{ description }}</p>

    <div class="docs-callout docs-callout-info">
      <a href="https://bootstrap-zh.cn/docs/5.3/forms/validation/">Bootstrap 表单验证</a> 提供了校验样式（默认依赖浏览器原生约束校验）。对于手机号格式、字段关联等自定义规则，以下示例使用
      <a href="https://zod.dev/" target="_blank" rel="noopener noreferrer">Zod</a> 定义规则，再通过 Vue 控制错误样式和反馈内容。
    </div>

    <p>基础示例与复杂表单示例均使用 <code>zod</code>。请先安装它：</p>
    <CodeWrapper code="npm i zod" lang="shell" />

    <h2 id="basic-usage">基础用法<a class="anchor-link" href="#basic-usage" aria-label="基础用法"></a></h2>
    <p>
      在 <code>&lt;form&gt;</code> 上设置 <code>novalidate</code>，关闭浏览器自带提示。使用 <code>.is-invalid</code>
      样式类指示无效表单字段，使用 <code>.invalid-feedback</code> 样式类显示错误信息。<strong>注意</strong>：<code>.invalid-feedback</code>
      元素应紧跟具有 <code>.is-invalid</code> 类的元素，以便正确显示。
    </p>
    <p class="small text-body-secondary">验证码所在的输入组额外添加了 <code>.has-validation</code>，以处理右侧边框圆角的问题。由于当时浏览器支持的限制，border-radius 样式只能应用于 .input-group 类内的第一个和最后一个子元素。位于这些位置上的任何不可见元素都会导致输入框组渲染不正确。</p>
    <div class="docs-example">
      <BasicUsage />
    </div>
    <CodeWrapper :code="BasicUsageCode" />

    <h2 id="complex-form">复杂表单<a class="anchor-link" href="#complex-form" aria-label="复杂表单"></a></h2>
    <p>复杂表单将字段级校验扩展到更多类型的控件，既保留字段级反馈，也展示数组和跨字段规则：</p>
    <ul class="ps-3">
      <li>邮箱、密码和下拉选择框必填，邮箱还须符合格式；单选框组须选择一项，复选框组至少选择一项。</li>
      <li>明细表至少一行，且每行的姓名（去除首尾空白后）不能为空，数字范围为 1–10；备注可选。上表本身可通过 <code>.is-invalid</code> 显示数组级错误。</li>
      <li>用户须上传至少一个文件并同意条款。上传组件将选中的文件交给原生文件输入事件处理函数，示例在 <code>file-list</code> 中添加文件记录，删除文件后会重新校验。</li>
    </ul>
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
      <li><a href="#basic-usage">基础用法</a></li>
      <li><a href="#complex-form">复杂表单</a></li>
    </ul>
  </nav>
</template>

<script setup>
const title = '表单验证';
const description = '使用 Bootstrap 校验样式与 Zod 规则，为登录表单和复杂表单提供逐字段校验、错误反馈和提交验证。';

import BasicUsage from './basic-usage.vue';
import ComplexForm from './complex-form.vue';

import BasicUsageCode from './basic-usage.vue?raw';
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
