<template>
  <article class="docs-content">
    <h1>{{ title }}</h1>
    <p class="lead">{{ description }}</p>
    <div class="docs-callout docs-callout-info"><code>alertMessage</code> 是通过函数调用的轻提示，在页面顶部短暂显示反馈信息，不会遮挡页面操作。</div>

    <h2 id="basic-usage">基础用法<a class="anchor-link" href="#basic-usage" aria-label="基础用法"></a></h2>
    <p>从 <code>bootstrap-vue-top</code> 导入 <code>alertMessage</code>，传入包含 <code>message</code> 的对象即可显示消息：</p>
    <CodeWrapper code="import { alertMessage } from 'bootstrap-vue-top';&#10;&#10;alertMessage({ message: '保存成功' });" lang="javascript" />
    <p>点击下方按钮查看效果。未指定 <code>duration</code> 时，消息会在 <code>5000</code> 毫秒后自动淡出。</p>
    <div class="docs-example"><BasicUsage /></div>
    <CodeWrapper :code="BasicUsageCode" />

    <h2 id="optional-style">可选样式<a class="anchor-link" href="#optional-style" aria-label="可选样式"></a></h2>
    <p>
      通过 <code>type</code> 设置消息的样式和图标。支持 <code>primary | secondary | success | danger | warning | info | light | dark</code>，默认为
      <code>info</code>。
    </p>
    <div class="docs-example"><OptionalStyle /></div>
    <CodeWrapper :code="OptionalStyleCode" />

    <h2 id="show-time">显示时间<a class="anchor-link" href="#show-time" aria-label="显示时间"></a></h2>
    <p>
      通过 <code>duration</code> 设置消息显示时间，单位为毫秒，默认
      <code>5000</code> 毫秒。鼠标移入消息会暂停关闭计时，移出后从完整时长重新计时，而不是接着之前的进度。
    </p>
    <div class="docs-example"><ShowTime /></div>
    <CodeWrapper :code="ShowTimeCode" />

    <h2 id="behavior">交互说明<a class="anchor-link" href="#behavior" aria-label="交互说明"></a></h2>
    <ul>
      <li>消息显示在页面顶部居中位置，仅提示状态，不会阻断背景操作。</li>
      <li>多次调用 <code>alertMessage</code> 时，上一次消息会被关闭，只保留最新的一条。</li>
      <li>只需确认提示时请使用 <code>alertBox</code>，需要根据用户的选择执行操作时请使用 <code>alertConfirm</code>。</li>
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
            <td>消息配置对象。</td>
          </tr>
          <tr>
            <td><code>data.message</code></td>
            <td><code>String</code></td>
            <td><code>'Alert Message'</code></td>
            <td>显示的提示文本。</td>
          </tr>
          <tr>
            <td><code>data.type</code></td>
            <td><code>String</code></td>
            <td><code>'info'</code></td>
            <td>
              消息类型，决定配色及图标；有效值为
              <code>primary</code
              >、<code>secondary</code>、<code>success</code>、<code>danger</code>、<code>warning</code>、<code>info</code>、<code>light</code>、<code>dark</code>。
            </td>
          </tr>
          <tr>
            <td><code>data.duration</code></td>
            <td><code>Number</code></td>
            <td><code>5000</code></td>
            <td>自动关闭前的等待时长（毫秒）。</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p>成功调用后显示消息，没有返回值，也不提供确认或取消回调。</p>
    <DocsPager />
  </article>

  <nav v-scrollspy class="docs-toc" aria-label="本页目录">
    <ul>
      <li><a href="#basic-usage">基础用法</a></li>
      <li><a href="#optional-style">可选样式</a></li>
      <li><a href="#show-time">显示时间</a></li>
      <li><a href="#behavior">交互说明</a></li>
      <li><a href="#api">API</a></li>
    </ul>
  </nav>
</template>

<script setup>
import BasicUsage from './basic-usage.vue';
import OptionalStyle from './optional-style.vue';
import ShowTime from './show-time.vue';

import BasicUsageCode from './basic-usage.vue?raw';
import OptionalStyleCode from './optional-style.vue?raw';
import ShowTimeCode from './show-time.vue?raw';

import CodeWrapper from '@/components/CodeWrapper.vue';
import DocsPager from '@/components/DocsPager.vue';
import { useSeoMeta } from '@unhead/vue';
import data from '@/assets/data.js';

const title = '警示消息';
const description = '以函数方式在页面顶部显示轻提示，用于操作后的即时反馈。';

useSeoMeta({
  title: `${title} - ${data.title}`,
  description
});
</script>
