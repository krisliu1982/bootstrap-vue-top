<template>
  <article class="docs-content">
    <h1>{{ title }}</h1>
    <p class="lead">{{ description }}</p>
    <div class="docs-callout docs-callout-info">
      加载效果提供全屏和区域两种方式：<code>LoadingFullscreen</code> 通过函数控制全屏遮罩，<strong>内置引用计数，可安全应对并发加载</strong>；<code
        >BvLoading</code
      >
      则在指定容器内按 <code>loading</code> 属性显示遮罩。 两者使用 Bootstrap 的旋转加载样式，无需 Bootstrap JavaScript。
    </div>

    <h2 id="fullscreen-load">全屏加载<a class="anchor-link" href="#fullscreen-load" aria-label="全屏加载"></a></h2>
    <p>
      从 <code>bootstrap-vue-top</code> 导入 <code>LoadingFullscreen</code>，调用 <code>getInstance()</code> 获得同一份实例，再通过
      <code>show()</code> 显示、<code>hide()</code> 隐藏。首次获取时才创建遮罩并挂载到
      <code>document.body</code>，这是按需控制遮罩的函数对象，不是可直接放入模板的组件。
    </p>
    <div class="docs-callout docs-callout-warning">
      <strong class="d-block mb-1">内置计数器：通过 show() / hide() 管理并发加载</strong>
      <p class="mb-0">
        计数器已在 <code>LoadingFullscreen</code> 单例内部维护，<strong>无需在业务代码中自行统计任务数</strong>。每次开始任务时调用
        <code>show()</code> 加一，遮罩保持显示；每次任务完成时调用
        <code>hide()</code> 减一，计数归零时才隐藏。某项任务先完成不会提前关闭其他任务仍在使用的遮罩，也不要用一个布尔状态替代内置计数。
      </p>
    </div>
    <p>下例在显示遮罩后，等待 1 秒自动隐藏，并保持按钮引用以便后续调用：</p>
    <div class="docs-example"><FullscreenLoad /></div>
    <CodeWrapper :code="FullscreenLoadCode" />

    <h2 id="area-load">区域加载<a class="anchor-link" href="#area-load" aria-label="区域加载"></a></h2>
    <p>
      <code>BvLoading</code> 默认在应用插件时全局注册，也可在局部注册 <code>import { BvLoading } from 'bootstrap-vue-top'</code>。 <code>loading</code> 为
      <code>false</code> 时只显示默认插槽内容，为
      <code>true</code> 时在区域上方显示半透明遮罩和加载旋转动画。此属性仅控制加载层，不会卸载插槽内容，也不会自动禁用其中的按钮。
      下例在表格区域切换加载状态，期间原有数据仍然可见。
    </p>
    <div class="docs-example"><AreaLoad /></div>
    <CodeWrapper :code="AreaLoadCode" />

    <h2 id="custom-area">自定义加载区域<a class="anchor-link" href="#custom-area" aria-label="自定义加载区域"></a></h2>
    <p>
      将任意内容放入 <code>BvLoading</code> 的默认插槽即可，无需绑定表格。外层由组件提供相对定位，加载层绝对定位覆盖整个区域，尺寸随实际内容变化。
      下例用卡片区域演示，点击按钮模拟异步更新，加载期间同步禁用按钮。区域加载不提供图标或遮罩颜色属性，也不对外发出事件。
    </p>
    <div class="docs-example"><CustomArea /></div>
    <CodeWrapper :code="CustomAreaCode" />

    <h2 id="behavior">行为与使用提示<a class="anchor-link" href="#behavior" aria-label="行为与使用提示"></a></h2>
    <ul class="ps-3">
      <li>
        全屏遮罩固定在视口上，层级为 <code>1120</code>；区域加载遮罩位于当前容器内，层级为 <code>1</code>。两者均为半透明白色背景，不会自动禁用遮罩下的点击；
        全屏遮罩可遮住视觉内容，但不能代替对业务按钮禁用或事件拦截。
      </li>
      <li>
        显示全屏遮罩时，若 <code>body</code> 内容高度超过视口，会锁定页面滚动并补偿滚动条宽度；隐藏时恢复。首次显示还会将焦点移到遮罩容器。 加载期间按
        <code>Tab</code> 会阻止默认切换并聚焦相应容器，因此可用键盘操作时仍需注意当前加载状态。
      </li>
      <li>全屏和区域加载使用内置 <code>bv-fadeIn</code> 淡入淡出过渡。全屏遮罩隐藏后保留在 DOM 中，再次调用复用；区域加载层在关闭后移除并保留内部内容。</li>
      <li>
        引用计数器仅用于管理 <code>LoadingFullscreen</code> 的遮罩显示，并未作为属性或方法公开，也不控制 <code>BvLoading</code> 的 <code>loading</code> 属性。
        两种加载方式均不提供自定义文案、遮罩样式、加载结果事件或销毁方法；全屏和区域遮罩各自管理焦点，同时使用时需要分别结束加载。
      </li>
    </ul>

    <h2 id="api">API<a class="anchor-link" href="#api" aria-label="API"></a></h2>
    <h3 id="fullscreen-api">LoadingFullscreen 函数<a class="anchor-link" href="#fullscreen-api" aria-label="LoadingFullscreen 函数"></a></h3>
    <div class="table-responsive">
      <table class="table">
        <thead>
          <tr>
            <th>成员</th>
            <th>类型 / 参数</th>
            <th>说明</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>LoadingFullscreen.getInstance()</code></td>
            <td><code>() =&gt; { show, hide }</code></td>
            <td>获取单例。首次调用时创建全屏遮罩并挂载到 <code>document.body</code>。</td>
          </tr>
          <tr>
            <td><code>show()</code></td>
            <td>无参数，无返回值</td>
            <td>内置计数器加一；仅在计数从零变为一时显示遮罩，并处理滚动锁定和键盘焦点。</td>
          </tr>
          <tr>
            <td><code>hide()</code></td>
            <td>无参数，无返回值</td>
            <td>内置计数器减一；计数归零时隐藏遮罩并恢复滚动，额外调用不会降为负数或报错。</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p>调用实现依赖浏览器 DOM；应在客户端事件中按需调用，不在服务端渲染阶段创建遮罩。</p>

    <h3 id="component-api">BvLoading 组件<a class="anchor-link" href="#component-api" aria-label="BvLoading 组件"></a></h3>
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
            <td><code>loading</code></td>
            <td><code>Boolean</code></td>
            <td><code>false</code></td>
            <td>是否显示区域加载遮罩。</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p>
      <code>BvLoading</code> 只有一个默认插槽，没有额外的具名插槽、实例方法或组件事件。示例中的定时器、按钮状态仅用于模拟异步加载，与组件 API 无关。
      如需可直接使用的独立旋转图标，可查阅 <a href="https://bootstrap-zh.cn/docs/5.3/components/spinners/">Bootstrap Spinners</a>。
    </p>
    <DocsPager />
  </article>

  <nav v-scrollspy class="docs-toc" aria-label="本页目录">
    <ul>
      <li><a href="#fullscreen-load">全屏加载</a></li>
      <li><a href="#area-load">区域加载</a></li>
      <li><a href="#custom-area">自定义加载区域</a></li>
      <li><a href="#behavior">行为与使用提示</a></li>
      <li>
        <a href="#api">API</a>
        <ul>
          <li><a href="#fullscreen-api">LoadingFullscreen 函数</a></li>
          <li><a href="#component-api">BvLoading 组件</a></li>
        </ul>
      </li>
    </ul>
  </nav>
</template>

<script setup>
import AreaLoad from './area-load.vue';
import CustomArea from './custom-area.vue';
import FullscreenLoad from './fullscreen-load.vue';

import AreaLoadCode from './area-load.vue?raw';
import CustomAreaCode from './custom-area.vue?raw';
import FullscreenLoadCode from './fullscreen-load.vue?raw';

import CodeWrapper from '@/components/CodeWrapper.vue';
import DocsPager from '@/components/DocsPager.vue';
import { useSeoMeta } from '@unhead/vue';
import data from '@/assets/data.js';

const title = '加载';
const description = '全屏或区域显示加载状态，支持函数调用、并发计数与淡入淡出遮罩。';

useSeoMeta({
  title: `${title} - ${data.title}`,
  description
});
</script>
