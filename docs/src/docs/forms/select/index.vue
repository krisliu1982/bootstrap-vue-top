<template>
  <article class="docs-content">
    <h1>{{ title }}</h1>
    <p class="lead">{{ description }}</p>

    <div class="docs-callout docs-callout-info">
      选择框基于 <a href="https://bootstrap-zh.cn/docs/5.3/forms/select/">Bootstrap 选择框</a>。以下示例使用原生
      <code>&lt;select&gt;</code> 元素，配合 Bootstrap 的 <code>.form-select</code> 样式类与 Vue 的 <code>v-model</code>
      实现，原生属性与 Bootstrap 类名均可直接使用。
    </div>

    <h2 id="basic-usage">基础用法<a class="anchor-link" href="#basic-usage" aria-label="基础用法"></a></h2>
    <p>
      使用原生 <code>&lt;select&gt;</code> 元素并添加 <code>.form-select</code> 样式类，即可获得 Bootstrap
      自定义的下拉选择框样式。示例通过 <code>&lt;label&gt;</code> 的 <code>for</code> 属性关联 <code>&lt;select&gt;</code> 的
      <code>id</code>，使用 <code>v-model</code> 绑定所选 <code>&lt;option&gt;</code> 的 <code>value</code>；初始值
      <code>''</code> 对应“请选择”选项。
    </p>
    <p class="small text-body-secondary">
      <code>.form-select</code> 自定义的是选择框本身的外观和右侧箭头，展开后的选项列表由浏览器和操作系统渲染，样式可能因平台而异。
    </p>
    <div class="docs-example">
      <BasicUsage />
    </div>
    <CodeWrapper :code="BasicUsageCode" />

    <h2 id="multiple">多选选择框<a class="anchor-link" href="#multiple" aria-label="多选选择框"></a></h2>
    <p>
      添加 <code>multiple</code> 属性后，用户可以同时选择多个选项；配合 <code>size="4"</code> 可以设置同时可见的选项行数，此时选择框以列表框形式展示。使用
      <code>v-model</code> 时应将绑定值初始化为数组，未选中任何选项时为空数组；示例中的绑定值为所选
      <code>&lt;option&gt;</code> 的 <code>value</code> 组成的字符串数组。桌面端按住 <kbd>Ctrl</kbd>（Windows、Linux）或
      <kbd>Command</kbd>（macOS）点击可追加或取消单个选项，按住 <kbd>Shift</kbd> 点击可选择连续范围。
    </p>
    <p class="small text-body-secondary">
      示例通过 <code>.form-text</code> 显示操作提示，并使用 <code>&lt;output&gt;</code>
      实时展示已选择的选项值，多个值以顿号连接，未选择时显示“无”。触屏设备上的多选交互方式取决于操作系统。
    </p>
    <div class="docs-example">
      <Multiple />
    </div>
    <CodeWrapper :code="MultipleCode" />

    <h2 id="size">尺寸<a class="anchor-link" href="#size" aria-label="尺寸"></a></h2>
    <p>
      使用 <code>.form-select-lg</code> 和 <code>.form-select-sm</code> 调整选择框的高度、内边距和字号，以匹配同样尺寸的
      <code>.form-control-lg</code> 与 <code>.form-control-sm</code>；不添加尺寸类时为默认大小。示例展示了大、小两种尺寸，两个选择框共用同一个
      <code>v-model</code> 绑定值，选择任意一个选项时另一个会同步更新。
    </p>
    <div class="docs-example">
      <Size />
    </div>
    <CodeWrapper :code="SizeCode" />

    <h2 id="disabled-status">禁用状态<a class="anchor-link" href="#disabled-status" aria-label="禁用状态"></a></h2>
    <p>
      在选择框上添加 <code>disabled</code> 布尔属性可使其显示为灰色、移除指针事件并阻止聚焦，其值也不会随表单提交。示例通过
      <code>v-model</code> 绑定了初始值 <code>''</code>（对应“请选择”），但用户无法展开或更改选项；由于没有可见的
      <code>&lt;label&gt;</code>，示例使用 <code>aria-label</code> 提供可访问名称。
    </p>
    <div class="docs-example">
      <DisabledStatus />
    </div>
    <CodeWrapper :code="DisabledStatusCode" />

    <DocsPager />
  </article>

  <nav v-scrollspy class="docs-toc" aria-label="本页目录">
    <ul>
      <li><a href="#basic-usage">基础用法</a></li>
      <li><a href="#multiple">多选选择框</a></li>
      <li><a href="#size">尺寸</a></li>
      <li><a href="#disabled-status">禁用状态</a></li>
    </ul>
  </nav>
</template>

<script setup>
const title = '选择框';
const description = '浏览器原生提供的下拉选择控件，可用于从一组预定义选项中选择单个或多个值，绑定值对应 option 的 value 属性。';

import BasicUsage from './basic-usage.vue';
import Multiple from './multiple.vue';
import Size from './size.vue';
import DisabledStatus from './disabled-status.vue';

import BasicUsageCode from './basic-usage.vue?raw';
import MultipleCode from './multiple.vue?raw';
import SizeCode from './size.vue?raw';
import DisabledStatusCode from './disabled-status.vue?raw';

import CodeWrapper from '@/components/CodeWrapper.vue';
import DocsPager from '@/components/DocsPager.vue';
import { useSeoMeta } from '@unhead/vue';
import data from '@/assets/data.js';
useSeoMeta({
  title: `${title} - ${data.title}`,
  description: description
});
</script>
