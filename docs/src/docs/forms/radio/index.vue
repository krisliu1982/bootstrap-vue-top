<template>
  <article class="docs-content">
    <h1>{{ title }}</h1>
    <p class="lead">{{ description }}</p>
    <div class="docs-callout docs-callout-info">
      单选框是基于 <a href="https://bootstrap-zh.cn/docs/5.3/forms/checks-radios/">Bootstrap 复选框与单选框</a> 做了一些 Vue 示例，其官方 API
      可直接使用。
    </div>

    <DocsPager />
  </article>
</template>

<script setup>
const title = '单选框';
const description = '浏览器原生单选框，用于让用户从一组互斥选项中只能选一个。';


import CodeWrapper from '@/components/CodeWrapper.vue';
import DocsPager from '@/components/DocsPager.vue';
import { useSeoMeta } from '@unhead/vue';
import data from '@/assets/data.js';
useSeoMeta({
  title: `${title} - ${data.title}`,
  description: description
});
</script>
