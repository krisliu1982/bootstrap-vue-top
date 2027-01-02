<template>
  <article class="docs-content">
    <h1>滚动监听</h1>
    <p class="lead">根据滚动位置自动更新导航或列表组组件，以指示视口中当前处于活动状态的链接。</p>
    <div class="docs-callout docs-callout-info">
      <code>v-scrollspy</code> 是 BootstrapVueTop 提供的 Vue 指令，使用浏览器原生 <code>IntersectionObserver</code> 观察锚点目标，不依赖 Bootstrap ScrollSpy JavaScript。
      指令只切换链接的 <code>.active</code> 类，不会自动滚动页面。
    </div>

    <h2 id="basic-usage">基础用法<a class="anchor-link" href="#basic-usage" aria-label="基础用法"></a></h2>
    <p>
      将指令放在包含导航链接的父元素上。指令会查找该元素内部的 <code>&lt;a href&gt;</code>，并在对应锚点目标进入观察区域时，为指向该目标的链接添加
      <code>.active</code> 类。它可用于 Bootstrap 的
      <a href="https://bootstrap-zh.cn/docs/5.3/components/navs-tabs/">导航组件</a>、
      <a href="https://bootstrap-zh.cn/docs/5.3/components/list-group/">列表组</a>或普通链接列表。
    </p>
    <ul>
      <li>
        链接的 <code>href</code> 必须指向当前页面中存在的元素 ID，例如 <code>&lt;a href="#section-a"&gt;</code> 对应
        <code>&lt;section id="section-a"&gt;</code>。外部链接、不同路径或查询参数的链接、缺少目标的锚点会被忽略。
      </li>
      <li>
        默认观察视口（<code>&lt;body&gt;</code>）；也可以将可滚动元素的 <code>id</code> 作为指令值。自定义容器应具有明确高度和纵向滚动能力，并在挂载指令前存在于页面中。
      </li>
      <li>
        如果自定义滚动容器内没有可聚焦元素，请添加 <code>tabindex="0"</code>，让键盘用户可以聚焦并滚动该区域。
      </li>
    </ul>
    <div class="docs-example">
      <BasicUsage />
    </div>
    <CodeWrapper :code="BasicUsageCode" />

    <h2 id="container">滚动容器<a class="anchor-link" href="#container" aria-label="滚动容器"></a></h2>
    <p>
      不传指令值时，指令观察整个页面视口。传入容器 ID 后，指令在该容器内观察目标；ID 必须能在指令挂载时通过
      <code>document.getElementById</code> 找到，否则不会创建观察器。
    </p>
    <div class="table-responsive">
      <table class="table">
        <thead>
          <tr>
            <th>写法</th>
            <th>观察范围</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>v-scrollspy</code></td>
            <td>页面视口（默认）。</td>
          </tr>
          <tr>
            <td><code>v-scrollspy="'container-id'"</code></td>
            <td>ID 为 <code>container-id</code> 的元素。</td>
          </tr>
        </tbody>
      </table>
    </div>

    <h2 id="behavior">激活状态与限制<a class="anchor-link" href="#behavior" aria-label="激活状态与限制"></a></h2>
    <ul>
      <li>观察区域上下各缩进 <code>50px</code>；当目标进入该区域时，对应链接添加 <code>.active</code>，其他已管理的链接移除该类。</li>
      <li>多个链接指向同一目标时，这些链接会同时获得 <code>.active</code>。</li>
      <li>链接和目标在指令挂载时收集；之后动态新增或替换的链接、目标不会自动加入观察。</li>
      <li>指令只管理 <code>.active</code> 样式类，不会设置 <code>aria-current</code> 等 ARIA 状态；需要时应由应用另外维护。</li>
    </ul>

    <h2 id="accessibility">无障碍<a class="anchor-link" href="#accessibility" aria-label="无障碍"></a></h2>
    <p>
      确保滚动容器可通过键盘聚焦，并为导航提供有意义的可见文本。可通过 CSS 为 <code>.active</code> 链接呈现当前状态；
      若该状态对辅助技术用户也很重要，请同步设置合适的 ARIA 属性。
    </p>
    <DocsPager />
  </article>

  <nav v-scrollspy class="docs-toc" aria-label="本页目录">
    <ul>
      <li><a href="#basic-usage">基础用法</a></li>
      <li><a href="#container">滚动容器</a></li>
      <li><a href="#behavior">激活状态与限制</a></li>
      <li><a href="#accessibility">无障碍</a></li>
    </ul>
  </nav>
</template>

<script setup>
import BasicUsage from './basic-usage.vue';
import BasicUsageCode from './basic-usage.vue?raw';

import CodeWrapper from '@/components/CodeWrapper.vue';
import DocsPager from '@/components/DocsPager.vue';
import { useSeoMeta } from '@unhead/vue';
import data from '@/assets/data.js';

const title = '滚动监听';
const description = '根据滚动位置自动更新导航或列表组组件，以指示视口中当前处于活动状态的链接。';

useSeoMeta({
  title: `${title} - ${data.title}`,
  description
});
</script>
