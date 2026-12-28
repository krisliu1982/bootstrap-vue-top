<template>
  <article class="docs-content">
    <h1>{{ title }}</h1>
    <p class="lead">{{ description }}</p>

    <div class="docs-callout docs-callout-info">
      表单布局基于 <a href="https://bootstrap-zh.cn/docs/5.3/forms/layout/">Bootstrap 表单布局</a> 和
      <a href="https://bootstrap-zh.cn/docs/5.3/layout/grid/">Bootstrap 网格工具</a> 做了一些 Vue 示例，不依赖 Vue 组件或 JavaScript。
    </div>

    <h2 id="basic-usage">基础用法<a class="anchor-link" href="#basic-usage" aria-label="基础用法"></a></h2>
    <p>
      表单字段应放在 <code>&lt;form&gt;</code> 元素中。Bootstrap 为大多数表单控件设置了 <code>display: block</code> 和
      <code>width: 100%</code>，因此字段默认垂直排列。使用 <code>.form-label</code> 和 <code>.form-control</code> 创建标签和输入框；用
      <code>.mb-3</code> 等外边距工具类分隔字段组，并在整个表单中保持一致的下边距。表单中的按钮应显式设置 <code>type</code>，避免误触发表单提交。
    </p>
    <div class="docs-example">
      <BasicUsage />
    </div>
    <CodeWrapper :code="BasicUsageCode" />

    <h2 id="form-grid">表单网格<a class="anchor-link" href="#form-grid" aria-label="表单网格"></a></h2>
    <p>
      在表单上使用 <code>.row</code>，在字段上使用 <code>.col-*</code> 类控制列宽。下面的示例在
      <code>md</code> 及以上断点并排显示部分字段，在较窄的视口中自动换行；跨越整个宽度的控件可使用 <code>.col-12</code>。网格布局需要启用 Bootstrap 的
      <code>$enable-grid-classes</code>（默认启用）。
    </p>
    <div class="docs-example">
      <FormGrid />
    </div>
    <CodeWrapper :code="FormGridCode" />

    <h2 id="gutters">行间距与列间距<a class="anchor-link" href="#gutters" aria-label="行间距与列间距"></a></h2>
    <p>
      在 <code>.row</code> 上添加 <code>.g-3</code> 可同时设置横向和纵向间距；<code>.gx-*</code> 单独控制列间距，<code>.gy-*</code>
      单独控制行间距。表单网格示例中的 <code>g-3</code> 让各字段在横向和纵向都保持适当间隔。
    </p>
    <div class="docs-example">
      <BasicGutter />
    </div>
    <CodeWrapper :code="BasicGutterCode" />

    <h2 id="horizontal-form">水平表单<a class="anchor-link" href="#horizontal-form" aria-label="水平表单"></a></h2>
    <p>
      为字段组添加 <code>.row</code>，并用 <code>.col-sm-*</code> 控制标签和控件的宽度。给标签添加
      <code>.col-form-label</code> 可使其与控件垂直居中。对于单选框组，使用 <code>&lt;fieldset&gt;</code> 和 <code>&lt;legend&gt;</code>，并为图例添加
      <code>.pt-0</code> 去除顶部内边距。复选框和按钮可使用 <code>.offset-sm-*</code> 与控件列对齐；在 <code>sm</code> 断点以下，标签与控件恢复堆叠排列。
    </p>
    <div class="docs-example">
      <HorizontalForm />
    </div>
    <CodeWrapper :code="HorizontalFormCode" />

    <h3 id="label-sizing">水平表单标签尺寸<a class="anchor-link" href="#label-sizing" aria-label="水平表单标签尺寸"></a></h3>
    <p>
      将 <code>.col-form-label-sm</code> 或 <code>.col-form-label-lg</code> 与 <code>.form-control-sm</code> 或
      <code>.form-control-lg</code> 搭配使用，使标签和输入框保持相同尺寸。对于图例，也同样应使用相应的标签尺寸类。
    </p>
    <div class="docs-example">
      <LabelSizing />
    </div>
    <CodeWrapper :code="LabelSizingCode" />

    <h2 id="column-sizing">列尺寸<a class="anchor-link" href="#column-sizing" aria-label="列尺寸"></a></h2>
    <p>
      不指定宽度的 <code>.col</code> 或 <code>.col-*</code> 会等分剩余空间。示例中的 <code>.col-sm-7</code> 占据更多宽度，另外两列等分其余空间；在
      <code>sm</code> 断点以下则自动换行。
    </p>
    <div class="docs-example">
      <ColumnSizing />
    </div>
    <CodeWrapper :code="ColumnSizingCode" />

    <h2 id="auto-sizing">自适应尺寸<a class="anchor-link" href="#auto-sizing" aria-label="自适应尺寸"></a></h2>
    <p>
      使用 <code>.col-auto</code> 让每列按内容宽度自适应，再配合 <code>.align-items-center</code> 垂直居中。可以使用
      <code>.visually-hidden</code> 提供屏幕阅读器可读的标签；表单控件较多时可改为指定断点的列宽，例如 <code>.col-sm-3</code> 搭配 <code>.col-auto</code>。
    </p>
    <div class="docs-example">
      <AutoSizing />
    </div>
    <CodeWrapper :code="AutoSizingCode" />

    <h2 id="inline-form">行内表单<a class="anchor-link" href="#inline-form" aria-label="行内表单"></a></h2>
    <p>
      在表单上添加 <code>.row-cols-lg-auto</code>，让字段仅在 <code>lg</code> 及以上视口保持行内排列，并使用 <code>.col-12</code> 在较窄的视口中堆叠字段。添加
      <code>.g-3</code> 设置间距，<code>.align-items-center</code> 使复选框和按钮与输入框垂直对齐。
    </p>
    <div class="docs-example">
      <InlineForm />
    </div>
    <CodeWrapper :code="InlineFormCode" />

    <DocsPager />
  </article>

  <nav v-scrollspy class="docs-toc" aria-label="本页目录">
    <ul>
      <li><a href="#basic-usage">基础用法</a></li>
      <li><a href="#form-grid">表单网格</a></li>
      <li><a href="#gutters">行间距与列间距</a></li>
      <li>
        <a href="#horizontal-form">水平表单</a>
        <ul>
          <li><a href="#label-sizing">水平表单标签尺寸</a></li>
        </ul>
      </li>
      <li><a href="#column-sizing">列尺寸</a></li>
      <li><a href="#auto-sizing">自适应尺寸</a></li>
      <li><a href="#inline-form">行内表单</a></li>
    </ul>
  </nav>
