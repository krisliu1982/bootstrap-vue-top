<template>
  <article class="docs-content">
    <h1>{{ title }}</h1>
    <p class="lead">{{ description }}</p>

    <div class="docs-callout docs-callout-info">
      上传器是基于 Bootstrap 样式封装成 Vue 组件。其官方 <a href="https://bootstrap-zh.cn/docs/5.3/forms/form-control/#%E6%96%87%E4%BB%B6%E8%BE%93%E5%85%A5%E6%A1%86">Bootstrap 文件输入框</a> 可用于手动上传功能。
    </div>

    <h2 id="image-one-upload">单图片上传<a class="anchor-link" href="#image-one-upload" aria-label="单图片上传"></a></h2>
    <p>
      使用 <code>BvImageOneUploader</code> 处理头像、封面等单图场景。上传区域为空时通过 <code>img-url</code> 设置图片地址，显示图片后点击图片触发
      <code>file-preview</code>，点击删除按钮触发 <code>file-remove</code>。选中本地图片后会触发 <code>file-change</code>，可在此校验、上传并设置预览图。
    </p>
    <div class="docs-example"><ImageOneUpload /></div>
    <CodeWrapper :code="ImageOneUploadCode" />

    <h2 id="image-many-upload">多图片上传<a class="anchor-link" href="#image-many-upload" aria-label="多图片上传"></a></h2>
    <p>
      使用 <code>BvImageManyUploader</code> 处理多张图片。通过 <code>v-model:img-urls</code> 绑定图片地址数组，通过 <code>width</code>、<code>height</code>
      设置每张图片的尺寸。设置 <code>sortable</code> 后，可在桌面端从拖动按钮开始按住左键拖拽图片排序；拖拽会更新绑定数组的顺序，不会触发
      <code>file-remove</code>。<code>file-remove</code> 和 <code>file-preview</code> 事件都携带图片在数组中的索引。
    </p>
    <div class="docs-example"><ImageManyUpload /></div>
    <CodeWrapper :code="ImageManyUploadCode" />

    <h2 id="file-upload">文件上传<a class="anchor-link" href="#file-upload" aria-label="文件上传"></a></h2>
    <p>
      使用 <code>BvFileUploader</code>，通过 <code>file-list</code> 传入文件对象数组，每项包含 <code>name</code> 和 <code>size</code>（字节）。默认单选，添加
      <code>multiple</code> 可多选；组件会显示文件名、格式化大小、预览按钮和移除按钮。通过 <code>#trigger</code>
      插槽提供单个根元素的触发内容，点击后打开文件选择器；<code>#tip</code> 插槽用于显示提示文字。<code>file-change</code> 事件参数是
      <code>input</code> 元素，而非文件数组；组件不会自动更新 <code>file-list</code>，需在事件处理函数中维护列表。
    </p>
    <div class="docs-example"><FileUpload /></div>
    <CodeWrapper :code="FileUploadCode" />

    <h2 id="manual-upload">手动上传<a class="anchor-link" href="#manual-upload" aria-label="手动上传"></a></h2>
    <p>使用 <a href="https://bootstrap-zh.cn/docs/5.3/forms/input-group/">Bootstrap 输入框组</a> 组合文件输入框与上传按钮，让用户确认文件后再提交。可参考以下示例处理提交逻辑。</p>
    <div class="docs-example"><ManualUpload /></div>
    <CodeWrapper :code="ManualUploadCode" />

    <h2 id="api">组件 API<a class="anchor-link" href="#api" aria-label="组件 API"></a></h2>
    <p>
      单图片上传和多图片上传组件还支持 <code>width</code>（默认 <code>160px</code>）、<code>height</code>（默认 <code>160px</code>）和 <code>disabled</code>（默认
      <code>false</code>），分别设置图片区域尺寸和禁用上传、删除、排序及预览操作。
    </p>
    <p>
      三个上传器均提供 <code>#tip</code> 提示插槽，以及 <code>file-change</code>、<code>file-remove</code> 和 <code>file-preview</code> 事件。组件不会自动上传文件，也不会自动释放本地预览地址。
    </p>
    <div class="table-responsive">
      <table class="table align-middle">
        <thead>
          <tr>
            <th scope="col">组件</th>
            <th scope="col">数据绑定 / 属性</th>
            <th scope="col">说明</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>BvImageOneUploader</code></td>
            <td><code>img-url</code></td>
            <td>String，默认 null。有图片地址时显示图片和删除按钮，否则显示上传按钮。</td>
          </tr>
          <tr>
            <td><code>BvImageManyUploader</code></td>
            <td><code>v-model:img-urls</code></td>
            <td>String[]，默认 []。通过受控数组展示图片，移除和排序只修改数组；空数组时仍显示上传按钮。</td>
          </tr>
          <tr>
            <td><code>BvImageManyUploader</code></td>
            <td><code>sortable</code></td>
            <td>Boolean，默认 false。提供排序拖动按钮，使用鼠标在桌面端操作，触摸设备上不适用。</td>
          </tr>
          <tr>
            <td><code>BvFileUploader</code></td>
            <td><code>file-list</code></td>
            <td>Array，默认 []。每项至少包含 name 和 size，用于展示文件列表。</td>
          </tr>
          <tr>
            <td><code>BvFileUploader</code></td>
            <td><code>multiple</code></td>
            <td>Boolean，默认 false。为 true 时允许一次选择多个文件，不需要再设置 input 的多个属性。</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p>下表列出三个上传器共有的事件，在模板中监听即可接收对应的参数。</p>
    <div class="table-responsive">
      <table class="table align-middle">
        <thead>
          <tr>
            <th scope="col">事件</th>
            <th scope="col">触发时机</th>
            <th scope="col">参数</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>file-change</code></td>
            <td>用户通过文件选择器选择文件后。</td>
            <td>原生 input 元素。从 input.files 读取本次选择的文件；空选时先检查，处理后可清空 input.value 以便再次选择同一文件。</td>
          </tr>
          <tr>
            <td><code>file-remove</code></td>
            <td>点击图片或文件条目上的删除按钮后。</td>
            <td>多图片上传器传入图片索引；文件上传器传入条目索引；单图片上传器不传参数。</td>
          </tr>
          <tr>
            <td><code>file-preview</code></td>
            <td>点击已上传图片或文件条目的预览按钮后。</td>
            <td>多图片上传器传入图片索引；文件上传器传入条目索引；单图片上传器不传参数。</td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="docs-callout docs-callout-warning">
      <strong>使用提示：</strong>图片上传器不会展示图片加载错误；多图片上传器使用图片地址作为列表键，请为每张图使用唯一且稳定的地址，并考虑在移除或替换图片时释放通过
      <code>URL.createObjectURL()</code> 创建的临时地址。<code>BvFileUploader</code> 仅支持通过 <code>#trigger</code> 插槽自定义触发内容；默认插槽和
      <code>disabled</code> 属性不会被处理，触发按钮的禁用状态需自行控制。
    </div>

    <DocsPager />
  </article>

  <nav v-scrollspy class="docs-toc" aria-label="本页目录">
    <ul>
      <li><a href="#image-one-upload">单图片上传</a></li>
      <li><a href="#image-many-upload">多图片上传</a></li>
      <li><a href="#file-upload">文件上传</a></li>
      <li><a href="#manual-upload">手动上传</a></li>
      <li><a href="#api">组件 API</a></li>
    </ul>
  </nav>
</template>

<script setup>
const title = '上传器';
const description = '基于 Bootstrap 样式封装的 Vue 上传器组件，支持单图片、多图片、文件选择和手动上传。';

import ImageManyUpload from './image-many-upload.vue';
import ImageOneUpload from './image-one-upload.vue';
import FileUpload from './file-upload.vue';
import ManualUpload from './manual-upload.vue';

import ImageManyUploadCode from './image-many-upload.vue?raw';
import ImageOneUploadCode from './image-one-upload.vue?raw';
import FileUploadCode from './file-upload.vue?raw';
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
