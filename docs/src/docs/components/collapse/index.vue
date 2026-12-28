<template>
  <article class="docs-content">
    <h1>{{ title }}</h1>
    <p class="lead">{{ description }}</p>
    <div class="docs-callout docs-callout-info">
      <code>v-collapse</code> 是控制内容高度动画的 Vue 指令，通过按钮或链接点击切换目标面板。它使用 Bootstrap 的 <code>.collapse</code>、<code
        >.collapsing</code
      >
      和 <code>.show</code> 样式，不依赖 Bootstrap JavaScript，也不需要设置 <code>data-bs-toggle</code>。
    </div>

    <h2 id="basic-usage">基础用法<a class="anchor-link" href="#basic-usage" aria-label="基础用法"></a></h2>
    <p>
      使用 <code>v-collapse</code> 传入目标面板的 <code>id</code>，<strong>不带 <code>#</code></strong
      >，例如 <code>v-collapse="'collapseExample'"</code>。 目标面板需要设置相同的 <code>id</code> 和 <code>.collapse</code> 类。可在触发器上添加
      <code>aria-controls</code> 指向该 ID，并使用 <code>href="#"</code> 与 <code>role="button"</code> 的链接，或原生 <code>type="button"</code>。
    </p>
    <p>点击示例中的按钮或链接都会切换面板，动画期间忽略重复点击。</p>
    <div class="docs-example"><BasicUsage /></div>
    <CodeWrapper :code="BasicUsageCode" />

    <h2 id="multiple-triggers">多触发器<a class="anchor-link" href="#multiple-triggers" aria-label="多触发器"></a></h2>
    <p>
      <code>v-collapse</code> 不支持在一个触发器中绑定多个目标，但多个触发器可以传入<strong>同一个目标 ID</strong>。
    </p>
    <div class="docs-example"><MultipleTriggers /></div>
    <CodeWrapper :code="MultipleTriggersCode" />

    <h2 id="initial-state">初始展开<a class="anchor-link" href="#initial-state" aria-label="初始展开"></a></h2>
    <p>
      折叠目标默认关闭，也可以在目标元素上添加 <code>.show</code>，使面板初始打开。触发器的
      <code>aria-expanded</code> 会与目标的初始状态一致，点击即可收起或展开。 示例使用单个目标“默认展开”，未绑定动态 ID 更新。
    </p>
    <div class="docs-example"><InitialState /></div>
    <CodeWrapper :code="InitialStateCode" />

    <h2 id="api">指令说明<a class="anchor-link" href="#api" aria-label="指令说明"></a></h2>
    <div class="table-responsive">
      <table class="table">
        <thead>
          <tr>
            <th>项目</th>
            <th>说明</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>注册方式</td>
            <td>使用 <code>BootstrapVueTop</code> 插件后全局可用；按需使用时导入并局部注册 <code>vCollapse</code>。</td>
          </tr>
          <tr>
            <td><code>v-collapse</code></td>
            <td>字符串形式的元素 ID，不带 <code>#</code>。一次只绑定一个目标，不支持传入数组或切换多个目标；多个触发器可分别绑定到同一个目标。</td>
          </tr>
          <tr>
            <td>触发事件</td>
            <td>点击链接或按钮时切换高度。多条触发器共用同一面板时，操作会同步到其他触发器的展开状态。</td>
          </tr>
          <tr>
            <td>目标元素</td>
            <td>
              包含 <code>id</code> 与 <code>.collapse</code>，初始展开时再添加 <code>.show</code>。支持 Bootstrap
              的折叠高度样式；显式固定高度，或包含内部滚动区域等特殊情况请先验证展示效果。
            </td>
          </tr>
          <tr>
            <td>可选属性</td>
            <td><code>aria-controls="目标ID"</code> 关联触发器与面板。<code>aria-expanded</code> 与 <code>.collapsed</code> 由指令维护。</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p>
      更多折叠样式和用法请阅读
      <a href="https://bootstrap-zh.cn/docs/5.3/components/collapse/">Bootstrap Collapse 官方文档</a>，相关组件请参考
      <a href="/docs/components/accordion">折叠面板</a>。
    </p>
    <DocsPager />
  </article>

  <nav v-scrollspy class="docs-toc" aria-label="本页目录">
    <ul>
      <li><a href="#basic-usage">基础用法</a></li>
      <li><a href="#multiple-triggers">多触发器</a></li>
      <li><a href="#initial-state">初始展开</a></li>
      <li><a href="#api">指令说明</a></li>
    </ul>
  </nav>
</template>

<script setup>
import BasicUsage from './basic-usage.vue';
import InitialState from './initial-state.vue';
import MultipleTriggers from './multiple-triggers.vue';

import BasicUsageCode from './basic-usage.vue?raw';
import InitialStateCode from './initial-state.vue?raw';
import MultipleTriggersCode from './multiple-triggers.vue?raw';

import CodeWrapper from '@/components/CodeWrapper.vue';
import DocsPager from '@/components/DocsPager.vue';
import { useSeoMeta } from '@unhead/vue';
import data from '@/assets/data.js';

const title = '折叠指令';
const description = '通过 v-collapse 指令为 Bootstrap 面板添加高度过渡，支持按钮、链接和多个触发器。';

useSeoMeta({
  title: `${title} - ${data.title}`,
  description
});
</script>
