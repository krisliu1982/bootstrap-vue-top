<template>
  <article class="docs-content">
    <h1>{{ title }}</h1>
    <p class="lead">{{ description }}</p>

    <h2 id="base-mode">基础模式<a class="anchor-link" href="#base-mode" aria-label="基础模式"></a></h2>
    <p>设置 <code>mode="base"</code>（默认值）显示页码、上一页和下一页。通过 <code>current-page</code> 与 <code>page-size</code> 指定当前页和每页条数，并监听 <code>current-change</code> 更新当前页。</p>
    <div class="docs-example"><BaseMode /></div>
    <CodeWrapper :code="BaseModeCode" />

    <h2 id="full-mode">全量模式<a class="anchor-link" href="#full-mode" aria-label="全量模式"></a></h2>
    <p>设置 <code>mode="full"</code>，在基础页码导航之外显示总条数、每页条数选择器和跳页输入框。选择每页条数时触发 <code>size-change</code>；跳页输入框仅在总页数大于 <code>pager-count</code> 时显示。</p>
    <div class="docs-example"><FullMode /></div>
    <CodeWrapper :code="FullModeCode" />

    <h2 id="simple-mode">简单模式<a class="anchor-link" href="#simple-mode" aria-label="简单模式"></a></h2>
    <p>设置 <code>mode="simple"</code>，以“当前页/总页数”替代页码列表；上一页和下一页仍可使用。</p>
    <div class="docs-example"><SimpleMode /></div>
    <CodeWrapper :code="SimpleModeCode" />

    <h2 id="alignment">横向对齐<a class="anchor-link" href="#alignment" aria-label="横向对齐"></a></h2>
    <p>通过 <code>position</code> 属性改变横向对齐方向：<code>start</code>（默认）靠左，<code>center</code> 居中，<code>end</code> 靠右。</p>
    <div class="docs-example"><Alignment /></div>
    <CodeWrapper :code="AlignmentCode" />

    <h2 id="optional-size">可选尺寸<a class="anchor-link" href="#optional-size" aria-label="可选尺寸"></a></h2>
    <p>通过 <code>size</code> 属性改变分页及全量模式附属控件的尺寸，可选 <code>sm</code>、<code>md</code>（默认）和 <code>lg</code>。</p>
    <div class="docs-example"><OptionalSize /></div>
    <CodeWrapper :code="OptionalSizeCode" />

    <h2 id="optional-pager-count">可选页码数<a class="anchor-link" href="#optional-pager-count" aria-label="可选页码数"></a></h2>
    <p>通过 <code>pager-count</code> 属性设置页码窗口的数量，允许值为 <code>5</code> 到 <code>21</code> 的奇数，默认是 <code>5</code>。当前页附近的页码会随当前页变化。</p>
    <div class="docs-example"><OptionalPagerCount /></div>
    <CodeWrapper :code="OptionalPagerCountCode" />

    <h2 id="style">样式说明<a class="anchor-link" href="#style" aria-label="样式说明"></a></h2>
    <p>
      分页组件使用 <a href="https://bootstrap-zh.cn/docs/5.3/components/pagination/">Bootstrap 分页</a> 样式。全量模式的附属控件使用 <a href="https://bootstrap-zh.cn/docs/5.3/forms/select/">Bootstrap 下拉选择框</a> 和 <a href="https://bootstrap-zh.cn/docs/5.3/forms/input-group/">Bootstrap 输入框组</a> 样式。
    </p>

    <h2 id="api">API<a class="anchor-link" href="#api" aria-label="分页 API"></a></h2>
    <h3 id="props">属性<a class="anchor-link" href="#props" aria-label="分页属性"></a></h3>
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
            <td><code>mode</code></td>
            <td><code>String</code></td>
            <td><code>'base'</code></td>
            <td>分页模式，可选 <code>simple</code>、<code>base</code> 或 <code>full</code>。</td>
          </tr>
          <tr>
            <td><code>total</code></td>
            <td><code>Number</code></td>
            <td><code>0</code></td>
            <td>数据总条数，用于计算总页数。</td>
          </tr>
          <tr>
            <td><code>current-page</code></td>
            <td><code>Number</code></td>
            <td><code>1</code></td>
            <td>当前页码，从 <code>1</code> 开始；应为整数且不超出总页数。</td>
          </tr>
          <tr>
            <td><code>page-size</code></td>
            <td><code>Number</code></td>
            <td><code>20</code></td>
            <td>每页条数，可选 <code>10</code>、<code>20</code>、<code>50</code> 或 <code>100</code>。</td>
          </tr>
          <tr>
            <td><code>pager-count</code></td>
            <td><code>Number</code></td>
            <td><code>5</code></td>
            <td>页码窗口大小，可选 <code>5</code> 到 <code>21</code> 的奇数。</td>
          </tr>
          <tr>
            <td><code>size</code></td>
            <td><code>String</code></td>
            <td><code>'md'</code></td>
            <td>组件尺寸，可选 <code>sm</code>、<code>md</code> 或 <code>lg</code>。</td>
          </tr>
          <tr>
            <td><code>position</code></td>
            <td><code>String</code></td>
            <td><code>'start'</code></td>
            <td>横向对齐方式，可选 <code>start</code>、<code>center</code> 或 <code>end</code>。</td>
          </tr>
        </tbody>
      </table>
    </div>

    <h3 id="events">事件<a class="anchor-link" href="#events" aria-label="分页事件"></a></h3>
    <div class="table-responsive">
      <table class="table">
        <thead>
          <tr>
            <th>事件</th>
            <th>参数</th>
            <th>说明</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>current-change</code></td>
            <td><code>page: Number</code></td>
            <td>点击页码、上一页、下一页或确认跳页时触发，参数为目标页码。</td>
          </tr>
          <tr>
            <td><code>size-change</code></td>
            <td><code>size: Number</code></td>
            <td>全量模式切换每页条数时触发，参数为所选条数。</td>
          </tr>
        </tbody>
      </table>
    </div>
    <DocsPager />
  </article>

  <nav v-scrollspy class="docs-toc" aria-label="本页目录">
    <ul>
      <li><a href="#base-mode">基础模式</a></li>
      <li><a href="#full-mode">全量模式</a></li>
      <li><a href="#simple-mode">简单模式</a></li>
      <li><a href="#alignment">横向对齐</a></li>
      <li><a href="#optional-size">可选尺寸</a></li>
      <li><a href="#optional-pager-count">可选页码数</a></li>
      <li><a href="#style">样式说明</a></li>
      <li>
        <a href="#api">API</a>
        <ul>
          <li><a href="#props">属性</a></li>
          <li><a href="#events">事件</a></li>
        </ul>
      </li>
    </ul>
  </nav>
</template>

<script setup>
import Alignment from './alignment.vue';
import BaseMode from './base-mode.vue';
import FullMode from './full-mode.vue';
import SimpleMode from './simple-mode.vue';
import OptionalSize from './optional-size.vue';
import OptionalPagerCount from './optional-pager-count.vue';

import AlignmentCode from './alignment.vue?raw';
import BaseModeCode from './base-mode.vue?raw';
import FullModeCode from './full-mode.vue?raw';
import SimpleModeCode from './simple-mode.vue?raw';
import OptionalSizeCode from './optional-size.vue?raw';
import OptionalPagerCountCode from './optional-pager-count.vue?raw';

import CodeWrapper from '@/components/CodeWrapper.vue';
import DocsPager from '@/components/DocsPager.vue';
import { useSeoMeta } from '@unhead/vue';
import data from '@/assets/data.js';

const title = '分页';
const description = '为数据列表提供分页导航，可选择基础、全量或简单分页模式。';

useSeoMeta({
  title: `${title} - ${data.title}`,
  description
});
</script>
