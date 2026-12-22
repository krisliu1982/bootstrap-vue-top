<template>
  <div class="container-xxl">
    <header class="mt-5 mb-5">
      <h1 class="text-body-emphasis">稳健底座，无障碍默认，让 Vue UI 工程快而稳</h1>
      <p class="fs-3 fw-light mb-4">
        BootstrapVueTop 将 Bootstrap 的成熟设计体系与 Vue 的组件化能力结合，提供稳健、无障碍化、高效、灵活的 UI 解决方案——长期可维护。
      </p>
      <p>
        <RouterLink to="/docs" class="btn btn-primary btn-lg"
          >阅读文档<span class="badge text-bg-secondary ms-2">v{{ data.version }}</span>
        </RouterLink>
      </p>
    </header>

    <nav aria-label="Bootstrap 文档链接">
      <h2 class="h5">以下是 Bootstrap 文档</h2>
      <ul class="ps-3">
        <li>
          <a href="https://bootstrap-zh.cn/" class="d-inline-block py-1" target="_blank" rel="noopener noreferrer">Bootstrap v6.0 中文文档</a>
        </li>
        <li>
          <a href="https://bootstrap-zh.cn/docs/5.3/" class="d-inline-block py-1" target="_blank" rel="noopener noreferrer">Bootstrap v5.3 中文文档</a>
        </li>
      </ul>
    </nav>
  </div>
</template>

<script setup>
import data from '@/assets/data.js';
</script>
