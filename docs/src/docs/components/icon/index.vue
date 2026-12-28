<template>
  <article class="docs-content">
    <h1>{{ title }}</h1>
    <p class="lead">{{ description }}</p>
    <div class="docs-callout docs-callout-info">
      图标使用 <a href="https://icons.getbootstrap.com/" target="_blank" rel="noopener noreferrer">Bootstrap Icons</a> 的 SVG，本组件库未提供额外的 Vue
      图标组件。 示例通过 <code>unplugin-icons</code> 将图标按需编译为 Vue 组件，不依赖 Bootstrap JavaScript。
    </div>

    <h2 id="usage">如何使用<a class="anchor-link" href="#usage" aria-label="如何使用"></a></h2>
    <p>
      使用 <code>unplugin-icons</code> 方式按需打包，只有你实际用到的图标才会进入最终构建产物，适合大多数 Vite 项目。 本库已经包含上述图标样式时，可跳过下面的
      CSS 步骤；未使用本库样式时，需要为图标自行添加 <code>.bi</code> 类。
    </p>
    <ol class="ps-3">
      <li>
        <p><strong>安装依赖</strong></p>
        <CodeWrapper code="npm i -D unplugin-icons unplugin-vue-components @iconify-json/bi" lang="shell" />
        <p>
          <code>@iconify-json/bi</code> 提供图标数据和 TypeScript 类型；如使用 TypeScript，可在 <code>tsconfig.json</code> 的
          <code>compilerOptions.types</code> 中添加 <code>"unplugin-icons/types/vue"</code>。
        </p>
      </li>
      <li>
        <p>
          <strong>配置 <code>vite.config.js</code></strong>
        </p>
        <CodeWrapper :code="ViteConfigJSCode" lang="javascript" />
        <p>
          <code>default-class</code> 让所有生成的图标默认带有 <code>.bi</code> 类。示例采用自动导入，模板中写 <code>&lt;bi-heart-fill /&gt;</code>，对应图标名为
          <code>heart-fill</code>；也可以在脚本中导入 <code>import IconHeartFill from '~icons/bi/heart-fill';</code>，然后使用
          <code>&lt;IconHeartFill /&gt;</code>。
        </p>
      </li>
      <li>
        <p>
          <strong>在 CSS 中添加 <code>.bi</code> 样式类</strong>
        </p>
        <CodeWrapper
          code=".bi {
  width: 1em;
  height: 1em;
  line-height: 1;
  display: inline-block;
  vertical-align: -0.125em;
  fill: currentColor;
}"
          lang="css"
        />
        <p>图标宽高为 <code>1em</code>，会跟随所在文字的字号缩放；<code>fill: currentColor</code> 使其继承文字颜色。</p>
      </li>
      <li>
        <p><strong>在模板中使用</strong></p>
        <div class="docs-example"><Usage /></div>
        <CodeWrapper :code="UsageCode" />
        <p>
          以上是部分示例图标，更多图标请查阅 <a href="https://icons.getbootstrap.com/" target="_blank" rel="noopener noreferrer">Bootstrap Icons</a>。
        </p>
      </li>
    </ol>

    <h2 id="size-and-color">尺寸与颜色<a class="anchor-link" href="#size-and-color" aria-label="尺寸与颜色"></a></h2>
    <p>
      使用 Bootstrap 的 <code>.fs-1</code>、<code>.fs-2</code> 等工具类设置字号即可改变图标大小，也可使用内联样式设置 <code>font-size</code>。 使用
      <code>.text-primary</code>、<code>.text-success</code> 等文字颜色工具类即可修改图标颜色。示例中的默认大小与周围正文一致。
    </p>
    <div class="docs-example"><SizeAndColor /></div>
    <CodeWrapper :code="SizeAndColorCode" />

    <h2 id="with-text">图文组合<a class="anchor-link" href="#with-text" aria-label="图文组合"></a></h2>
    <p>
      将图标放在文字前，并添加 <code>.me-1</code>、<code>.me-2</code> 等间距工具类，即可调整图标与文字的间隔。图标与文字会一起换行。 只用于装饰的图标应标记
      <code>aria-hidden="true"</code>；仅靠图标表达含义的按钮需要提供文字或辅助技术可读的名称。
    </p>
    <div class="docs-example"><WithText /></div>
    <CodeWrapper :code="WithTextCode" />

    <h2 id="buttons">按钮中的图标<a class="anchor-link" href="#buttons" aria-label="按钮中的图标"></a></h2>
    <p>
      在按钮中放图标时，以 <code>.btn</code> 和颜色、样式类为基础，并通过 <code>.d-inline-flex.align-items-center.gap-2</code> 居中内容并控制图标与文字的间隔。
      只有图标的按钮请使用 <code>aria-label</code>，避免用图标本身充当可读名称。下方搜索按钮仅用于展示，点击不会执行搜索。
    </p>
    <div class="docs-example"><Buttons /></div>
    <CodeWrapper :code="ButtonsCode" />

    <h2 id="interaction">交互状态<a class="anchor-link" href="#interaction" aria-label="交互状态"></a></h2>
    <p>
      收藏等可切换图标可以同时切换实心和描边版本。通过 <code>aria-pressed</code> 表示收藏状态，配合 <code>aria-label</code> 说明操作；装饰图标无需再次被读出。
      点击右侧按钮可切换收藏，图片为外部占位资源。
    </p>
    <div class="docs-example"><Interaction /></div>
    <CodeWrapper :code="InteractionCode" />

    <h2 id="gallery">常用图标<a class="anchor-link" href="#gallery" aria-label="常用图标"></a></h2>
    <p>
      以下图标覆盖导航、操作、反馈和社交等常见用途，名称遵循 Bootstrap Icons 的命名。可在
      <a href="https://icons.getbootstrap.com/" target="_blank" rel="noopener noreferrer">Bootstrap Icons</a>
      中查找更多图标。图标是独立导入的 Vue 组件：若在数组中动态组合，可用 <code>markRaw()</code> 或
      <code>&lt;component :is="icon" /&gt;</code> 渲染，并以图标名称作为 <code>key</code>。
    </p>
    <div class="docs-example"><Gallery /></div>
    <CodeWrapper :code="GalleryCode" />

    <h2 id="accessibility">可访问性<a class="anchor-link" href="#accessibility" aria-label="可访问性"></a></h2>
    <p>
      图标默认只有 SVG 图形，没有文字。与可见标签搭配使用时，为图标添加 <code>aria-hidden="true"</code>；只有图标的交互控件应提供描述用途的
      <code>aria-label</code>。不要同时给纯装饰图标添加可读名称，否则辅助技术可能重复读出。图标可以作为文字颜色和字号的参照，例如错误反馈可使用
      <code>.text-danger</code>，但状态不能仅依赖颜色区分。
    </p>
    <p>
      图标可用于日常界面操作，但本页只演示静态图标和收藏状态，不包含路由、网络请求或业务逻辑。了解图标集及命名可查阅
      <a href="https://icons.getbootstrap.com/" target="_blank" rel="noopener noreferrer">Bootstrap Icons 官方图标库</a>。
    </p>
    <DocsPager />
  </article>

  <nav v-scrollspy class="docs-toc" aria-label="本页目录">
    <ul>
      <li><a href="#usage">如何使用</a></li>
      <li><a href="#size-and-color">尺寸与颜色</a></li>
      <li><a href="#with-text">图文组合</a></li>
      <li><a href="#buttons">按钮中的图标</a></li>
      <li><a href="#interaction">交互状态</a></li>
      <li><a href="#gallery">常用图标</a></li>
      <li><a href="#accessibility">可访问性</a></li>
    </ul>
  </nav>
</template>

<script setup>
import ViteConfigJSCode from './vite.config.js?raw';

import Buttons from './buttons.vue';
import Gallery from './gallery.vue';
import Interaction from './interaction.vue';
import SizeAndColor from './size-and-color.vue';
import Usage from './usage.vue';
import WithText from './with-text.vue';

import ButtonsCode from './buttons.vue?raw';
import GalleryCode from './gallery.vue?raw';
import InteractionCode from './interaction.vue?raw';
import SizeAndColorCode from './size-and-color.vue?raw';
import UsageCode from './usage.vue?raw';
import WithTextCode from './with-text.vue?raw';

import CodeWrapper from '@/components/CodeWrapper.vue';
import DocsPager from '@/components/DocsPager.vue';
import { useSeoMeta } from '@unhead/vue';
import data from '@/assets/data.js';

const title = '图标';
const description = '使用 Bootstrap Icons 的 SVG 图标，并为界面补充尺寸、配色、图文按钮与交互状态示例。';

useSeoMeta({
  title: `${title} - ${data.title}`,
  description
});
</script>
