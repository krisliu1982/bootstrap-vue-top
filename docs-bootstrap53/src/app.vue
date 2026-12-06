<template>
  <nav class="sticky-lg-top bg-primary-subtle bg-gradient">
    <div class="container-xxl">
      <div class="d-flex align-items-center" style="height: 3rem">
        <a href="/"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 118 94" role="img" class="d-block"
            style="color: var(--bs-indigo);" height="32" width="40">
            <title>Bootstrap</title>
            <path fill-rule="evenodd" clip-rule="evenodd"
              d="M24.509 0c-6.733 0-11.715 5.893-11.492 12.284.214 6.14-.064 14.092-2.066 20.577C8.943 39.365 5.547 43.485 0 44.014v5.972c5.547.529 8.943 4.649 10.951 11.153 2.002 6.485 2.28 14.437 2.066 20.577C12.794 88.106 17.776 94 24.51 94H93.5c6.733 0 11.714-5.893 11.491-12.284-.214-6.14.064-14.092 2.066-20.577 2.009-6.504 5.396-10.624 10.943-11.153v-5.972c-5.547-.529-8.934-4.649-10.943-11.153-2.002-6.484-2.28-14.437-2.066-20.577C105.214 5.894 100.233 0 93.5 0H24.508zM80 57.863C80 66.663 73.436 72 62.543 72H44a2 2 0 01-2-2V24a2 2 0 012-2h18.437c9.083 0 15.044 4.92 15.044 12.474 0 5.302-4.01 10.049-9.119 10.88v.277C75.317 46.394 80 51.21 80 57.863zM60.521 28.34H49.948v14.934h8.905c6.884 0 10.68-2.772 10.68-7.727 0-4.643-3.264-7.207-9.012-7.207zM49.948 49.2v16.458H60.91c7.167 0 10.964-2.876 10.964-8.281 0-5.406-3.903-8.178-11.425-8.178H49.948z"
              fill="currentColor"></path>
          </svg></a>
        <div class="ms-2">v5.3</div>
        <div id="pagefind" style="font-size: 0" class="ms-auto me-3">
          <pagefind-modal-trigger></pagefind-modal-trigger>
          <pagefind-modal></pagefind-modal>
        </div>
        <div class="d-none d-lg-block">
          <div class="d-flex align-items-center gap-3">
            <a class="link-body-emphasis text-decoration-none" href="https://getbootstrap.com/docs/5.3/examples/"
              target="_blank" rel="noopener noreferrer">示例</a>
            <a class="link-body-emphasis text-decoration-none" href="https://icons.getbootstrap.com/" target="_blank"
              rel="noopener noreferrer">图标</a>
            <a class="link-body-emphasis text-decoration-none" href="https://blog.getbootstrap.com/" target="_blank"
              rel="noopener noreferrer">博客</a>
            <div class="vr"></div>
            <a class="link-body-emphasis text-decoration-none" title="github" href="https://github.com/twbs"
              target="_blank" rel="noopener noreferrer"><bi-github /></a>
            <a class="link-body-emphasis text-decoration-none" title="twitter-x" href="https://x.com/getbootstrap"
              target="_blank" rel="noopener noreferrer"><bi-twitter-x /></a>
            <a class="link-body-emphasis text-decoration-none" title="open collective"
              href="https://opencollective.com/bootstrap" target="_blank"
              rel="noopener noreferrer"><bi-opencollective /></a>
            <div class="vr"></div>
            <a v-if="theme === 'light'" href="#" role="button" class="link-body-emphasis text-decoration-none"
              title="切换到暗黑" @click.prevent="handleThemeChange('dark')">
              <bi-sun />
            </a>
            <a v-else href="#" role="button" class="link-body-emphasis text-decoration-none" title="切换到明亮"
              @click.prevent="handleThemeChange('light')">
              <bi-moon />
            </a>
          </div>
        </div>
        <div class="d-lg-none">
          <a v-if="theme === 'light'" href="#" role="button" class="link-body-emphasis text-decoration-none"
            title="切换到暗黑" @click.prevent="handleThemeChange('dark')">
            <bi-sun />
          </a>
          <a v-else href="#" role="button" class="link-body-emphasis text-decoration-none" title="切换到明亮"
            @click.prevent="handleThemeChange('light')">
            <bi-moon />
          </a>
        </div>
      </div>
    </div>
  </nav>

  <div class="sticky-top bg-body-tertiary border-bottom border-body d-lg-none">
    <div class="container-xxl">
      <div class="d-flex justify-content-between align-items-center py-2">
        <a href="#" role="button" class="link-body-emphasis text-decoration-none"
          @click.prevent="offcanvasSidebar.toggle()"><bi-list /> 菜单</a>
        <div class="dropdown" id="dropdown-toc">
          <a href="#" class="link-body-emphasis text-decoration-none dropdown-toggle" data-bs-toggle="dropdown"
            aria-expanded="false">本页目录</a>
          <nav class="dropdown-menu" style="max-height: 75vh; overflow-y: auto" id="dropdown-menu-toc"></nav>
        </div>
      </div>
    </div>
  </div>

  <div class="container-xxl">
    <div class="bd-layout">
      <aside class="offcanvas-lg offcanvas-start bd-sidebar" style="--bs-offcanvas-width: 75vw" tabindex="-1"
        id="offcanvasSidebar" aria-labelledby="offcanvasSidebarLabel">
        <div class="offcanvas-body">
          <nav id="menuSidebar">
            <div v-for="t in data.sidebar">
              <template v-if="t.pages">
                <div class="px-2 mb-1">
                  <strong class="me-2">{{ t['zh-CN'] }}</strong>
                  <template v-if="t.slug === 'getting-started'">
                    <bi-book-half style="color: var(--bs-indigo)" />
                  </template>
                  <template v-else-if="t.slug === 'customize'">
                    <bi-palette2 style="color: var(--bs-pink)" />
                  </template>
                  <template v-else-if="t.slug === 'layout'">
                    <bi-grid-fill style="color: var(--bs-teal)" />
                  </template>
                  <template v-else-if="t.slug === 'content'">
                    <bi-file-earmark-richtext style="color: var(--bs-gray)" />
                  </template>
                  <template v-else-if="t.slug === 'forms'">
                    <bi-ui-radios style="color: var(--bs-blue)" />
                  </template>
                  <template v-else-if="t.slug === 'components'">
                    <bi-menu-button-wide-fill style="color: var(--bs-cyan)" />
                  </template>
                  <template v-else-if="t.slug === 'helpers'">
                    <bi-magic style="color: var(--bs-orange)" />
                  </template>
                  <template v-else-if="t.slug === 'utilities'">
                    <bi-braces-asterisk style="color: var(--bs-red)" />
                  </template>
                  <template v-else-if="t.slug === 'extend'">
                    <bi-tools style="color: var(--bs-blue)" />
                  </template>
                  <template v-else-if="t.slug === 'about'">
                    <bi-globe2 style="color: var(--bs-indigo)" />
                  </template>
                </div>
                <ul>
                  <li v-for="tt in t.pages">
                    <RouterLink :to="`/${t.slug}/${tt.slug}`" class="bd-sidebar-link" exact-active-class="active">
                      <span class="small">{{ tt['zh-CN'] }} <small>{{ tt.title }}</small></span>
                    </RouterLink>
                  </li>
                </ul>
              </template>
              <template v-else>
                <hr />
                <RouterLink :to="`/${t.slug}`" class="bd-sidebar-link" exact-active-class="active">
                  <span class="small">{{ t['zh-CN'] }} <small>{{ t.title }}</small></span>
                </RouterLink>
              </template>
            </div>
          </nav>
        </div>
      </aside>
      <main class="bd-main">
        <router-view />
      </main>
    </div>
  </div>

  <footer class="bd-footer pt-4 mt-3 bg-body-tertiary border-top border-body">
    <div class="container-xxl px-md-3 text-body-secondary">
      <div class="row">
        <div class="col-lg-3 mb-3"> <a
            class="d-inline-flex align-items-center mb-2 text-body-emphasis text-decoration-none" href="/"
            aria-label="Bootstrap"> <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 118 94" role="img"
              class="d-block me-2" height="32" width="40">
              <title>Bootstrap</title>
              <path fill-rule="evenodd" clip-rule="evenodd"
                d="M24.509 0c-6.733 0-11.715 5.893-11.492 12.284.214 6.14-.064 14.092-2.066 20.577C8.943 39.365 5.547 43.485 0 44.014v5.972c5.547.529 8.943 4.649 10.951 11.153 2.002 6.485 2.28 14.437 2.066 20.577C12.794 88.106 17.776 94 24.51 94H93.5c6.733 0 11.714-5.893 11.491-12.284-.214-6.14.064-14.092 2.066-20.577 2.009-6.504 5.396-10.624 10.943-11.153v-5.972c-5.547-.529-8.934-4.649-10.943-11.153-2.002-6.484-2.28-14.437-2.066-20.577C105.214 5.894 100.233 0 93.5 0H24.508zM80 57.863C80 66.663 73.436 72 62.543 72H44a2 2 0 01-2-2V24a2 2 0 012-2h18.437c9.083 0 15.044 4.92 15.044 12.474 0 5.302-4.01 10.049-9.119 10.88v.277C75.317 46.394 80 51.21 80 57.863zM60.521 28.34H49.948v14.934h8.905c6.884 0 10.68-2.772 10.68-7.727 0-4.643-3.264-7.207-9.012-7.207zM49.948 49.2v16.458H60.91c7.167 0 10.964-2.876 10.964-8.281 0-5.406-3.903-8.178-11.425-8.178H49.948z"
                fill="currentColor"></path>
            </svg> <span class="fs-5">Bootstrap</span> </a>
