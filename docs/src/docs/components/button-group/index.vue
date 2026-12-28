<template>
  <article class="docs-content">
    <h1>{{ title }}</h1>
    <p class="lead">{{ description }}</p>
    <div class="docs-callout docs-callout-info">
      按钮组使用 <a href="https://bootstrap-zh.cn/docs/5.3/components/button-group/">Bootstrap Button group</a> 样式，本组件库未对其提供额外的 Vue 封装。
      带下拉菜单的按钮组示例使用 <code>BvDropdown</code> 渲染可交互菜单，其余示例为使用 Bootstrap 类名的 HTML，可直接放入 Vue 模板。
      <code>BvDropdown</code> 不依赖 Bootstrap JavaScript，相关用法可查阅 <a href="/docs/components/dropdown">下拉菜单文档</a>。
    </div>

    <h2 id="basic-usage">基本用法<a class="anchor-link" href="#basic-usage" aria-label="基本用法"></a></h2>
    <p>
      使用 <code>.btn-group</code> 将一组按钮放在一起。它们会并排显示，相邻按钮自动重叠边框，并只保留整组外侧的圆角。 为外层添加 <code>role="group"</code> 和
      <code>aria-label</code> 描述这一组操作。也可以将 <code>&lt;a&gt;</code> 链接放入组中：当前链接可使用 <code>.active</code> 和
      <code>aria-current="page"</code> 标记。
    </p>
    <div class="docs-example"><BasicUsage /></div>
    <CodeWrapper :code="BasicUsageCode" />

    <h2 id="mixed-styles">混合样式<a class="anchor-link" href="#mixed-styles" aria-label="混合样式"></a></h2>
    <p>组内按钮可以使用不同的颜色变体，例如将危险、警告和成功操作放在同一组中。</p>
    <div class="docs-example"><MixedStyles /></div>
    <CodeWrapper :code="MixedStylesCode" />

    <h2 id="outline-buttons">轮廓样式<a class="anchor-link" href="#outline-buttons" aria-label="轮廓样式"></a></h2>
    <p>为组内按钮使用 <code>.btn-outline-*</code>，即可获得轮廓外观。按钮组的边框合并规则同样适用于轮廓按钮和链接。</p>
    <div class="docs-example"><OutlineButtons /></div>
    <CodeWrapper :code="OutlineButtonsCode" />

    <h2 id="toolbar">按钮工具栏<a class="anchor-link" href="#toolbar" aria-label="按钮工具栏"></a></h2>
    <p>
      将多个 <code>.btn-group</code> 放入带 <code>.btn-toolbar</code> 的容器，可组织成工具栏。工具栏会换行显示，本例使用
      <code>.gap-2</code> 控制组间距。按钮组也可以与输入框组合使用；输入框使用 <code>aria-label</code> 描述用途，并通过
      <code>aria-describedby</code> 关联作为前缀的 <code>@</code> 文本。
    </p>
    <div class="docs-example"><Toolbar /></div>
    <CodeWrapper :code="ToolbarCode" />

    <h2 id="sizes">尺寸<a class="anchor-link" href="#sizes" aria-label="尺寸"></a></h2>
    <p>
      在按钮组容器上使用 <code>.btn-group-lg</code> 或 <code>.btn-group-sm</code>，可统一调整组内所有按钮的尺寸。
      尺寸类加在按钮组上，而不是逐个加在按钮上，这样按钮的圆角和间距也能保持一致。
    </p>
    <div class="docs-example"><Sizes /></div>
    <CodeWrapper :code="SizesCode" />

    <h2 id="with-dropdown">带下拉菜单的按钮组<a class="anchor-link" href="#with-dropdown" aria-label="带下拉菜单的按钮组"></a></h2>
    <p>
      为按钮组设置带唯一描述的 <code>aria-label</code>，说明这一组操作。可以在组内使用 <code>BvDropdown</code> 添加带下拉菜单的按钮，通过
      <code>toggle-class</code> 设置主按钮的颜色和合并圆角，通过 <code>menu-class</code> 和菜单项上的 <code>.rounded</code> 保留 Bootstrap
      的菜单内边距与圆角效果。 <code>BvDropdown</code> 会自动处理菜单的定位、开关和关闭行为，也可点击菜单项、按 <code>Esc</code> 或点击外部区域进行验证。
    </p>
    <div class="docs-example"><WithDropdown /></div>
    <CodeWrapper :code="WithDropdownCode" />

    <h2 id="vertical-variation">垂直排列<a class="anchor-link" href="#vertical-variation" aria-label="垂直排列"></a></h2>
    <h3 id="vertical-buttons">垂直按钮组<a class="anchor-link" href="#vertical-buttons" aria-label="垂直按钮组"></a></h3>
    <p>将容器从 <code>.btn-group</code> 改为 <code>.btn-group-vertical</code>，按钮会纵向堆叠。</p>
    <div class="docs-example"><VerticalButtons /></div>
    <CodeWrapper :code="VerticalButtonsCode" />

    <h3 id="vertical-dropdowns">带下拉菜单的垂直按钮组<a class="anchor-link" href="#vertical-dropdowns" aria-label="带下拉菜单的垂直按钮组"></a></h3>
    <p>
      垂直按钮组中可以混合普通按钮和 <code>BvDropdown</code>。通过 <code>toggle-class</code> 统一按钮颜色，并使用
      <code>placement</code> 设置菜单方向：不设置时默认在下方，<code>left-start</code> 和 <code>right-start</code> 分别从按钮左侧和右侧的上边缘展开，
      <code>top-start</code> 则在上方展开。这些方向均支持点击或键盘开关菜单。
    </p>
    <div class="docs-example"><VerticalDropdowns /></div>
    <CodeWrapper :code="VerticalDropdownsCode" />

    <h2 id="api">样式参考<a class="anchor-link" href="#api" aria-label="样式参考"></a></h2>
    <div class="table-responsive">
      <table class="table">
        <thead>
          <tr>
            <th>类名</th>
            <th>说明</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>.btn-group</code></td>
            <td>将按钮横向排列，合并相邻边框，并保留组外侧圆角。</td>
          </tr>
          <tr>
            <td><code>.btn-group-lg</code>、<code>.btn-group-sm</code></td>
            <td>设置按钮组的大号或小号尺寸。</td>
          </tr>
          <tr>
            <td><code>.btn-group-vertical</code></td>
            <td>将按钮组改为垂直排列，并纵向合并相邻边框。</td>
          </tr>
          <tr>
            <td><code>.btn-toolbar</code></td>
            <td>用弹性布局组织多个按钮组和输入组，可配合间距工具类。</td>
          </tr>
          <tr>
            <td><code>.dropdown-toggle</code>、<code>.dropdown-item</code></td>
            <td>为 <code>BvDropdown</code> 的触发按钮添加箭头并设置外观，为菜单项设置滚动项样式。</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p>
      更多样式和用法请阅读
      <a href="https://bootstrap-zh.cn/docs/5.3/components/button-group/">Bootstrap Button group 官方文档</a>。
    </p>
    <DocsPager />
  </article>

  <nav v-scrollspy class="docs-toc" aria-label="本页目录">
    <ul>
      <li><a href="#basic-usage">基本用法</a></li>
      <li><a href="#mixed-styles">混合样式</a></li>
      <li><a href="#outline-buttons">轮廓样式</a></li>
      <li><a href="#toolbar">按钮工具栏</a></li>
      <li><a href="#sizes">尺寸</a></li>
      <li><a href="#with-dropdown">带下拉菜单的按钮组</a></li>
      <li>
        <a href="#vertical-variation">垂直排列</a>
        <ul>
          <li><a href="#vertical-buttons">垂直按钮组</a></li>
          <li><a href="#vertical-dropdowns">带下拉菜单的垂直按钮组</a></li>
        </ul>
      </li>
      <li><a href="#api">样式参考</a></li>
    </ul>
  </nav>
