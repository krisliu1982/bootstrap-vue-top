<template>
  <div class="container-xxl">
    <header class="mt-5 mb-5">
      <h1 class="text-body-emphasis">稳健底座，无障碍默认，让 Vue UI 工程快而稳</h1>
      <p class="fs-3 fw-light mb-4">BootstrapVueTop 将 Bootstrap 的成熟设计体系与 Vue 的组件化能力结合，提供稳健、无障碍化、高效、灵活的 UI 解决方案——开箱即用，长期可维护。</p>
      <ul class="mb-4 list-unstyled">
        <li>
          <p><strong>只扩展、不改变</strong>：对 Bootstrap 做 Vue 扩展，不改动 Bootstrap 本身。你既能继续用 Bootstrap
            快速设计、定制移动优先的响应式网站，又能借助扩展提升开发效率。</p>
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
      <p>
        <RouterLink to="/docs" class="btn btn-primary btn-lg">阅读文档<span class="badge text-bg-secondary ms-2">v1.2</span>
        </RouterLink>
      </p>
    </header>

    <nav aria-label="Bootstrap 文档链接">
      <h2 class="h5">以下是 Bootstrap 文档</h2>
      <ul class="ps-3">
        <li>
          <a href="https://bs60.bootstrap-vue.top" class="d-inline-block py-1" target="_blank"
            rel="noopener noreferrer">Bootstrap v6.0 中文文档<span class="badge text-bg-info ms-2">内测</span></a>
        </li>
        <li>
          <a href="https://bootstrap-zh.cn" class="d-inline-block py-1" target="_blank"
            rel="noopener noreferrer">Bootstrap v5.3 中文文档</a>
        </li>
      </ul>
    </nav>
  </div>
</template>
