<template>
  <article class="docs-content">
    <h1>{{ title }}</h1>
    <p class="lead">{{ description }}</p>
    <div class="docs-callout docs-callout-info">
      当前库没有封装导航栏组件，可以直接使用 <a href="https://bootstrap-zh.cn/docs/5.3/components/navbar/">Bootstrap Navbar</a> 的样式类。本页示例均使用 Vue
      模板；响应式折叠菜单使用 <code>v-collapse</code>，下拉菜单使用 <code>BvDropdown</code>，不需要引入 Bootstrap JavaScript。
    </div>
    <p>下例的布局与 Bootstrap 官网的基础导航栏对应。窄屏时菜单折叠到菜单按钮中， <code>.navbar-expand-lg</code> 从 <code>992px</code> 起横向展开。</p>

    <h2 id="basic-usage">基础导航栏<a class="anchor-link" href="#basic-usage" aria-label="基础导航栏"></a></h2>
    <p>
      使用 <code>.navbar</code> 作为根元素，<code>.navbar-brand</code> 放置品牌，<code>.navbar-nav</code> 与
      <code>.nav-link</code> 组织链接，搜索表单随菜单一起折叠。触发器通过 <code>v-collapse</code> 绑定菜单的 ID（不带 <code>#</code>），并用同样的
      <code>aria-controls</code> 与 <code>aria-expanded</code> 标识关联和状态。
    </p>
    <div class="docs-example"><BasicUsage /></div>
    <CodeWrapper :code="BasicUsageCode" />
    <p>
      <code>BvDropdown</code> 只接管下拉菜单，导航链接仍由
      <code>.nav-link</code> 提供样式。示例通过自定义触发按钮类名得到导航菜单项的外观，搜索表单仅做演示，提交
      <code>@submit.prevent</code> 会阻止页面刷新。旧版导航栏的 <code>data-bs-toggle="dropdown"</code> 链接不能在未加载 Bootstrap JavaScript 时打开菜单。
    </p>

    <h2 id="brand">品牌<a class="anchor-link" href="#brand" aria-label="品牌"></a></h2>
    <p>
      品牌区域使用 <code>.navbar-brand</code>，默认会随普通图片自适应高度，可加入图标、文字或
      <code>&lt;img&gt;</code>。图标只是装饰时不附加文字说明，避免屏幕阅读器重复朗读。
    </p>
    <div class="docs-example"><Brand /></div>
    <CodeWrapper :code="BrandCode" />

    <h2 id="color-schemes">颜色与主题<a class="anchor-link" href="#color-schemes" aria-label="颜色与主题"></a></h2>
    <p>
      使用 <code>.bg-primary</code>、<code>.bg-light</code>、<code>.bg-dark</code> 等背景工具类。深色背景搭配
      <code>data-bs-theme="dark"</code>，使品牌、链接和菜单按钮适配深色主题；
      <code>.navbar-dark</code> 也可用于兼容旧版主题类。浅色背景保留默认主题。不要只修改背景而忽略文字对比和焦点可见性。
    </p>
    <div class="docs-example"><ColorSchemes /></div>
    <CodeWrapper :code="ColorSchemesCode" />

    <h2 id="containers">布局容器<a class="anchor-link" href="#containers" aria-label="布局容器"></a></h2>
    <p>
      在 <code>.navbar</code> 中放置 <code>.container-fluid</code> 可横向占满可用空间；放置有最大宽度的
      <code>.container</code> 可按响应式断点对齐页面内容。不要把两种容器同时当成直接子元素；搜索和导航内容应放在同一个容器中。若导航栏本身不折叠，底部示例不使用
      <code>.navbar-expand-*</code>，链接会纵向排列。
    </p>
    <div class="docs-example"><Containers /></div>
    <CodeWrapper :code="ContainersCode" />

    <h2 id="text-and-forms">导航文本与表单<a class="anchor-link" href="#text-and-forms" aria-label="导航文本与表单"></a></h2>
    <p>
      使用 <code>.navbar-text</code> 放置文字提示，使其与导航链接的间距和对齐方式一致。<code>.align-items-baseline</code> 可使文本和品牌基线对齐；搜索表单使用
      <code>.d-flex</code> 将输入框和按钮放在同一行，在窄屏中为表单留出空间。表单提交和链接跳转只作演示。
    </p>
    <div class="docs-example"><TextAndForms /></div>
    <CodeWrapper :code="TextAndFormsCode" />

    <h2 id="placement">定位<a class="anchor-link" href="#placement" aria-label="定位"></a></h2>
    <p>
      <code>.fixed-top</code> 与 <code>.fixed-bottom</code> 分别将导航栏固定到视口顶部或底部，脱离正常文档流，可能遮挡页面内容，应为主内容预留间距。
      <code>.sticky-top</code>
      则随正常文档流滚动，到达指定位置后吸附。下例演示固定于底部的导航栏。页面滚动时它始终停留在视口底部，右侧是演示占位元素，不属于菜单。
    </p>
    <div class="docs-example"><Placement /></div>
    <CodeWrapper :code="PlacementCode" />

    <h2 id="sticky">吸顶导航栏<a class="anchor-link" href="#sticky" aria-label="吸顶导航栏"></a></h2>
    <p>
      为导航栏添加 <code>.sticky-top</code>。下例的滚动区域限制了高度，因此可以观察导航栏在区域内吸附并随内容滚出。使用
      <code>position: sticky</code> 时，祖先元素的滚动容器和溢出设置会影响吸附效果；导航栏宽度取其直接容器，可使用
      <code>.w-100</code> 或放在占满宽度的容器内。锚点跳转时，可为滚动容器设置
      <code>scroll-padding-top</code>，避免标题被吸附的导航栏遮挡。此示例的链接只用于演示，不包含页面内锚点。
    </p>
    <div class="docs-example"><Sticky /></div>
    <CodeWrapper :code="StickyCode" />

    <h2 id="nav">导航链接、下拉菜单与表单<a class="anchor-link" href="#nav" aria-label="导航链接、下拉菜单与表单"></a></h2>
    <p>
      可将 <code>.navbar-nav</code>、<code>.nav-link</code>、<code>.nav-item</code> 与
      <code>.navbar-brand</code> 等类搭配，组织常规导航项。链接自身提供导航，下拉菜单不替代主链接。 官网示例的下拉菜单由 Bootstrap JavaScript
      提供，下面的下拉菜单改用 <code>BvDropdown</code>。搜索按钮和菜单项仅用于交互演示，不连接真实页面。
    </p>
    <div class="docs-example"><Nav /></div>
    <CodeWrapper :code="NavCode" />

    <h2 id="offcanvas">抽屉导航<a class="anchor-link" href="#offcanvas" aria-label="抽屉导航"></a></h2>
    <p>
      使用 <code>BvOffcanvas</code> 创建右侧导航抽屉，将 <code>offcanvas-class</code> 设置为 <code>offcanvas offcanvas-end</code>，标题通过
      <code>title</code> 传入，导航内容放在默认插槽中。点击导航栏的菜单按钮，通过组件实例的 <code>toggle()</code> 方法切换抽屉；无需
      <code>data-bs-toggle</code> 或 Bootstrap JavaScript。
    </p>
    <p>
      抽屉打开后会锁定页面滚动并捕获焦点，可使用关闭按钮、背景遮罩或 <code>Esc</code> 关闭。示例监听
      <code>offcanvas-shown</code> 事件，在打开动画结束后将焦点返回导航按钮。
    </p>
    <div class="docs-example"><Offcanvas /></div>
    <CodeWrapper :code="OffcanvasCode" />

    <h2 id="responsive">响应式断点与常见问题<a class="anchor-link" href="#responsive" aria-label="响应式断点与常见问题"></a></h2>
    <div class="table-responsive">
      <table class="table">
        <thead>
          <tr>
            <th>类名</th>
            <th>菜单横向展开的最小视口宽度</th>
            <th>窄于该宽度时</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>.navbar-expand-sm</code></td>
            <td><code>576px</code></td>
            <td>使用折叠菜单按钮</td>
          </tr>
          <tr>
            <td><code>.navbar-expand-md</code></td>
            <td><code>768px</code></td>
            <td>使用折叠菜单按钮</td>
          </tr>
          <tr>
            <td><code>.navbar-expand-lg</code></td>
            <td><code>992px</code></td>
            <td>使用折叠菜单按钮</td>
          </tr>
          <tr>
            <td><code>.navbar-expand-xl</code></td>
            <td><code>1200px</code></td>
            <td>使用折叠菜单按钮</td>
          </tr>
          <tr>
            <td><code>.navbar-expand-xxl</code></td>
            <td><code>1400px</code></td>
            <td>使用折叠菜单按钮</td>
          </tr>
          <tr>
            <td><code>.navbar-expand</code></td>
            <td>始终横向展开</td>
            <td>不适用，且隐藏菜单按钮</td>
          </tr>
        </tbody>
      </table>
    </div>
    <ul>
      <li>
        在本库中，导航栏的折叠菜单应使用 <code>v-collapse</code>。它只切换高度，不会像 Bootstrap 的 JavaScript
        折叠插件那样自动隐藏其他已打开的菜单；需要自动收起其他菜单时，由业务逻辑管理。
      </li>
      <li>
        折叠菜单中的展开、收起按钮应使用 <code>type="button"</code> 并设置可辨识的
        <code>aria-label</code> 或文本。菜单展开后，在小视口中检查是否还能看到该按钮以及当前获得焦点的菜单项。
      </li>
      <li>
        导航栏使用主题变量控制链接、悬停和禁用状态，不要覆写全部链接颜色。品牌只是普通链接时，可用 <code>aria-label</code> 为其补充用途，图片提供
        <code>alt</code> 文本。使用 <code>aria-current="page"</code> 标示当前页，禁用链接使用 <code>.disabled</code> 与
        <code>aria-disabled="true"</code>，不要添加会跳转的 <code>href</code>。
      </li>
      <li>
        固定或吸顶的导航栏不会自动为内容腾出空间。包含多个独立折叠菜单时，请为每个菜单设置不同的 <code>id</code> 并使用对应的
        <code>v-collapse</code> 绑定；不要把所有导航面板都绑定到同一个目标。
      </li>
    </ul>
    <p>
      更多布局和辅助类可参考 <code>Bootstrap Navbar</code> 官方文档的 <a href="https://bootstrap-zh.cn/docs/5.3/components/navbar/#containers">容器</a>与
      <a href="https://bootstrap-zh.cn/docs/5.3/helpers/position/">定位工具</a>章节。使用其他原生 Bootstrap
      交互插件（如下拉菜单、抽屉、标签页）时，需要按项目情况引入 Bootstrap JavaScript 或在 Vue 中改用对应的组件。
    </p>
    <DocsPager />
  </article>

  <nav v-scrollspy class="docs-toc" aria-label="本页目录">
    <ul>
      <li><a href="#basic-usage">基础导航栏</a></li>
      <li><a href="#brand">品牌</a></li>
      <li><a href="#color-schemes">颜色与主题</a></li>
      <li><a href="#containers">布局容器</a></li>
      <li><a href="#text-and-forms">导航文本与表单</a></li>
      <li><a href="#placement">定位</a></li>
      <li><a href="#sticky">吸顶导航栏</a></li>
      <li><a href="#nav">导航链接、下拉菜单与表单</a></li>
      <li><a href="#offcanvas">抽屉导航</a></li>
      <li><a href="#responsive">响应式断点与常见问题</a></li>
    </ul>
  </nav>
