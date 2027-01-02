<template>
  <article class="docs-content">
    <h1>{{ title }}</h1>
    <p class="lead">{{ description }}</p>
    <div class="docs-callout docs-callout-info">
      <code>BvPopover</code> 使用 Bootstrap Popover 样式，并通过 Floating UI 计算位置，不依赖 Bootstrap JavaScript。触发器是组件内置的按钮，默认插槽用于设置按钮内容。
    </div>

    <h2 id="basic-usage">基础用法<a class="anchor-link" href="#basic-usage" aria-label="基础用法"></a></h2>
    <p>
      通过 <code>title</code> 和 <code>content</code> 属性设置标题与正文，默认触发方式为点击，默认显示在触发器上方。默认插槽设置触发按钮文本；
      <code>trigger-class</code> 可覆盖按钮样式类。
    </p>
    <div class="docs-example"><BasicUsage /></div>
    <CodeWrapper :code="BasicUsageCode" />

    <h2 id="content">标题与内容<a class="anchor-link" href="#content" aria-label="标题与内容"></a></h2>
    <p>
      <code>#title</code> 插槽可替代 <code>title</code> 属性设置标题，<code>#content</code> 插槽可替代 <code>content</code> 属性放置自定义内容。
      未提供插槽时，组件使用对应属性作为内容；标题为空时不渲染标题栏。
    </p>
    <div class="docs-example"><ContentExample /></div>
    <CodeWrapper :code="ContentExampleCode" />

    <h2 id="trigger">触发方式<a class="anchor-link" href="#trigger" aria-label="触发方式"></a></h2>
    <p>
      <code>trigger</code> 支持 <code>click</code>、<code>hover</code> 和 <code>focus</code>，可用空格组合，例如
      <code>trigger="hover focus"</code>。点击组件外部会关闭弹出框；按 <code>Esc</code> 关闭并将焦点返回触发按钮。
      <code>hover</code> 模式在指针离开触发按钮后约 <code>100ms</code> 关闭；浮层本身不会因指针悬停而保持打开。
      <code>disabled</code> 为 <code>true</code> 时禁用触发按钮并阻止打开。
    </p>
    <div class="docs-example"><TriggerExample /></div>
    <CodeWrapper :code="TriggerExampleCode" />

    <h2 id="placement">位置与尺寸<a class="anchor-link" href="#placement" aria-label="位置与尺寸"></a></h2>
    <p>
      <code>placement</code> 可指定弹出框相对触发器的位置和对齐方式。Floating UI 会在空间不足时自动翻转位置，并在视口边缘调整位置；
      因此最终位置可能与请求的位置不同。<code>offset</code> 设置弹出框与触发器的间距，<code>max-width</code> 设置弹出框最大宽度。
    </p>
    <div class="docs-example"><PlacementExample /></div>
    <CodeWrapper :code="PlacementExampleCode" />
    <ul>
      <li><code>top</code>、<code>top-start</code>、<code>top-end</code></li>
      <li><code>right</code>、<code>right-start</code>、<code>right-end</code></li>
      <li><code>bottom</code>、<code>bottom-start</code>、<code>bottom-end</code></li>
      <li><code>left</code>、<code>left-start</code>、<code>left-end</code></li>
    </ul>

    <h2 id="accessibility">无障碍与交互<a class="anchor-link" href="#accessibility" aria-label="无障碍与交互"></a></h2>
    <p>
      触发器是原生按钮，组件会维护 <code>aria-expanded</code> 和弹出框关联属性。弹出框使用 <code>role="dialog"</code>；
      提供标题属性或标题插槽时通过标题建立可访问名称，否则使用 <code>aria-label</code> 属性（默认值为 <code>Popover</code>）。
      使用 hover 触发时，也建议组合 <code>focus</code>，确保键盘用户可以打开内容。
    </p>

    <h2 id="api">API<a class="anchor-link" href="#api" aria-label="弹出框 API"></a></h2>
    <h3 id="props">属性<a class="anchor-link" href="#props" aria-label="弹出框属性"></a></h3>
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
            <td><code>''</code></td>
            <td>弹出框标题；为空且未提供标题插槽时，不渲染标题栏。</td>
          </tr>
          <tr>
            <td><code>content</code></td>
            <td><code>String</code></td>
            <td><code>''</code></td>
            <td>弹出框正文；可由 <code>#content</code> 插槽替代。</td>
          </tr>
          <tr>
            <td><code>aria-label</code></td>
            <td><code>String</code></td>
            <td><code>'Popover'</code></td>
            <td>没有标题时用于设置弹出框的可访问名称；有标题时由标题提供名称。</td>
          </tr>
          <tr>
            <td><code>trigger-class</code></td>
            <td><code>String</code></td>
            <td><code>'btn btn-secondary'</code></td>
            <td>内置触发按钮的样式类。</td>
          </tr>
          <tr>
            <td><code>trigger</code></td>
            <td><code>String</code></td>
            <td><code>'click'</code></td>
            <td>触发方式，可选 <code>click</code>、<code>hover</code>、<code>focus</code>，支持以空格组合多个值。</td>
          </tr>
          <tr>
            <td><code>placement</code></td>
            <td><code>String</code></td>
            <td><code>'top'</code></td>
            <td>期望位置，可选 <code>top</code>、<code>right</code>、<code>bottom</code>、<code>left</code> 及其 <code>-start</code>/<code>-end</code> 对齐变体。</td>
          </tr>
          <tr>
            <td><code>offset</code></td>
            <td><code>Number</code></td>
            <td><code>8</code></td>
            <td>弹出框与触发器之间的间距。</td>
          </tr>
          <tr>
            <td><code>max-width</code></td>
            <td><code>String</code></td>
            <td><code>''</code></td>
            <td>弹出框的最大宽度，接受 CSS 长度值。</td>
          </tr>
          <tr>
            <td><code>disabled</code></td>
            <td><code>Boolean</code></td>
            <td><code>false</code></td>
            <td>禁用触发按钮并阻止通过触发器或 <code>show()</code>/<code>toggle()</code> 打开弹出框。</td>
          </tr>
        </tbody>
      </table>
    </div>

    <h3 id="slots">插槽<a class="anchor-link" href="#slots" aria-label="弹出框插槽"></a></h3>
    <div class="table-responsive">
      <table class="table">
        <thead>
          <tr>
            <th>名称</th>
            <th>说明</th>
            <th>回退内容</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>默认插槽</td>
            <td>触发弹出框的按钮内容。</td>
            <td><code>Show popover</code></td>
          </tr>
          <tr>
            <td><code>#title</code></td>
            <td>弹出框标题。</td>
            <td><code>title</code> 属性</td>
          </tr>
          <tr>
            <td><code>#content</code></td>
            <td>弹出框正文，可放置自定义内容。</td>
            <td><code>content</code> 属性</td>
          </tr>
        </tbody>
      </table>
    </div>

    <h3 id="events">事件<a class="anchor-link" href="#events" aria-label="弹出框事件"></a></h3>
    <p>组件没有声明自定义事件；如需通过代码控制显示状态，请使用下方的实例方法。</p>

    <h3 id="methods">实例方法<a class="anchor-link" href="#methods" aria-label="弹出框实例方法"></a></h3>
    <p>在父组件中通过模板引用获取实例，再调用 <code>popoverRef.value.show()</code>、<code>hide()</code> 或 <code>toggle()</code> 控制弹出框。</p>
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
            <td>显示弹出框；<code>disabled</code> 为 <code>true</code> 时不执行。</td>
          </tr>
          <tr>
            <td><code>hide()</code></td>
            <td>关闭弹出框。</td>
          </tr>
          <tr>
            <td><code>toggle()</code></td>
            <td>切换弹出框显示状态；<code>disabled</code> 为 <code>true</code> 时不执行。</td>
          </tr>
        </tbody>
      </table>
    </div>

    <p>更多样式和 Bootstrap 原生 Popover 用法请参阅 <a href="https://bootstrap-zh.cn/docs/5.3/components/popovers/">Bootstrap Popovers 文档</a>。</p>
    <DocsPager />
  </article>

  <nav v-scrollspy class="docs-toc" aria-label="本页目录">
    <ul>
      <li><a href="#basic-usage">基础用法</a></li>
      <li><a href="#content">标题与内容</a></li>
      <li><a href="#trigger">触发方式</a></li>
      <li><a href="#placement">位置与尺寸</a></li>
      <li><a href="#accessibility">无障碍与交互</a></li>
      <li>
        <a href="#api">API</a>
        <ul>
          <li><a href="#props">属性</a></li>
          <li><a href="#slots">插槽</a></li>
          <li><a href="#events">事件</a></li>
          <li><a href="#methods">实例方法</a></li>
        </ul>
      </li>
    </ul>
  </nav>
</template>

<script setup>
import BasicUsage from './basic-usage.vue';
import ContentExample from './content.vue';
import PlacementExample from './placement.vue';
import TriggerExample from './trigger.vue';

import BasicUsageCode from './basic-usage.vue?raw';
import ContentExampleCode from './content.vue?raw';
import PlacementExampleCode from './placement.vue?raw';
import TriggerExampleCode from './trigger.vue?raw';

import CodeWrapper from '@/components/CodeWrapper.vue';
import DocsPager from '@/components/DocsPager.vue';
import { useSeoMeta } from '@unhead/vue';
import data from '@/assets/data.js';

const title = '弹出框';
const description = '使用基于 Bootstrap 样式、由 Floating UI 定位的 Vue 弹出框组件。';

useSeoMeta({
  title: `${title} - ${data.title}`,
  description
});
</script>
