<template>
  <article class="docs-content">
    <h1>{{ title }}</h1>
    <p class="lead">{{ description }}</p>
    <div class="docs-callout docs-callout-info">
      <code>alertConfirm</code> 是通过函数调用的确认弹窗，提供“确定”和“取消”按钮，适合需要用户确认后再执行操作的场合。
    </div>

    <h2 id="basic-usage">基础用法<a class="anchor-link" href="#basic-usage" aria-label="基础用法"></a></h2>
    <p>从 <code>bootstrap-vue-top</code> 导入 <code>alertConfirm</code>，传入包含 <code>message</code> 和 <code>confirm</code> 的对象即可显示弹窗：</p>
    <CodeWrapper
      code="import { alertConfirm } from 'bootstrap-vue-top';&#10;&#10;alertConfirm({&#10;  message: 'Are you sure?',&#10;  confirm: () =&gt; {&#10;    console.log('Confirmed');&#10;  }&#10;});"
      lang="javascript"
    />
    <p>点击下方按钮查看效果。确定后会调用 <code>confirm</code> 回调，再显示一条成功消息；取消则不会调用回调。</p>
    <div class="docs-example"><BasicUsage /></div>
    <CodeWrapper :code="BasicUsageCode" />

    <h2 id="behavior">交互说明<a class="anchor-link" href="#behavior" aria-label="交互说明"></a></h2>
    <ul>
      <li>弹窗打开时会约束焦点在弹窗内；页面较长时还会锁定背景滚动。</li>
      <li>点击“确定”会关闭弹窗并调用 <code>confirm</code> 回调；点击“取消”只关闭弹窗，不执行回调。</li>
      <li>多次调用 <code>alertConfirm</code> 时，上一次弹窗会被关闭，只保留最新的弹窗。</li>
      <li>即使在 <code>confirm</code> 回调中再次调用 <code>alertConfirm</code>，仍可正常打开新的弹窗。</li>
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
            <td>必填</td>
            <td>确认弹窗中显示的提示文本。</td>
          </tr>
          <tr>
            <td><code>data.confirm</code></td>
            <td><code>Function</code></td>
            <td>无操作函数</td>
            <td>点击“确定”时调用，不会收到参数；未提供时不会报错。</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p>成功调用后显示弹窗，没有返回值；用户的选择通过 <code>confirm</code> 回调传回。</p>
    <p>如果只需提示而无需确认，请使用 <code>alertBox</code>。</p>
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

const title = '警示确认';
const description = '以函数方式打开确认弹窗，根据用户的选择决定是否执行操作。';

useSeoMeta({
  title: `${title} - ${data.title}`,
  description
});
</script>
