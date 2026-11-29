<template>
  <article class="docs-content">
    <h1>Quick start 快速开始</h1>
    <p class="lead">本节将介绍如何在项目中使用 BootstrapVueTop。</p>

    <h2 id="setup">安装<a class="anchor-link" aria-label="安装" href="#setup"></a></h2>
    <p>我们将从零开始构建一个使用 BootstrapVueTop 的 Vite 项目，因此在真正开始之前还有一些前置条件和准备步骤。本指南要求你已安装 Node.js，并熟悉终端操作。</p>
    <ol class="ps-3">
      <li>
        <p><strong>创建项目文件夹并初始化 npm。</strong>我们将创建 <code>my-project</code> 文件夹，并使用 -y 参数初始化 npm，以避免它询问各种交互式问题。</p>
        <CodeWrapper
          code="mkdir my-project && cd my-project
npm init -y"
          lang="powershell"
        />
      </li>
      <li>
        <p><strong>安装 Vite。</strong>与我们的 Webpack 指南不同，这里只有一个构建工具依赖。我们使用 --save-dev 来表示该依赖仅用于开发阶段，不用于生产环境。</p>
        <CodeWrapper code="npm i --save-dev vite" lang="powershell" />
      </li>
      <li>
        <p><strong>安装 Bootstrap。</strong>现在我们可以安装 Bootstrap 了。我们还会安装 Popper，因为下拉菜单、弹出框和文字提示都依赖它来定位。如果你不打算使用这些组件，可以在这里省略 Popper。</p>
        <CodeWrapper code="npm i --save bootstrap @popperjs/core" lang="powershell" />
      </li>
      <li>
        <p><strong>安装额外的依赖。</strong>除了 Vite 和 Bootstrap，我们还需要另一个依赖（Sass），以便正确导入和打包 Bootstrap 的 CSS。</p>
        <CodeWrapper code="npm i --save-dev sass" lang="powershell" />
        <p><strong>注意。</strong>当然没有高度定制主题的需求，这个步骤可以跳过。</p>
      </li>
      <li>
        <p><strong>安装 BootstrapVueTop。</strong></p>
        <CodeWrapper code="npm i BootstrapVueTop" lang="powershell" />
      </li>
    </ol>

    <h2 id="config">配置<a class="anchor-link" aria-label="配置" href="#config"></a></h2>
    <p>依赖已安装完毕，项目文件夹也已准备好开始编码，现在我们可以配置 Vite 并在本地运行项目了。</p>
    <ol class="ps-3">
      <li>
        <p>
          <strong>在编辑器中打开 <code>vite.config.js</code>。</strong>由于它是空白的，我们需要添加一些样板配置才能启动服务器。这部分配置告诉 Vite 在何处查找项目的
          JavaScript，以及开发服务器应如何运行（从 src 文件夹读取并支持热重载）。
        </p>
        <CodeWrapper :code="ViteConfigJSCode" lang="javascript" />
        <p><strong>注意：</strong>使用最新版本的 Dart Sass 编译源 Sass 文件时会显示 Sass 弃用警告。这不会妨碍编译或使用 Bootstrap。我们正在着手长期修复 ，但在此期间，可以忽略这些弃用提示。</p>
        <p>当然没有使用 Sass 编译功能，可去掉以上 <code>vite.config.js</code> 中的 css 片段。</p>
      </li>
      <li>
        <p>
          <strong>接下来填写 <code>src/index.html</code>。</strong>这是 Vite 在浏览器中加载的 HTML 页面，用于使用我们在后续步骤中添加的打包后的 CSS 和 JS。
        </p>
        <codeWrapper :code="indexHTMLCode" />
      </li>
    </ol>

    <h2 id="import">引入<a class="anchor-link" aria-label="完整引入" href="#import"></a></h2>
    <p>我们提供的 CSS 和 JS 压缩后共不到 30KB，使用完整导入会更方便。</p>
    <ol class="ps-1">
      <li>
        <p>
          <strong>在 <code>main.js</code> 导入 Bootstrap CSS 和 BootstrapVueTop。</strong>
        </p>
        <codeWrapper :code="MainJSCode" lang="javascript" />
      </li>

      <li>
        <p>
          <strong>在 <code>App.vue</code> 中可以使用 Bootstrap 和 BootstrapVueTop。</strong>
        </p>
        <codeWrapper :code="AppCode" />
      </li>
    </ol>
    <DocsPager />
  </article>

  <nav class="docs-toc" aria-label="本页目录">
    <ul>
      <li><a href="#setup">安装</a></li>
      <li><a href="#config">配置</a></li>
      <li><a href="#import">引入</a></li>
    </ul>
  </nav>
</template>

<script setup>
import ViteConfigJSCode from './vite.config.js?raw';
import indexHTMLCode from './index.html?raw';
import MainJSCode from './main.js?raw';
import AppCode from './App.vue?raw';
</script>