<ul class="list-unstyled small">
  <li class="mb-2">
    由 <a href="https://getbootstrap.com/docs/5.3/about/team" class="link-body-emphasis text-decoration-none" target="_blank"
      rel="license noopener">Bootstrap 团队</a> 倾注全部热爱设计与构建，
    并得到了 <a href="https://github.com/twbs/bootstrap/graphs/contributors" class="link-body-emphasis text-decoration-none" target="_blank"
      rel="license noopener">众多贡献者</a> 的帮助。
  </li>
  <li class="mb-2">
    代码采用 <a href="https://github.com/twbs/bootstrap/blob/main/LICENSE" class="link-body-emphasis text-decoration-none" target="_blank"
      rel="license noopener">MIT</a> 许可证，文档采用 <a href="https://creativecommons.org/licenses/by/3.0/"
      class="link-body-emphasis text-decoration-none" target="_blank" rel="license noopener">CC BY 3.0</a> 许可证。
  </li>
  <li class="mb-2">当前版本 v5.3.9。</li>
</ul>
        </div>
        <div class="col-lg-6 mb-3 text-lg-center">
<p>© 2026 保留所有权利</p>
          <RouterLink to="/about-this-site" class="link-body-emphasis text-decoration-none">关于本站</RouterLink>
        </div>
        <div class="col-lg-3 mb-3">
          <!--ads-->
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import data from '@/data/data.js';

