<template>
  <article class="docs-content">
    <h1>{{ title }}</h1>
    <p class="lead">{{ description }}</p>

    <div class="docs-callout docs-callout-info">
      上传器是基于 Bootstrap 样式封装成 Vue 组件。其官方 <a href="https://bootstrap-zh.cn/docs/5.3/forms/form-control/#%E6%96%87%E4%BB%B6%E8%BE%93%E5%85%A5%E6%A1%86">Bootstrap 文件输入框</a> 可用于手动上传功能。
    </div>

    <h2 id="image-one-upload">单图片上传<a class="anchor-link" href="#image-one-upload" aria-label="单图片上传"></a></h2>
    <p>
      用于用户头像上传，封面上传等单图片场景。通过 <code>width、height</code> 属性设置图片显示大小。通过 <code>img-url</code> 属性设置图片地址。监听
      <code>file-preview</code> 事件进行点击预览按钮后查看图片操作。
    </p>
    <div class="docs-example"><ImageOneUpload /></div>
    <CodeWrapper :code="ImageOneUploadCode" />

    <h2 id="image-many-upload">多图片上传<a class="anchor-link" href="#image-many-upload" aria-label="多图片上传"></a></h2>
    <p>
      用于多张图片批量上传。通过 <code>width、height</code> 属性设置图片显示大小。通过 <code>img-urls</code> 属性设置图片地址。 通过
      <code>sortable</code> 属性启动排序功能，<span class="text-bg-warning"><strong>触摸设备</strong>上排序功能目前不支持。</span>
    </p>
    <div class="docs-example"><ImageManyUpload /></div>
    <CodeWrapper :code="ImageManyUploadCode" />

    <h2 id="file-upolad">文件上传<a class="anchor-link" href="#file-upolad" aria-label="文件上传"></a></h2>
    <p>
      通过 <code>file-list</code> 属性设置已上传文件信息, 通过 <code>multiple</code> 属性设置是否多文件上传，默认为 <code>false</code>。监听
      <code>file-change</code> 事件进行文件列表变化后的相关操作，例如验证，上传等逻辑。监听 <code>file-remove</code> 事件进行文件删除后的相关操作。
    </p>
    <div class="docs-example"><FileUpolad /></div>
    <CodeWrapper :code="FileUpoladCode" />

    <h2 id="manual-upolad">手动上传<a class="anchor-link" href="#manual-upolad" aria-label="手动上传"></a></h2>
    <div class="docs-example"><ManualUpload /></div>
    <CodeWrapper :code="ManualUploadCode" />

    <DocsPager />
  </article>

  <nav v-scrollspy class="docs-toc" aria-label="本页目录">
    <ul>
      <li><a href="#image-one-upload">单图片上传</a></li>
      <li><a href="#image-many-upload">多图片上传</a></li>
      <li><a href="#file-upolad">文件上传</a></li>
      <li><a href="#manual-upolad">手动上传</a></li>
    </ul>
  </nav>
</template>

<script setup>
const title = '上传器';
const description = '用户通过它从设备中选择一个或多个文件，供表单提交或 JavaScript 处理。';

import ImageManyUpload from './image-many-upload.vue';
import ImageOneUpload from './image-one-upload.vue';
import FileUpolad from './file-upolad.vue';
import ManualUpload from './manual-upload.vue';

import ImageManyUploadCode from './image-many-upload.vue?raw';
import ImageOneUploadCode from './image-one-upload.vue?raw';
import FileUpoladCode from './file-upolad.vue?raw';
import ManualUploadCode from './manual-upload.vue?raw';

import CodeWrapper from '@/components/CodeWrapper.vue';
import DocsPager from '@/components/DocsPager.vue';
import { useSeoMeta } from '@unhead/vue';
import data from '@/assets/data.js';
useSeoMeta({
  title: `${title} - ${data.title}`,
  description: description
});
</script>
