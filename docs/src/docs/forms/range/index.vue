<template>
  <article class="docs-content">
        <h1>{{ title }}</h1>
    <p class="lead">{{ description }}</p>
    <div class="docs-callout docs-callout-info">
      范围滑块是基于 <a href="https://bootstrap-zh.cn/docs/5.3/forms/range/">Bootstrap 范围滑块</a> 做了一些 Vue 示例，其官方 API 可直接使用。
    </div>

    <DocsPager />
  </article>
</template>

<script setup>
const title = '范围滑块';
const description = '浏览器原生范围滑块，用于在连续或离散的数值区间内选择一个值，典型场景是音量、亮度、价格区间等。';

import CodeWrapper from '@/components/CodeWrapper.vue';
import DocsPager from '@/components/DocsPager.vue';
import { useSeoMeta } from '@unhead/vue';
import data from '@/assets/data.js';
useSeoMeta({
  title: `${title} - ${data.title}`,
  description: description
});
</script>