</template>

<script setup>
import BasicUsage from './basic-usage.vue';
import MixedStyles from './mixed-styles.vue';
import WithDropdown from './with-dropdown.vue';
import OutlineButtons from './outline-buttons.vue';
import Sizes from './sizes.vue';
import Toolbar from './toolbar.vue';
import VerticalButtons from './vertical-buttons.vue';
import VerticalDropdowns from './vertical-dropdowns.vue';

import BasicUsageCode from './basic-usage.vue?raw';
import MixedStylesCode from './mixed-styles.vue?raw';
import WithDropdownCode from './with-dropdown.vue?raw';
import OutlineButtonsCode from './outline-buttons.vue?raw';
import SizesCode from './sizes.vue?raw';
import ToolbarCode from './toolbar.vue?raw';
import VerticalButtonsCode from './vertical-buttons.vue?raw';
import VerticalDropdownsCode from './vertical-dropdowns.vue?raw';

import CodeWrapper from '@/components/CodeWrapper.vue';
import DocsPager from '@/components/DocsPager.vue';
import { useSeoMeta } from '@unhead/vue';
import data from '@/assets/data.js';

const title = '按钮组';
const description = '将一系列按钮、链接或下拉菜单组合在同一行中，或将它们垂直堆叠成一列。';

useSeoMeta({
  title: `${title} - ${data.title}`,
  description
});
</script>
