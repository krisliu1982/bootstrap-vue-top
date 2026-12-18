<template>
  <article class="docs-content">
    <h1>快速开始 Quick start</h1>
    <p class="lead">本节将介绍如何在项目中使用 BootstrapVueTop。</p>

    <h2 id="vite">使用 Vite 开发<a class="anchor-link" href="#vite" aria-label="使用 Vite 开发"></a></h2>
    <p>我们将构建一个使用 BootstrapVueTop 的 Vite 项目。演示开发过程使用 <code>javascript</code> 语言。</p>

    <ol class="ps-3">
      <li>
        <p><strong>创建 Vite 项目</strong>，非常简单：</p>
        <CodeWrapper code="npm create vue@latest" lang="shell" />
        <p>在终端中运行上面的命令，Vite 会提示你输入项目名称、选择框架和语言等信息。根据你的需求选择即可。你的完整项目结构应如下所示：</p>
        <CodeWrapper
          code="my-project/
├── src/
│   ├── App.vue
│   └── main.js
├── index.html
├── package.json
└── vite.config.js"
          lang="text"
        />
      </li>
      <li>
        <p><strong>安装前置依赖</strong></p>
        <p>支持 <strong>Vue</strong> 的 <span class="badge text-bg-primary">3.5.x</span> 版本。上一步已经将 Vue 安装好了，所以这里不需要再安装 Vue。</p>
        <p>支持 <strong>Bootstrap</strong> 的 <span class="badge text-bg-primary">5.3.x</span> 版本。</p>
        <CodeWrapper :code="`npm i bootstrap@~${data.bsVersion}`" lang="shell" />
      </li>
      <li>
        <p><strong>安装 BootstrapVueTop</strong></p>
        <CodeWrapper :code="`npm i bootstrap-vue-top@~${data.version}`" lang="shell" />
      </li>
      <li>
        <p>
          <strong>安装 Sass</strong>。如果你<strong>完全不需要定制</strong>，只想直接使用 Bootstrap 默认样式，确实可以跳过安装 Sass，改为直接在 HTML 中引入编译好的 CSS 文件或使用
          CDN。但一旦涉及主题定制或源文件打包，Sass 就是必需的前置依赖。
        </p>
        <CodeWrapper code="npm i sass@~1.78.0 -D" lang="shell" />
      </li>
      <li>
        <p><strong>编辑 main.js</strong>。导入 Bootstrap CSS 和 BootstrapVueTop。我们提供的 CSS 和 JS 压缩后共不到 30KB，使用完整导入开发体验更好。</p>
        <CodeWrapper :code="MainJSCode" lang="javascript" />
      </li>
      <li>
        <p><strong>编辑 App.vue</strong>。在 <code>App.vue</code> 中可以使用 Bootstrap 和 BootstrapVueTop。</p>
        <CodeWrapper :code="AppCode" />
      </li>
      <li>
        <p>
          <strong>最后，我们可以启动 Vite 了</strong>。在终端中进入 <code>my-project</code> 文件夹，运行 <code>npm run dev</code>，Vite 会启动一个本地开发服务器，默认地址为
          <code>http://localhost:5173</code>。在浏览器中打开该地址，即可看到我们的应用程序。
        </p>
      </li>
    </ol>

    <h2 id="cdn">使用 CDN 开发<a class="anchor-link" href="#cdn" aria-label="使用 CDN 开发"></a></h2>
    <p>直接通过浏览器的 HTML 标签导入 Bootstrap 和 BootstrapVueTop，然后就可以使用全局变量 BootstrapVueTop。</p>
    <p>根据不同的 CDN 提供商有不同的引入方式，我们在这里以 jsDelivr 举例。你也可以使用其它的 CDN 供应商。</p>
    <CodeWrapper
      :code="`<head>
  <!-- 导入 Vue 3 -->
  <script src=&quot;https://cdn.jsdelivr.net/npm/vue@3/dist/vue.global.prod.js&quot;></script>
  <!-- 导入 Bootstrap -->
  <script src=&quot;https://cdn.jsdelivr.net/npm/bootstrap@${data.bsVersion}/dist/js/bootstrap.bundle.min.js&quot;></script>
  <link href=&quot;https://cdn.jsdelivr.net/npm/bootstrap@${data.bsVersion}/dist/css/bootstrap.min.css&quot; rel=&quot;stylesheet&quot;>
  <!-- 导入 BootstrapVueTop -->
  <script src=&quot;https://cdn.jsdelivr.net/npm/bootstrap-vue-top@${data.version}/dist/bootstrap-vue-top.umd.js&quot;></script>
  <link href=&quot;https://cdn.jsdelivr.net/npm/bootstrap-vue-top@${data.version}/dist/bootstrap-vue-top.css&quot; rel=&quot;stylesheet&quot;>
</head>`"
      lang="html"
    />
    <div class="border-start border-5 border-info-subtle p-2 bg-info-subtle mb-3">
      <p>由于原生的 HTML 解析行为的限制，单个闭合标签可能会导致一些例外情况，所以请使用双封闭标签。</p>
      <CodeWrapper
        code="<bv-table>
  <bv-table-col></bv-table-col>
  <bv-table-col></bv-table-col>
</bv-table>"
      />
    </div>

    <p>通过 CDN 的方式我们可以很容易地使用 BootstrapVueTop 写出一个页面。如下示例：</p>
    <div class="row gx-3">
      <div class="col-12 col-md-7">
        <CodeWrapper :code="CdnHTMLCode" lang="html" />
      </div>
      <div class="col-12 col-md-5">
        <iframe :srcdoc="CdnHTMLCode" width="100%" height="500" frameborder="0" sandbox="allow-scripts" class="border p-3"></iframe>
      </div>
    </div>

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
import MainJSCode from './main.js?raw';
import AppCode from './App.vue?raw';
import CdnHTMLCode from './cdn-example.html?raw';

import CodeWrapper from '@/components/CodeWrapper.vue';
import DocsPager from '@/components/DocsPager.vue';
import { useSeoMeta } from '@unhead/vue';
import data from '@/assets/data.js';
useSeoMeta({
  title: `快速开始 Quick Start - BootstrapVueTop v${data.docVersion}`,
  description: '本节将介绍如何在项目中使用 BootstrapVueTop。'
});
</script>
