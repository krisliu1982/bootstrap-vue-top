<template>
  <nav class="sticky-lg-top bg-primary-subtle bg-gradient">
    <div class="container-xxl">
      <div class="d-flex align-items-center" style="height: 3rem">
        <a href="/"><img src="/favicon.svg" alt="BootstrapVueTop" width="24" height="24" /></a>
        <span class="ms-2">v{{ data.docVersion }}</span>
        <div class="d-none d-lg-block ms-auto">
          <div class="d-flex align-items-center gap-3">
            <a class="link-body-emphasis text-decoration-none" href="https://getbootstrap.com/" target="_blank"
              rel="noopener noreferrer">Bootstrap</a>
            <a class="link-body-emphasis text-decoration-none" href="https://cn.vuejs.org/" target="_blank"
              rel="noopener noreferrer">Vue</a>
            <div class="vr"></div>
            <a class="link-body-emphasis text-decoration-none" href="https://gitee.com/asdfghjkl012345/bootstrap-vue"
              target="_blank" rel="noopener noreferrer">Gitee</a>
            <a class="link-body-emphasis text-decoration-none" href="https://github.com/krisliu1982/bootstrap-vue-top"
              target="_blank" rel="noopener noreferrer">Github</a>
            <div class="vr"></div>
            <div class="dropdown">
              <a data-bs-toggle="dropdown" class="link-body-emphasis text-decoration-none dropdown-toggle" title="布局大小"
                href="#" role="button" aria-expanded="false">
                <template v-if="fontSize === 'sm'">小型布局</template>
                <template v-else-if="fontSize === 'md'">中型布局</template>
                <template v-else-if="fontSize === 'lg'">大型布局</template>
              </a>
              <ul class="dropdown-menu">
                <li><button class="dropdown-item" type="button" @click="handleFontSizeChange('sm')"
                    :disabled="fontSize === 'sm'">小型布局</button></li>
                <li><button class="dropdown-item" type="button" @click="handleFontSizeChange('md')"
                    :disabled="fontSize === 'md'">中型布局</button></li>
                <li><button class="dropdown-item" type="button" @click="handleFontSizeChange('lg')"
                    :disabled="fontSize === 'lg'">大型布局</button></li>
              </ul>
            </div>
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
        <div class="d-lg-none ms-auto">
          <div class="d-flex gap-3">
            <a class="link-body-emphasis text-decoration-none" href="https://getbootstrap.com/" target="_blank"
              rel="noopener noreferrer">Bootstrap</a>
            <a class="link-body-emphasis text-decoration-none" href="https://cn.vuejs.org/" target="_blank"
              rel="noopener noreferrer">Vue</a>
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
    </div>
  </nav>

  <router-view />
</template>

<script setup>
import { ref } from 'vue';
import data from '@/assets/data.js';

function getFontSize() {
  const storedFontSize = localStorage.getItem('font-size');
  if (storedFontSize === null) {
    return 'md';
  }

  return storedFontSize;
}
const fontSize = ref(null);
function handleFontSizeChange(_fontSize) {
  fontSize.value = _fontSize;
  if (_fontSize === 'sm') {
    document.documentElement.style.setProperty('font-size', '14px');
  } else if (_fontSize === 'md') {
    document.documentElement.style.setProperty('font-size', '16px');
  } else if (_fontSize === 'lg') {
    document.documentElement.style.setProperty('font-size', '18px');
  }

  localStorage.setItem('font-size', _fontSize);
}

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

  localStorage.setItem('theme', _theme);
}

handleFontSizeChange(getFontSize());
handleThemeChange(getTheme());
</script>
