<template>
  <article class="docs-content">
    <h1>Introduction 简介</h1>
    <p class="fs-4 fw-light">BootstrapVueTop 是一个针对 Bootstrap 的 Vue 扩展。</p>

    <h2 id="introduction-features">主要特点<a class="anchor-link" aria-label="主要特点" href="#introduction-features"> </a></h2>
    <ul class="ps-3">
      <li>
        <p><strong>只扩展、不改变</strong>：对 Bootstrap 做 Vue 扩展，不改动 Bootstrap 本身。既能继续用 Bootstrap 快速设计和定制以移动优先的响应式网站，又能用扩展提高开发效率。</p>
      </li>
      <li>
        <p><strong>样式自定义系统保持不变</strong>：可通过 Sass 和 CSS 变量设计自己喜欢的主题。</p>
      </li>
      <li>
        <p><strong>按需封装</strong>：只把交互性强、原生书写繁琐的 HTML 组件和元素声明为 Vue 组件和指令，避免组件臃肿、过度封装和通信混乱。</p>
      </li>
    </ul>

    <h2 id="introduction-browser">浏览器支持<a class="anchor-link" aria-label="浏览器支持" href="#introduction-browser"></a></h2>
    <p>支持的浏览器范围遵循现代 Web 开发实践，具体涵盖：</p>
    <ul class="ps-3">
      <li>
        <p>支持Chrome >= 84、Firefox >= 63、Firefox ESR、iOS >= 14.5、Safari >= 14.1。</p>
      </li>
      <li>
        <p>兼容每个主流浏览器的最近两个主要版本（last 2 major versions）。</p>
      </li>
      <li>
        <p>所有支持的浏览器版本均需满足“not dead”条件，即拥有一定的市场使用份额且仍被官方维护。</p>
      </li>
      <li>
        <p>不再支持Internet Explorer，也不支持KaiOS <= 2.5。</p>
      </li>
    </ul>

    <h2 id="introduction-issues">意见反馈<a class="anchor-link" aria-label="意见反馈" href="#introduction-issues"></a></h2>
    <p>
      请优先通过 <a href="https://gitee.com/asdfghjkl012345/bootstrap-vue/issues/new" target="_blank" rel="noopener noreferrer">Gitee Issue</a> 反馈意见；也可发送邮件至
      <a href="mailto:394178500@qq.com">394178500@qq.com</a>。
    </p>

    <h2 id="introduction-license">开源协议<a class="anchor-link" aria-label="开源协议" href="#introduction-license"></a></h2>
    <p>本项目基于 <strong>MIT</strong> 协议，请自由地享受和参与开源。</p>
    <DocsPager />
  </article>

  <nav class="docs-toc" aria-label="本页目录">
    <ul>
      <li><a href="#introduction-features">主要特点</a></li>
      <li><a href="#introduction-browser">浏览器支持</a></li>
      <li><a href="#introduction-issues">意见反馈</a></li>
      <li><a href="#introduction-license">开源协议</a></li>
    </ul>
  </nav>
</template>
