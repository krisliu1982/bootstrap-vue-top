<template>
  <article class="docs-content">
    <h1>{{ title }}</h1>
    <p class="lead">{{ description }}</p>
    <div class="docs-callout docs-callout-info">
      警示框使用 <a href="https://bootstrap-zh.cn/docs/5.3/components/alerts/">Bootstrap Alert</a> 样式，本组件库未对其提供额外的 Vue 封装。
    </div>

    <h2 id="basic-usage">基础用法<a class="anchor-link" href="#basic-usage" aria-label="基础用法"></a></h2>
    <p>
      使用 <code>.alert</code> 搭配上下文样式类（如 <code>.alert-primary</code>）创建警示框。提供八种上下文样式：
      <code>.alert-primary</code>、<code>.alert-secondary</code>、<code>.alert-success</code>、<code>.alert-danger</code>、
      <code>.alert-warning</code>、<code>.alert-info</code>、<code>.alert-light</code> 和 <code>.alert-dark</code>。
    </p>
    <div class="docs-example"><BasicUsage /></div>
    <CodeWrapper :code="BasicUsageCode" />

    <h2 id="alert-link">链接颜色<a class="anchor-link" href="#alert-link" aria-label="链接颜色"></a></h2>
    <p>在警示框内为链接添加 <code>.alert-link</code>，使链接颜色与该警示框的上下文样式相匹配。</p>
    <div class="docs-example"><AlertLink /></div>
    <CodeWrapper :code="AlertLinkCode" />

    <h2 id="additional-content">附加内容<a class="anchor-link" href="#additional-content" aria-label="附加内容"></a></h2>
    <p>警示框内可以放置标题、段落和分隔线，使用 <code>.alert-heading</code> 设置标题样式，使用间距工具类控制内容间距。</p>
    <div class="docs-example"><AdditionalContent /></div>
    <CodeWrapper :code="AdditionalContentCode" />

    <h2 id="icons">图标<a class="anchor-link" href="#icons" aria-label="图标"></a></h2>
    <p>警示框内可以放置图标，使用 <code>.d-flex</code> 和 <code>.align-items-center</code> 将图标与文本水平对齐。</p>
    <div class="docs-example"><Icons /></div>
    <CodeWrapper :code="IconsCode" />

    <h2 id="dismissible">关闭警示框<a class="anchor-link" href="#dismissible" aria-label="关闭警示框"></a></h2>
    <p>
      为警示框添加 <code>.alert-dismissible</code> 并放置关闭按钮，为按钮设置可访问的 <code>aria-label</code>。使用 Vue 的
      <code>&lt;Transition&gt;</code> 包裹警示框，并通过 <code>v-if</code> 控制显示；点击按钮后将 <code>visible</code> 设为
      <code>false</code>，关闭时会应用系统内置的 <code>bv-fadeIn</code> 淡出过渡，过渡结束后移除元素。
    </p>
    <div class="docs-example"><Dismissible /></div>
    <CodeWrapper :code="DismissibleCode" />

    <h2 id="api">样式与属性<a class="anchor-link" href="#api" aria-label="样式与属性"></a></h2>
    <div class="table-responsive">
      <table class="table">
        <thead>
          <tr>
            <th>类名或属性</th>
            <th>类型</th>
            <th>说明</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>.alert</code></td>
            <td>基础样式</td>
            <td>提供警示框的布局、间距和基础外观。</td>
          </tr>
          <tr>
            <td><code>.alert-{context}</code></td>
            <td>上下文样式</td>
            <td>设置警示框的颜色，支持上述八种上下文值。</td>
          </tr>
          <tr>
            <td><code>.alert-heading</code></td>
            <td>标题样式</td>
            <td>使标题的样式与警示框上下文匹配。</td>
          </tr>
          <tr>
            <td><code>.alert-link</code></td>
            <td>链接样式</td>
            <td>使警示框内的链接样式与警示框上下文匹配。</td>
          </tr>
          <tr>
            <td><code>.alert-dismissible</code></td>
            <td>关闭样式</td>
            <td>为关闭按钮预留空间。</td>
          </tr>
          <tr>
            <td><code>role="alert"</code></td>
            <td>属性</td>
            <td>将警示框标记为辅助技术的警报内容。</td>
          </tr>
          <tr>
            <td><code>name="bv-fadeIn"</code></td>
            <td>内置过渡</td>
            <td>配合 Vue 的 <code>&lt;Transition&gt;</code> 使用，为警示框提供淡入、淡出过渡，无需额外定义样式。</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p>
      更多用法和配置请查阅
      <a href="https://bootstrap-zh.cn/docs/5.3/components/alerts/">Bootstrap Alert 官方文档</a>。
    </p>
    <DocsPager />
  </article>

  <nav v-scrollspy class="docs-toc" aria-label="本页目录">
    <ul>
      <li><a href="#basic-usage">基础用法</a></li>
      <li><a href="#alert-link">链接颜色</a></li>
      <li><a href="#additional-content">附加内容</a></li>
      <li><a href="#icons">图标</a></li>
      <li><a href="#dismissible">关闭警示框</a></li>
      <li><a href="#api">样式与属性</a></li>
    </ul>
  </nav>
</template>

<script setup>
import AdditionalContent from './additional-content.vue';
import AlertLink from './alert-link.vue';
import BasicUsage from './basic-usage.vue';
import Dismissible from './dismissible.vue';
import Icons from './icons.vue';

import AdditionalContentCode from './additional-content.vue?raw';
import AlertLinkCode from './alert-link.vue?raw';
import BasicUsageCode from './basic-usage.vue?raw';
import DismissibleCode from './dismissible.vue?raw';
import IconsCode from './icons.vue?raw';

import CodeWrapper from '@/components/CodeWrapper.vue';
import DocsPager from '@/components/DocsPager.vue';
import { useSeoMeta } from '@unhead/vue';
import data from '@/assets/data.js';

const title = '警示框';
const description = '使用少量灵活可用的警示消息，为典型的用户操作情境提供反馈。';

useSeoMeta({
  title: `${title} - ${data.title}`,
  description
});
</script>