</template>

<script setup>
const title = '表单布局';
const description = '使用 Bootstrap 5.3 的表单样式和网格系统，创建堆叠、水平、行内和响应式的表单布局。';

import BasicUsage from './basic-usage.vue';
import FormGrid from './form-grid.vue';
import BasicGutter from './basic-gutter.vue';
import HorizontalForm from './horizontal-form.vue';
import LabelSizing from './label-sizing.vue';
import ColumnSizing from './column-sizing.vue';
import AutoSizing from './auto-sizing.vue';
import InlineForm from './inline-form.vue';

import BasicUsageCode from './basic-usage.vue?raw';
import FormGridCode from './form-grid.vue?raw';
import BasicGutterCode from './basic-gutter.vue?raw';
import HorizontalFormCode from './horizontal-form.vue?raw';
import LabelSizingCode from './label-sizing.vue?raw';
import ColumnSizingCode from './column-sizing.vue?raw';
import AutoSizingCode from './auto-sizing.vue?raw';
import InlineFormCode from './inline-form.vue?raw';

import CodeWrapper from '@/components/CodeWrapper.vue';
import DocsPager from '@/components/DocsPager.vue';
import { useSeoMeta } from '@unhead/vue';
import data from '@/assets/data.js';
useSeoMeta({
  title: `${title} - ${data.title}`,
  description: description
});
</script>
