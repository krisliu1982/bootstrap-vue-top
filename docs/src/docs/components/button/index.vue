<template>
  <article class="docs-content">
    <h1>{{ title }}</h1>
    <p class="lead">{{ description }}</p>
    <div class="docs-callout docs-callout-info">
      按钮使用 <a href="https://bootstrap-zh.cn/docs/5.3/components/buttons/">Bootstrap Button</a> 样式，本组件库未对其提供额外的 Vue 封装。 示例中的 HTML
      可直接放入 Vue 模板；这些样式仅负责外观，不会自动绑定点击事件。
    </div>

    <h2 id="base-class">基础样式<a class="anchor-link" href="#base-class" aria-label="基础样式"></a></h2>
    <p>
      为 <code>&lt;button&gt;</code> 添加
      <code>.btn</code> 即可获得按钮的基础样式，如内边距、圆角和悬停过渡效果。基础样式本身不带主题颜色，通常与下方的变体或轮廓样式搭配使用。
    </p>
    <div class="docs-example"><BaseClass /></div>
    <CodeWrapper :code="BaseClassCode" />

    <h2 id="variants">变体<a class="anchor-link" href="#variants" aria-label="变体"></a></h2>
    <p>
      使用 <code>.btn-{context}</code> 设置背景色和文字颜色，支持 <code>primary | secondary | success | danger | warning | info | light | dark</code>。 在
      <code>.btn</code> 的基础上使用对应的变体类即可。如需外观接近链接的按钮，可使用 <code>.btn-link</code>。
    </p>
    <div class="docs-example"><Variants /></div>
    <CodeWrapper :code="VariantsCode" />

    <h2 id="tags">标签按钮<a class="anchor-link" href="#tags" aria-label="标签按钮"></a></h2>
    <p>
      <code>.btn</code> 可用于 <code>&lt;a&gt;</code>、<code>&lt;button&gt;</code> 和 <code>&lt;input&gt;</code>。 导航链接使用
      <code>&lt;a&gt;</code> 时建议添加 <code>role="button"</code>；表单操作则优先使用 <code>&lt;button&gt;</code> 并设置 <code>type</code>（例如
      <code>button</code>、<code>submit</code> 或 <code>reset</code>）。
    </p>
    <div class="docs-example"><Tags /></div>
    <CodeWrapper :code="TagsCode" />

    <h2 id="outline-buttons">轮廓按钮<a class="anchor-link" href="#outline-buttons" aria-label="轮廓按钮"></a></h2>
    <p>
      使用 <code>.btn-outline-{context}</code> 配合 <code>.btn</code>，默认以当前主题色显示边框和文字，悬停时以该主题色填充背景。 轮廓样式同样支持
      <code>primary | secondary | success | danger | warning | info | light | dark</code> 八种颜色。
    </p>
    <div class="docs-example"><OutlineButtons /></div>
    <CodeWrapper :code="OutlineButtonsCode" />

    <h2 id="sizes">尺寸<a class="anchor-link" href="#sizes" aria-label="尺寸"></a></h2>
    <p>
      添加 <code>.btn-lg</code> 或 <code>.btn-sm</code> 可增大或减小按钮的字号、内边距和圆角。不添加尺寸类时为默认尺寸。 如需自定义，可通过
      <code>--bs-btn-padding-y</code>、<code>--bs-btn-padding-x</code>、<code>--bs-btn-font-size</code> 等 CSS 变量调整，无需新增类名。
    </p>
    <div class="docs-example"><Sizes /></div>
    <CodeWrapper :code="SizesCode" />

    <h2 id="disabled-state">禁用状态<a class="anchor-link" href="#disabled-state" aria-label="禁用状态"></a></h2>
    <p>
      为原始 <code>&lt;button&gt;</code> 或 <code>&lt;input&gt;</code> 按钮添加 <code>disabled</code> 属性。 链接无法真正禁用，需要添加
      <code>.disabled</code> 和 <code>aria-disabled="true"</code>，并使用 <code>tabindex="-1"</code> 将其移出键盘 Tab 顺序。
    </p>
    <div class="docs-example"><DisabledState /></div>
    <CodeWrapper :code="DisabledStateCode" />

    <h2 id="block-buttons">块级按钮<a class="anchor-link" href="#block-buttons" aria-label="块级按钮"></a></h2>
    <p>
      如需创建撑满可用宽度的按钮，请将按钮放在 <code>.d-grid</code> 容器中，默认每次显示一个按钮。 为容器添加
      <code>.gap-*</code> 可设置按钮间距；也可以添加网格列类（如 <code>.col-6</code>），再配合 <code>.mx-auto</code> 控制容器宽度与居中。
    </p>
    <div class="docs-example"><BlockButtons /></div>
    <CodeWrapper :code="BlockButtonsCode" />

    <h2 id="responsive-block-buttons">响应式块级按钮<a class="anchor-link" href="#responsive-block-buttons" aria-label="响应式块级按钮"></a></h2>
    <p>
      同时使用 <code>.d-grid</code> 和 <code>.d-md-flex</code>，可以让按钮在小于 <code>md</code> 断点时纵向堆叠，达到该断点后横向排列。 搭配
      <code>.justify-content-md-end</code> 可在横向排列时靠右对齐。调整断点或视口宽度即可查看效果。
    </p>
    <div class="docs-example"><ResponsiveBlockButtons /></div>
    <CodeWrapper :code="ResponsiveBlockButtonsCode" />

    <h2 id="api">样式参考<a class="anchor-link" href="#api" aria-label="样式参考"></a></h2>
    <div class="table-responsive">
      <table class="table">
        <thead>
          <tr>
            <th>类名或变量</th>
            <th>说明</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>.btn</code></td>
            <td>设置按钮的基础样式，通常与其他按钮样式组合使用。</td>
          </tr>
          <tr>
            <td><code>.btn-{context}</code></td>
            <td>设置实心按钮的背景色和文字颜色。</td>
          </tr>
          <tr>
            <td><code>.btn-outline-{context}</code></td>
            <td>设置轮廓按钮的边框和文字颜色。</td>
          </tr>
          <tr>
            <td><code>.btn-link</code></td>
            <td>让按钮外观接近链接，保留链接的悬停和下划线效果。</td>
          </tr>
          <tr>
            <td><code>.btn-lg</code>、<code>.btn-sm</code></td>
            <td>设置大号或小号按钮。</td>
          </tr>
          <tr>
            <td><code>.disabled</code>、<code>disabled</code></td>
            <td>
              前者为类名，后者为按钮或输入框的原生属性；都仅设置禁用外观并阻止指针事件，禁用链接还需配合 <code>aria-disabled="true"</code> 和
              <code>tabindex="-1"</code>。
            </td>
          </tr>
          <tr>
            <td><code>--bs-btn-*</code></td>
            <td>自定义按钮的内边距、字号、边框圆角等局部样式变量。</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p>
      更多样式和用法请阅读
      <a href="https://bootstrap-zh.cn/docs/5.3/components/buttons/">Bootstrap Button 官方文档</a>。
    </p>
    <DocsPager />
  </article>

  <nav v-scrollspy class="docs-toc" aria-label="本页目录">
    <ul>
      <li><a href="#base-class">基础样式</a></li>
      <li><a href="#variants">变体</a></li>
      <li><a href="#tags">标签按钮</a></li>
      <li><a href="#outline-buttons">轮廓按钮</a></li>
      <li><a href="#sizes">尺寸</a></li>
      <li><a href="#disabled-state">禁用状态</a></li>
      <li><a href="#block-buttons">块级按钮</a></li>
      <li><a href="#responsive-block-buttons">响应式块级按钮</a></li>
      <li><a href="#api">样式参考</a></li>
    </ul>
  </nav>
