<template>
  <article class="docs-content">
    <h1>{{ title }}</h1>
    <p class="lead">{{ description }}</p>
    <div class="docs-callout docs-callout-info">
      折叠面板使用 <a href="https://bootstrap-zh.cn/docs/5.3/components/accordion/">Bootstrap Accordion</a> 样式，展开与收起动画由组件实现，无需引入 Bootstrap
      的 JavaScript 插件。
    </div>

    <h2 id="basic-usage">基础用法<a class="anchor-link" href="#basic-usage" aria-label="基础用法"></a></h2>
    <p>
      使用 <code>BvAccordion</code> 和 <code>BvAccordionItem</code> 组合折叠面板。使用 <code>default-active-index</code>
      设置初始展开的面板索引，省略时不展开任何面板。默认仅保持一个面板展开，再次点击已展开的面板可将其收起。
    </p>
    <div class="docs-example"><BasicUsage /></div>
    <CodeWrapper :code="BasicUsageCode" />

    <h2 id="always">允许同时展开<a class="anchor-link" href="#always" aria-label="允许同时展开"></a></h2>
    <p>添加 <code>always</code> 属性后，可以同时展开多个面板；展开新面板时不会收起其他已展开的面板，点击已展开的面板可将其收起。</p>
    <div class="docs-example"><AlwaysOpen /></div>
    <CodeWrapper :code="AlwaysOpenCode" />

    <h2 id="flush-style">贴边显示<a class="anchor-link" href="#flush-style" aria-label="贴边显示"></a></h2>
    <p>添加 <code>.accordion-flush</code> 样式类到 <code>accordion-class</code> 属性上，移除部分边框和圆角，使折叠面板与其父容器边缘贴合。</p>
    <div class="docs-example bg-body-secondary"><FlushStyle /></div>
    <CodeWrapper :code="FlushStyleCode" />

    <h2 id="api">API<a class="anchor-link" href="#api" aria-label="API"></a></h2>
    <h3 id="accordion-props">BvAccordion 属性<a class="anchor-link" href="#accordion-props" aria-label="BvAccordion 属性"></a></h3>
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
            <td><code>accordion-class</code></td>
            <td><code>String</code></td>
            <td><code>null</code></td>
            <td>添加到根元素的样式类。</td>
          </tr>
          <tr>
            <td><code>always</code></td>
            <td><code>Boolean</code></td>
            <td><code>false</code></td>
            <td>是否允许同时展开多个面板。设置为 <code>true</code> 时，展开新面板不会收起其他面板。</td>
          </tr>
          <tr>
            <td><code>default-active-index</code></td>
            <td><code>Array</code></td>
            <td><code>[]</code></td>
            <td>初始展开的面板索引。</td>
          </tr>
        </tbody>
      </table>
    </div>

    <h3 id="accordion-item-props">BvAccordionItem 属性<a class="anchor-link" href="#accordion-item-props" aria-label="BvAccordionItem 属性"></a></h3>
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
            <td><code>header</code></td>
            <td><code>String</code></td>
            <td><code>'Header'</code></td>
            <td>折叠面板的标题文本。</td>
          </tr>
        </tbody>
      </table>
    </div>

    <h3 id="slots">插槽<a class="anchor-link" href="#slots" aria-label="插槽"></a></h3>
    <div class="table-responsive">
      <table class="table">
        <thead>
          <tr>
            <th>组件</th>
            <th>插槽</th>
            <th>说明</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>BvAccordion</code></td>
            <td>默认插槽</td>
            <td>放置 <code>BvAccordionItem</code>。</td>
          </tr>
          <tr>
            <td><code>BvAccordionItem</code></td>
            <td>默认插槽</td>
            <td>面板展开时显示的内容。</td>
          </tr>
        </tbody>
      </table>
    </div>

    <DocsPager />
  </article>

  <nav v-scrollspy class="docs-toc" aria-label="本页目录">
    <ul>
      <li><a href="#basic-usage">基础用法</a></li>
      <li><a href="#always">允许同时展开</a></li>
      <li><a href="#flush-style">贴边显示</a></li>
      <li><a href="#api">API</a></li>
    </ul>
  </nav>
</template>

<script setup>
import AlwaysOpen from './always-open.vue';
import BasicUsage from './basic-usage.vue';
import FlushStyle from './flush-style.vue';

import AlwaysOpenCode from './always-open.vue?raw';
import BasicUsageCode from './basic-usage.vue?raw';
import FlushStyleCode from './flush-style.vue?raw';

import CodeWrapper from '@/components/CodeWrapper.vue';
import DocsPager from '@/components/DocsPager.vue';
import { useSeoMeta } from '@unhead/vue';
import data from '@/assets/data.js';

const title = '折叠面板';
const description = '使用 Bootstrap 样式和 Vue，创建可垂直展开和收起的折叠面板。';

useSeoMeta({
  title: `${title} - ${data.title}`,
  description
});
</script>
