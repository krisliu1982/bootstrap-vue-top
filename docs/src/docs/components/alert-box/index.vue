<template>
  <article class="docs-content">
    <h1>{{ title }}</h1>
    <p class="lead">{{ description }}</p>
    <div class="docs-callout docs-callout-info"><code>alertBox</code> 是通过函数调用的警示弹窗。它无需绑定组件标签，适用于需要提醒用户确认的场合。</div>

    <h2 id="basic-usage">基础用法<a class="anchor-link" href="#basic-usage" aria-label="基础用法"></a></h2>
    <p>从 <code>bootstrap-vue-top</code> 导入 <code>alertBox</code>，传入包含 <code>message</code> 的对象即可显示警示弹窗：</p>
    <CodeWrapper code="import { alertBox } from 'bootstrap-vue-top';&#10;&#10;alertBox({ message: 'This is a message.' });" lang="javascript" />
    <p>点击下方按钮查看效果。弹窗打开后，焦点会移至“确定”按钮；点击“确定”后弹窗淡出并关闭。</p>
    <div class="docs-example"><BasicUsage /></div>
    <CodeWrapper :code="BasicUsageCode" />

    <h2 id="behavior">交互说明<a class="anchor-link" href="#behavior" aria-label="交互说明"></a></h2>
    <ul>
      <li>弹窗打开时会限制页面滚动，并约束焦点在弹窗内。</li>
      <li>多次调用 <code>alertBox</code> 时，上一次弹窗会被关闭，只保留最新的一条提示。</li>
      <li>弹窗仅提供“确定”按钮，不返回用户的选择结果；需要确认或取消回调时，请使用 <code>alertConfirm</code>。</li>
    </ul>

    <h2 id="api">API<a class="anchor-link" href="#api" aria-label="API"></a></h2>
    <div class="table-responsive">
      <table class="table">
        <thead>
          <tr>
            <th>参数</th>
            <th>类型</th>
            <th>默认值</th>
            <th>说明</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>data</code></td>
            <td><code>Object</code></td>
            <td>必填</td>
            <td>弹窗配置对象。</td>
          </tr>
          <tr>
            <td><code>data.message</code></td>
            <td><code>String</code></td>
            <td><code>'Alert Box'</code></td>
            <td>警示弹窗中显示的提示文本。</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p>成功调用后显示弹窗，没有返回值。</p>
    <DocsPager />
  </article>

  <nav v-scrollspy class="docs-toc" aria-label="本页目录">
    <ul>
      <li><a href="#basic-usage">基础用法</a></li>
      <li><a href="#behavior">交互说明</a></li>
      <li><a href="#api">API</a></li>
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

const title = '警示弹窗';
const description = '以函数方式打开警示弹窗，显示需要用户确认的重要信息。';

useSeoMeta({
  title: `${title} - ${data.title}`,
  description
});
</script>