</template>

<script setup>
import BaseClass from './base-class.vue';
import BlockButtons from './block-buttons.vue';
import DisabledState from './disabled-state.vue';
import OutlineButtons from './outline-buttons.vue';
import ResponsiveBlockButtons from './responsive-block-buttons.vue';
import Sizes from './sizes.vue';
import Tags from './tags.vue';
import Variants from './variants.vue';

import BaseClassCode from './base-class.vue?raw';
import BlockButtonsCode from './block-buttons.vue?raw';
import DisabledStateCode from './disabled-state.vue?raw';
import OutlineButtonsCode from './outline-buttons.vue?raw';
import ResponsiveBlockButtonsCode from './responsive-block-buttons.vue?raw';
import SizesCode from './sizes.vue?raw';
import TagsCode from './tags.vue?raw';
import VariantsCode from './variants.vue?raw';

import CodeWrapper from '@/components/CodeWrapper.vue';
import DocsPager from '@/components/DocsPager.vue';
import { useSeoMeta } from '@unhead/vue';
import data from '@/assets/data.js';

const title = '按钮';
const description = '使用 Bootstrap 按钮样式为表单、对话框等操作提供清晰的外观，支持多种颜色、尺寸和状态。';

useSeoMeta({
  title: `${title} - ${data.title}`,
  description
});
</script>