//主题修改
function getTheme() {
  const storedTheme = localStorage.getItem('theme');
  if (storedTheme === null) {
    return 'light';
  }

  return storedTheme;
}
const theme = ref(null);

function handleThemeChange(_theme) {
  theme.value = _theme;

  document.documentElement.setAttribute('data-bs-theme', _theme);
  document.getElementById('pagefind').setAttribute('data-pf-theme', _theme);

  localStorage.setItem('theme', _theme);
}

onMounted(() => {
  handleThemeChange(getTheme());
});

let offcanvasSidebar = null;
onMounted(() => {
  import('bootstrap').then((bootstrap) => {
    offcanvasSidebar = new bootstrap.Offcanvas('#offcanvasSidebar');
    document.getElementById('menuSidebar').addEventListener('click', function (e) {
      e.preventDefault();
      if (window.innerWidth < 992) {
        offcanvasSidebar.toggle();
      }
    });
  });

  const dropdown = document.getElementById('dropdown-toc');
  dropdown.addEventListener('show.bs.dropdown', (event) => {
    if (document.querySelector('nav.bd-toc>ul')) {
      document.getElementById('dropdown-menu-toc').appendChild(document.querySelector('nav.bd-toc>ul'));
    }
  });
  dropdown.addEventListener('hide.bs.dropdown', (event) => {
    document.querySelector('nav.bd-toc').appendChild(document.querySelector('#dropdown-menu-toc>ul'));
  });
});

import '@pagefind/component-ui/css';
onMounted(async () => {
  try {
    await import('@pagefind/component-ui');
  } catch (e) {
    console.warn('Pagefind UI 未加载', e);
  }
});
</script>
