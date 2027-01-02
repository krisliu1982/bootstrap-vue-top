<template>
  <article class="docs-content">
    <h1>{{ title }}</h1>
    <p class="lead">{{ description }}</p>
    <div class="docs-callout docs-callout-info">
      <code>BvOffcanvas</code> 使用 <a href="https://bootstrap-zh.cn/docs/5.3/components/offcanvas/">Bootstrap 抽屉</a> 样式，无需加载 Bootstrap JavaScript。
    </div>

    <h2 id="basic-usage">基础用法<a class="anchor-link" href="#basic-usage" aria-label="基础用法"></a></h2>
    <p>
      调用组件实例的 <code>toggle</code> 方法打开抽屉，调用 <code>show</code> 打开，调用 <code>hide</code> 关闭。默认插槽放置抽屉正文；<code>title</code>
      属性设置标题，页眉中的关闭按钮会自动关闭抽屉。
    </p>
    <div class="docs-example">
      <BasicUsage />
    </div>
    <CodeWrapper :code="BasicUsageCode" />

    <h2 id="static-background">静态背景<a class="anchor-link" href="#static-background" aria-label="静态背景"></a></h2>
    <p>
      设置 <code>backdrop</code> 属性为 <code>static</code> 时，点击抽屉外部不会关闭抽屉，但仍可通过关闭按钮或 <code>Esc</code> 关闭。默认
      <code>backdrop</code> 为 <code>true</code>，点击背景会关闭抽屉；设置为 <code>false</code> 时不渲染背景遮罩。
    </p>
    <div class="docs-example">
      <StaticBackground />
    </div>
    <CodeWrapper :code="StaticBackgroundCode" />

    <h2 id="placement-size">位置和大小<a class="anchor-link" href="#placement-size" aria-label="位置和大小"></a></h2>
    <p>
      通过 <code>offcanvas-class</code> 设置抽屉的位置样式类，可使用
      <code>.offcanvas-start | .offcanvas-end | .offcanvas-top | .offcanvas-bottom</code>。默认值为
      <code>offcanvas offcanvas-start</code>；传入自定义值时会替换默认类，请保留 <code>offcanvas</code> 基础类。通过 <code>offcanvas-style</code> 设置 CSS
      变量来调整宽度或高度，该属性接收 CSS 字符串。
    </p>
    <div class="docs-example">
      <PlacementSize />
    </div>
    <CodeWrapper :code="PlacementSizeCode" />

    <h2 id="responsive">响应式<a class="anchor-link" href="#responsive" aria-label="响应式"></a></h2>
    <p>
      响应式抽屉类会在指定断点及以下隐藏视口外的内容。在该断点以上，其中的内容将照常显示。例如，<code>.offcanvas-lg</code> 在
      <code>lg</code> 断点以下将内容隐藏在抽屉中，而在 <code>lg</code> 断点以上则显示内容。每个断点都有对应的响应式抽屉类。
    </p>
    <ul>
      <li><code>.offcanvas</code></li>
      <li><code>.offcanvas-sm</code></li>
      <li><code>.offcanvas-md</code></li>
      <li><code>.offcanvas-lg</code></li>
      <li><code>.offcanvas-xl</code></li>
      <li><code>.offcanvas-xxl</code></li>
    </ul>
    <p>要制作响应式抽屉，请将 <code>.offcanvas</code> 基础类替换为响应式变体。</p>
    <div class="docs-example">
      <Responsive />
    </div>
    <CodeWrapper :code="ResponsiveCode" />

    <h2 id="event-listener">事件监听<a class="anchor-link" href="#event-listener" aria-label="事件监听"></a></h2>
    <p>
      监听 <code>offcanvas-shown</code> 事件，在抽屉完成打开动画后执行相关操作，例如异步获取数据。当前组件仅声明了这一个事件，不提供
      <code>offcanvas-show</code>、<code>offcanvas-hide</code> 或 <code>offcanvas-hidden</code>。
    </p>
    <div class="docs-example">
      <EventListener />
    </div>
    <CodeWrapper :code="EventListenerCode" />

    <h2 id="behavior">交互与无障碍<a class="anchor-link" href="#behavior" aria-label="交互与无障碍"></a></h2>
    <p>
      抽屉打开时会保存触发焦点、锁定页面滚动并激活焦点陷阱（<code>focus-trap</code>），按 <code>Esc</code> 可关闭。组件设置了 <code>role="dialog"</code> 和
      <code>aria-modal</code>，标题通过
      <code>aria-labelledby</code> 与抽屉关联。若抽屉内容需要自定义页眉、页脚或关闭按钮行为，当前版本暂不支持相应插槽，建议使用默认插槽内容配合标题属性。
    </p>

    <h2 id="api">API<a class="anchor-link" href="#api" aria-label="API"></a></h2>
    <h3 id="props">属性<a class="anchor-link" href="#props" aria-label="BvOffcanvas 属性"></a></h3>
    <div class="table-responsive">
      <table class="table">
        <thead>
          <tr>
            <th>属性</th>
            <th>类型</th>
            <th>默认值</th>
            <th>说明</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>title</code></td>
            <td><code>String</code></td>
            <td><code>'Offcanvas'</code></td>
            <td>显示在页眉中的抽屉标题，同时用于 <code>aria-labelledby</code>。</td>
          </tr>
          <tr>
            <td><code>backdrop</code></td>
            <td><code>String | Boolean</code></td>
            <td><code>true</code></td>
            <td>是否显示背景遮罩。<code>true</code> 为普通遮罩，<code>'static'</code> 为静态遮罩，<code>false</code> 不显示遮罩。</td>
          </tr>
          <tr>
            <td><code>offcanvas-class</code></td>
            <td><code>String</code></td>
            <td><code>'offcanvas offcanvas-start'</code></td>
            <td>抽屉根元素的样式类。可传 Bootstrap 的定位类，并会替换默认值。</td>
          </tr>
          <tr>
            <td><code>offcanvas-style</code></td>
            <td><code>String</code></td>
            <td><code>null</code></td>
            <td>抽屉根元素的内联样式，通常用于设置 <code>--bs-offcanvas-width</code> 或 <code>--bs-offcanvas-height</code>。</td>
          </tr>
        </tbody>
      </table>
    </div>

    <h3 id="events">事件<a class="anchor-link" href="#events" aria-label="BvOffcanvas 事件"></a></h3>
    <div class="table-responsive">
      <table class="table">
        <thead>
          <tr>
            <th>事件</th>
            <th>说明</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>offcanvas-shown</code></td>
            <td>抽屉完成打开过渡后触发。</td>
          </tr>
        </tbody>
      </table>
    </div>

    <h3 id="slots">插槽<a class="anchor-link" href="#slots" aria-label="插槽"></a></h3>
    <div class="table-responsive">
      <table class="table">
        <thead>
          <tr>
            <th>名称</th>
            <th>说明</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>默认插槽</td>
            <td>放置抽屉 <code>.offcanvas-body</code> 中的正文内容。</td>
          </tr>
        </tbody>
      </table>
    </div>

    <h3 id="methods">实例方法<a class="anchor-link" href="#methods" aria-label="实例方法"></a></h3>
    <div class="table-responsive">
      <table class="table">
        <thead>
          <tr>
            <th>方法</th>
            <th>说明</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>show()</code></td>
            <td>打开抽屉。已打开或正在打开时不会重复执行。</td>
          </tr>
          <tr>
            <td><code>hide()</code></td>
            <td>关闭抽屉。已关闭或正在关闭时不会重复执行。</td>
          </tr>
          <tr>
            <td><code>toggle()</code></td>
            <td>已打开时关闭，否则打开。</td>
          </tr>
        </tbody>
      </table>
    </div>

    <p>
      更多样式、尺寸变量和原生用法请阅读
      <a href="https://bootstrap-zh.cn/docs/5.3/components/offcanvas">Bootstrap Offcanvas 官方文档</a>。
    </p>

    <DocsPager />
  </article>

  <nav v-scrollspy class="docs-toc" aria-label="本页目录">
    <ul>
      <li><a href="#basic-usage">基础用法</a></li>
      <li><a href="#static-background">静态背景</a></li>
      <li><a href="#placement-size">位置和大小</a></li>
      <li><a href="#responsive">响应式</a></li>
      <li><a href="#event-listener">事件监听</a></li>
      <li><a href="#behavior">交互与无障碍</a></li>
      <li>
        <a href="#api">API</a>
        <ul>
          <li><a href="#props">属性</a></li>
          <li><a href="#events">事件</a></li>
          <li><a href="#slots">插槽</a></li>
          <li><a href="#methods">实例方法</a></li>
        </ul>
      </li>
    </ul>
  </nav>
</template>

<script setup>
import BasicUsage from './basic-usage.vue';
import EventListener from './event-listener.vue';
import PlacementSize from './placement-size.vue';
import StaticBackground from './static-background.vue';
import Responsive from './responsive.vue';

import BasicUsageCode from './basic-usage.vue?raw';
import EventListenerCode from './event-listener.vue?raw';
import PlacementSizeCode from './placement-size.vue?raw';
import StaticBackgroundCode from './static-background.vue?raw';
import ResponsiveCode from './responsive.vue?raw';

import CodeWrapper from '@/components/CodeWrapper.vue';
import DocsPager from '@/components/DocsPager.vue';
import { useSeoMeta } from '@unhead/vue';
import data from '@/assets/data.js';

const title = '抽屉';
const description = '在项目中构建用于导航、购物车等的隐藏抽屉。';

useSeoMeta({
  title: `${title} - ${data.title}`,
  description
});
</script>