</template>

<script setup>
import BasicUsage from './basic-usage.vue';
import Brand from './brand.vue';
import ColorSchemes from './color-schemes.vue';
import Containers from './containers.vue';
import Nav from './nav.vue';
import Offcanvas from './offcanvas.vue';
import Placement from './placement.vue';
import Sticky from './sticky.vue';
import TextAndForms from './text-and-forms.vue';

import BasicUsageCode from './basic-usage.vue?raw';
import BrandCode from './brand.vue?raw';
import ColorSchemesCode from './color-schemes.vue?raw';
import ContainersCode from './containers.vue?raw';
import NavCode from './nav.vue?raw';
import OffcanvasCode from './offcanvas.vue?raw';
import PlacementCode from './placement.vue?raw';
import StickyCode from './sticky.vue?raw';
import TextAndFormsCode from './text-and-forms.vue?raw';

import CodeWrapper from '@/components/CodeWrapper.vue';
import DocsPager from '@/components/DocsPager.vue';
import { useSeoMeta } from '@unhead/vue';
import data from '@/assets/data.js';

const title = '导航栏';
const description = '使用 Bootstrap 5.3 样式构建响应式导航栏，包含品牌、主题、容器、文本与表单、定位和折叠菜单。';

useSeoMeta({
  title: `${title} - ${data.title}`,
  description
});
</script>
