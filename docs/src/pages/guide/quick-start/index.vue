<template>
  <article class="docs-content">
    <h1>Quick start 快速开始</h1>
    <p class="lead">本节将介绍如何在项目中使用 BootstrapVueTop。</p>

    <h2 id="vite">使用 Vite 开发<a class="anchor-link" aria-label="Vite" href="#vite"></a></h2>
    <p>我们将构建一个使用 BootstrapVueTop 的 Vite 项目。本指南要求你已初始化项目、已安装 Vite、熟悉 node.js 简单操作。你的完整项目结构应如下所示：</p>
    <CodeWrapper code="my-project/
├── src/
|   ├── App.vue
|   └── main.js
├── index.html
├── package-lock.json
├── package.json
└── vite.config.js" lang="text" />
    <ol class="ps-3">
      <li>
        <p><strong>安装前置依赖</strong></p>
        <p>
          <strong><code>vue: ^3.5.0</code></strong> Vue 3.5 及以上 3.x 版本。
        </p>
        <p>
          <strong><code>bootstrap: ^5.3.0</code></strong> Bootstrap 5.3 及以上 5.x 版本（不含 Bootstrap 6）。
        </p>
        <CodeWrapper code="npm i vue bootstrap" lang="powershell" />
      </li>
      <li>
        <p><strong>安装 BootstrapVueTop</strong></p>
        <CodeWrapper code="npm i bootstrap-vue-top" lang="powershell" />
      </li>
      <li>
        <p><strong>安装 Sass</strong>，以便正确导入和打包 Bootstrap 的 CSS。<strong>注意。</strong>如果不需要定制主题，这个步骤可以忽略。</p>
        <CodeWrapper code="npm i sass -D" lang="powershell" />
        <p><strong>注意：</strong>使用最新版本的 Dart Sass 编译源 Sass 文件时会显示弃用警告。这不会妨碍编译或使用 BootstrapVueTop。可以忽略这些提示。</p>
        <p>您也可以在 <code>vite.config.js</code> 中配置 Sass 选项：</p>
        <CodeWrapper :code="ViteConfigJSCode" lang="javascript" />
      </li>
      <li>
        <p>
          <strong>编辑 index.html</strong>。这是 Vite 在浏览器中加载的 HTML 页面，用于使用我们在后续步骤中添加的打包后的 CSS 和 JS。
        </p>
        <codeWrapper :code="indexHTMLCode" />
      </li>
      <li>
        <p>
          <strong>编辑 main.js</strong>。导入 Bootstrap CSS 和 BootstrapVueTop。我们提供的 CSS 和 JS 压缩后共不到 30KB，使用完整导入开发体验更好。
        </p>
        <codeWrapper :code="MainJSCode" lang="javascript" />
      </li>
      <li>
        <p>
          <strong>编辑 App.vue</strong>。在 <code>App.vue</code> 中可以使用 Bootstrap 和 BootstrapVueTop。
        </p>
        <codeWrapper :code="AppCode" />
      </li>
      <li>
        <p>
          <strong>最后，我们可以启动 Vite 了</strong>。在终端中进入 <code>my-project</code> 文件夹，运行 <code>npm run dev</code>，Vite 会启动一个本地开发服务器，默认地址为 <code>http://localhost:5173</code>。在浏览器中打开该地址，即可看到我们的应用程序。
        </p>
      </li>
    </ol>

    <DocsPager />
  </article>

  <nav v-scrollspy class="docs-toc" aria-label="本页目录">
    <ul>
      <li><a href="#vite">使用 Vite 开发</a></li>
      <li><a href="#cdn">使用 CDN 开发</a></li>
    </ul>
  </nav>
</template>

<script setup>
import ViteConfigJSCode from './vite.config.js?raw';
import indexHTMLCode from './index.html?raw';
import MainJSCode from './main.js?raw';
import AppCode from './App.vue?raw';
</script>
