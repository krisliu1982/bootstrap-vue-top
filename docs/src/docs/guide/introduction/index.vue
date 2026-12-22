<template>
  <article class="docs-content">
    <h1>简介 Introduction</h1>
    <p class="fs-4 fw-light">BootstrapVueTop 是一个针对 Bootstrap 的 Vue 扩展。</p>

    <h2 id="features">主要特点<a class="anchor-link" href="#features" aria-label="主要特点"></a></h2>
    <ul class="ps-3">
      <li>
        <p>
          <strong>只扩展、不改变</strong>：对 Bootstrap 做 Vue 扩展，不改动 Bootstrap 本身。你既能继续用 Bootstrap
          快速设计、定制移动优先的响应式网站，又能借助扩展提升开发效率。
        </p>
      </li>
      <li>
        <p><strong>样式自定义系统保持不变</strong>：可通过 Sass 和 CSS 变量设计自己喜欢的主题。</p>
      </li>
      <li>
        <p><strong>按需封装</strong>：只把交互性强、书写繁琐的 Bootstrap 原生组件封装为 Vue 组件和指令，避免组件臃肿、过度封装和通信混乱。</p>
      </li>
      <li>
        <p>
          <strong>提供新组件</strong>：在 Bootstrap
          原生组件之外，补充其缺失但常用的交互组件（如警示窗、警示确认、警示消息、回到顶部、图片预览、图标、加载、模态框2、树形结构、树形表格），同样遵循按需封装原则。
        </p>
      </li>
    </ul>

    <h2 id="支持-browsers">支持的浏览器<a class="anchor-link" href="#支持-browsers" aria-label="支持的浏览器"></a></h2>
    <p>支持所有主流浏览器和平台的最新稳定版本。具体涵盖：</p>
    <div class="table-responsive">
      <table class="table">
        <thead>
          <tr>
            <th scope="col">版本</th>
            <th scope="col">Chrome <img src="https://cdn.jsdelivr.net/npm/@browser-logos/chrome/chrome_24x24.png" /></th>
            <th scope="col">Edge <img src="https://cdn.jsdelivr.net/npm/@browser-logos/edge/edge_24x24.png" /></th>
            <th scope="col">Firefox <img src="https://cdn.jsdelivr.net/npm/@browser-logos/firefox/firefox_24x24.png" /></th>
            <th scope="col">iOS Safari <img src="https://cdn.jsdelivr.net/npm/@browser-logos/safari/safari_24x24.png" /></th>
            <th scope="col">macOS Safari <img src="https://cdn.jsdelivr.net/npm/@browser-logos/safari/safari_24x24.png" /></th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>1.2.x</td>
            <td>Chrome ≥ 84</td>
            <td>Edge ≥ 84</td>
            <td>Firefox ≥ 67</td>
            <td>iOS Safari ≥ 14.5</td>
            <td>macOS Safari ≥ 14.1</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p>不再支持 Internet Explorer。</p>
    <h3 id="mobile-devices">移动设备<a class="anchor-link" href="#mobile-devices" aria-label="移动设备"></a></h3>
    <p>一般来说，支持各主要平台默认浏览器的最新版本。请注意，不支持代理浏览器（如 Opera Mini、Opera Mobile 的 Turbo 模式、UC Browser Mini、Amazon Silk）。</p>
    <div class="table-responsive">
      <table class="table">
        <thead>
          <tr>
            <th></th>
            <th>Chrome</th>
            <th>Firefox</th>
            <th>Safari</th>
            <th>Android 浏览器 &amp; WebView</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Android</strong></td>
            <td>支持</td>
            <td>支持</td>
            <td><span class="text-body-secondary">—</span></td>
            <td>v6.0+</td>
          </tr>
          <tr>
            <td><strong>iOS</strong></td>
            <td>支持</td>
            <td>支持</td>
            <td>支持</td>
            <td><span class="text-body-secondary">—</span></td>
          </tr>
          <tr>
            <td><strong>国产手机系统</strong></td>
            <td colspan="4">
              非官方支持。实际兼容性取决于系统浏览器或 WebView 的 Chromium 内核版本。 HarmonyOS、澎湃OS 等近年主流版本的内核通常满足 Bootstrap 5
              最低要求（Chrome ≥ 60）， 但厂商定制可能导致渲染差异，老机型或长期未更新的内置浏览器需自行验证。
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <h3 id="desktop-browsers">桌面浏览器<a class="anchor-link" href="#desktop-browsers" aria-label="桌面浏览器"></a></h3>
    <p>同样，大多数桌面浏览器的最新版本都受到支持。</p>
    <div class="table-responsive">
      <table class="table">
        <thead>
          <tr>
            <th></th>
            <th>Chrome</th>
            <th>Firefox</th>
            <th>Microsoft Edge</th>
            <th>Opera</th>
            <th>Safari</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>Mac</strong></td>
            <td>支持</td>
            <td>支持</td>
            <td>支持</td>
            <td>支持</td>
            <td>支持</td>
          </tr>
          <tr>
            <td><strong>Windows</strong></td>
            <td>支持</td>
            <td>支持</td>
            <td>支持</td>
            <td>支持</td>
            <td><span class="text-body-secondary">—</span></td>
          </tr>
          <tr>
            <td><strong>国产桌面系统</strong></td>
            <td colspan="5">非官方支持。在基于 Chromium 内核的浏览器（如 360、奇安信、龙芯浏览器）及 Firefox 上，预期可正常运行。</td>
          </tr>
        </tbody>
      </table>
    </div>

    <h2 id="issues">意见反馈<a class="anchor-link" href="#issues" aria-label="意见反馈"></a></h2>
    <p>
      请优先通过
      <a href="https://gitee.com/asdfghjkl012345/bootstrap-vue/issues/new" target="_blank" rel="noopener noreferrer">Gitee Issue</a> 反馈意见；也可发送邮件至
      <a href="mailto:394178500@qq.com">394178500@qq.com</a>。
    </p>

    <h2 id="license">开源协议<a class="anchor-link" href="#license" aria-label="开源协议"></a></h2>
    <p>本项目基于 <strong>MIT</strong> 协议，请自由地享受和参与开源。</p>
    <DocsPager />
  </article>

  <nav v-scrollspy class="docs-toc" aria-label="本页目录">
    <ul>
      <li><a href="#features">主要特点</a></li>
      <li>
        <a href="#支持-browsers">支持的浏览器</a>
        <ul>
          <li><a href="#mobile-devices">移动设备</a></li>
          <li><a href="#desktop-browsers">桌面浏览器</a></li>
        </ul>
      </li>
      <li><a href="#issues">意见反馈</a></li>
      <li><a href="#license">开源协议</a></li>
    </ul>
  </nav>
</template>

<script setup>
import CodeWrapper from '@/components/CodeWrapper.vue';
import DocsPager from '@/components/DocsPager.vue';
import { useSeoMeta } from '@unhead/vue';
import data from '@/assets/data.js';

useSeoMeta({
  title: `简介 Introduction - BootstrapVueTop v${data.docVersion}`,
  description: 'BootstrapVueTop 是一个针对 Bootstrap 的 Vue 扩展。'
});
</script>
