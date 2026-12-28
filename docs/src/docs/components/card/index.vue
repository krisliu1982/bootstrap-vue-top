<template>
  <article class="docs-content">
    <h1>{{ title }}</h1>
    <p class="lead">{{ description }}</p>
    <div class="docs-callout docs-callout-info">
      卡片使用 <a href="https://bootstrap-zh.cn/docs/5.3/components/card/">Bootstrap Card</a> 样式，本组件库未对其提供额外的 Vue 封装。 示例使用带 Bootstrap
      类名的 HTML，可直接放入 Vue 模板；需要点击交互的按钮、链接或选项卡请结合相应组件或自行处理。
    </div>

    <h2 id="basic-usage">基本用法<a class="anchor-link" href="#basic-usage" aria-label="基本用法"></a></h2>
    <p>
      使用 <code>.card</code> 包裹内容，通常以 <code>.card-body</code> 承载标题、正文和操作。可以用 <code>.card-title</code>、 <code>.card-subtitle</code> 和
      <code>.card-text</code> 组织文字；在正文之外添加 <code>.card-header</code>、<code>.card-footer</code> 或带
      <code>.list-group-flush</code> 的列表。示例展示了图片加按钮、仅文字、列表和头尾栏等常见内容。
    </p>
    <div class="docs-example"><BasicUsage /></div>
    <CodeWrapper :code="BasicUsageCode" />

    <h2 id="sizing">尺寸<a class="anchor-link" href="#sizing" aria-label="尺寸"></a></h2>
    <p>
      卡片默认占满可用宽度。在容器上设置固定宽度（如 <code>style="width: 18rem"</code>）或最大宽度，可以限制卡片尺寸。
      也可以将卡片放入网格列中，让它随列宽调整；下例在 <code>sm</code> 及以上断点各占半行，小屏则各占一整行。
    </p>
    <div class="docs-example"><Sizing /></div>
    <CodeWrapper :code="SizingCode" />

    <h2 id="text-alignment">文本对齐<a class="anchor-link" href="#text-alignment" aria-label="文本对齐"></a></h2>
    <p>使用 <code>.text-start</code>、<code>.text-center</code> 或 <code>.text-end</code> 调整卡片内容的对齐方式。下例依次展示默认左对齐、居中和右对齐。</p>
    <div class="docs-example"><TextAlignment /></div>
    <CodeWrapper :code="TextAlignmentCode" />

    <h2 id="navigation">与导航组合<a class="anchor-link" href="#navigation" aria-label="与导航组合"></a></h2>
    <p>
      在 <code>.card-header</code> 中使用带 <code>.nav-tabs.card-header-tabs</code> 的导航，即可获得选项卡外观的页眉。为当前项添加
      <code>.active</code>，为禁用项使用 <code>.disabled</code> 和 <code>aria-disabled="true"</code>。本例仅展示选项卡样式，不切换卡片内容。
    </p>
    <div class="docs-example"><Navigation /></div>
    <CodeWrapper :code="NavigationCode" />

    <h2 id="images">图片<a class="anchor-link" href="#images" aria-label="图片"></a></h2>
    <h3 id="image-caps">图片封面<a class="anchor-link" href="#image-caps" aria-label="图片封面"></a></h3>
    <p>
      在卡片顶部或底部添加图片：<code>.card-img-top</code> 将图片放在卡片上方，<code>.card-img-bottom</code> 将其放在卡片下方。为图片设置清晰的
      <code>alt</code>，以说明其内容。
    </p>
    <div class="docs-example"><ImageCaps /></div>
    <CodeWrapper :code="ImageCapsCode" />

    <h3 id="image-overlays">图片叠加<a class="anchor-link" href="#image-overlays" aria-label="图片叠加"></a></h3>
    <p>
      使用 <code>.card-img</code> 将图片设为卡片背景，再通过 <code>.card-img-overlay</code> 把标题和正文叠加到图片上。 本例还使用
      <code>.text-bg-dark</code> 提供深色背景和浅色文字，以便在深色图片上阅读。
    </p>
    <div class="docs-example"><ImageOverlays /></div>
    <CodeWrapper :code="ImageOverlaysCode" />

    <h3 id="horizontal">水平排列<a class="anchor-link" href="#horizontal" aria-label="水平排列"></a></h3>
    <p>
      在卡片内使用 <code>.row.g-0</code>，图片列使用 <code>.col-md-4</code>，内容列使用 <code>.col-md-8</code>，即可制作响应式水平卡片。 图片可使用
      <code>.img-fluid.rounded-start</code> 自适应列宽并保留左侧圆角。示例通过 <code>max-width: 540px</code> 限制宽度。
    </p>
    <div class="docs-example"><Horizontal /></div>
    <CodeWrapper :code="HorizontalCode" />

    <h2 id="styles">卡片样式<a class="anchor-link" href="#styles" aria-label="卡片样式"></a></h2>
    <h3 id="background-colors">背景颜色<a class="anchor-link" href="#background-colors" aria-label="背景颜色"></a></h3>
    <p>
      通过 <code>.text-bg-{context}</code> 设置卡片的背景色和文字颜色。支持
      <code>primary | secondary | success | danger | warning | info | light | dark</code> 八种颜色。
    </p>
    <div class="docs-example"><BackgroundColors /></div>
    <CodeWrapper :code="BackgroundColorsCode" />

    <h3 id="borders">边框<a class="anchor-link" href="#borders" aria-label="边框"></a></h3>
    <p>
      使用 <code>.border-{context}</code> 可更改卡片边框颜色，同样支持上述八种颜色。需要同时为文字着色时，可在 <code>.card-body</code> 上使用
      <code>.text-{context}</code>；下例中警告、信息和浅色只调整边框，深色等部分示例还会为正文着色。
    </p>
    <div class="docs-example"><Borders /></div>
    <CodeWrapper :code="BordersCode" />

    <h3 id="mixed-styles">混合样式<a class="anchor-link" href="#mixed-styles" aria-label="混合样式"></a></h3>
    <p>
      可分别调整卡片、页眉和页脚的边框颜色。本例通过 <code>.bg-transparent</code> 移除页眉与页脚底色，并使用
      <code>.border-success</code> 让它们的底边或顶边与卡片边框协调。
    </p>
    <div class="docs-example"><MixedStyles /></div>
    <CodeWrapper :code="MixedStylesCode" />

    <h2 id="layouts">卡片布局<a class="anchor-link" href="#layouts" aria-label="卡片布局"></a></h2>
    <h3 id="card-groups">卡片组<a class="anchor-link" href="#card-groups" aria-label="卡片组"></a></h3>
    <p>
      将多个 <code>.card</code> 放入 <code>.card-group</code>，可组成外观相连的卡片组。在 <code>sm</code>
      及以上断点，卡片会等宽排列、边框合并，并自动等高。本例的正文长度不同，但页脚位于同一水平线上。
    </p>
    <div class="docs-example"><CardGroups /></div>
    <CodeWrapper :code="CardGroupsCode" />

    <h3 id="grid-cards">网格卡片<a class="anchor-link" href="#grid-cards" aria-label="网格卡片"></a></h3>
    <p>
      使用 <code>.row.row-cols-1.row-cols-md-3.g-4</code>，让卡片在中等及以上断点每行最多显示三列，小屏每次显示一张。 每个卡片由独立的
      <code>.col</code> 包裹，因此高度默认随内容变化；如需让同一行的卡片等高，请参见下方示例。
    </p>
    <div class="docs-example"><GridCards /></div>
    <CodeWrapper :code="GridCardsCode" />

    <h3 id="equal-height-cards">等高网格卡片<a class="anchor-link" href="#equal-height-cards" aria-label="等高网格卡片"></a></h3>
    <p>为网格中的每张卡片添加 <code>.h-100</code>，即可让卡片撑满所在列的高度，与同一行的最高卡片一致。下例包含较短的正文，可用它比较添加前后的效果。</p>
    <div class="docs-example"><EqualHeightCards /></div>
    <CodeWrapper :code="EqualHeightCardsCode" />

    <h2 id="api">样式参考<a class="anchor-link" href="#api" aria-label="样式参考"></a></h2>
    <div class="table-responsive">
      <table class="table">
        <thead>
          <tr>
            <th>类名或变量</th>
            <th>说明</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>.card</code></td>
            <td>创建卡片容器，提供弹性纵向布局、边框和圆角等样式。</td>
          </tr>
          <tr>
            <td><code>.card-body</code></td>
            <td>为卡片内容添加内边距。</td>
          </tr>
          <tr>
            <td><code>.card-title</code>、<code>.card-subtitle</code>、<code>.card-text</code></td>
            <td>设置卡片标题、副标题和正文文本样式。</td>
          </tr>
          <tr>
            <td><code>.card-header</code>、<code>.card-footer</code></td>
            <td>分别添加带分隔线的页眉和页脚。</td>
          </tr>
          <tr>
            <td><code>.card-link</code></td>
            <td>设置卡片内链接样式，并为相邻链接增加间隔。</td>
          </tr>
          <tr>
            <td><code>.card-img-top</code>、<code>.card-img-bottom</code></td>
            <td>在卡片顶部或底部添加图片，宽度铺满并匹配对应角的圆角。</td>
          </tr>
          <tr>
            <td><code>.card-img</code>、<code>.card-img-overlay</code></td>
            <td>分别设置铺满卡片的背景图和叠加内容区域。</td>
          </tr>
          <tr>
            <td><code>.card-group</code></td>
            <td>将卡片组合为外观相连、等宽的卡片组。</td>
          </tr>
          <tr>
            <td><code>--bs-card-spacer-x</code>、<code>--bs-card-spacer-y</code></td>
            <td>设置卡片内容的水平、垂直内边距；也可用其他 <code>--bs-card-*</code> 变量调整颜色、圆角及边框等样式。</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p>
      更多样式和用法请阅读
      <a href="https://bootstrap-zh.cn/docs/5.3/components/card/">Bootstrap Card 官方文档</a>。
    </p>
    <DocsPager />
  </article>

  <nav v-scrollspy class="docs-toc" aria-label="本页目录">
    <ul>
      <li><a href="#basic-usage">基本用法</a></li>
      <li><a href="#sizing">尺寸</a></li>
      <li><a href="#text-alignment">文本对齐</a></li>
      <li><a href="#navigation">与导航组合</a></li>
      <li>
        <a href="#images">图片</a>
        <ul>
          <li><a href="#image-caps">图片封面</a></li>
          <li><a href="#image-overlays">图片叠加</a></li>
          <li><a href="#horizontal">水平排列</a></li>
        </ul>
      </li>
      <li>
        <a href="#styles">卡片样式</a>
        <ul>
          <li><a href="#background-colors">背景颜色</a></li>
          <li><a href="#borders">边框</a></li>
          <li><a href="#mixed-styles">混合样式</a></li>
        </ul>
      </li>
      <li>
        <a href="#layouts">卡片布局</a>
        <ul>
          <li><a href="#card-groups">卡片组</a></li>
          <li><a href="#grid-cards">网格卡片</a></li>
          <li><a href="#equal-height-cards">等高网格卡片</a></li>
        </ul>
      </li>
      <li><a href="#api">样式参考</a></li>
    </ul>
  </nav>
</template>

<script setup>
import BackgroundColors from './background-colors.vue';
import BasicUsage from './basic-usage.vue';
import Borders from './borders.vue';
import CardGroups from './card-groups.vue';
import EqualHeightCards from './equal-height-cards.vue';
import GridCards from './grid-cards.vue';
import Horizontal from './horizontal.vue';
import ImageCaps from './image-caps.vue';
import ImageOverlays from './image-overlays.vue';
import MixedStyles from './mixed-styles.vue';
import Navigation from './navigation.vue';
import Sizing from './sizing.vue';
import TextAlignment from './text-alignment.vue';

import BackgroundColorsCode from './background-colors.vue?raw';
import BasicUsageCode from './basic-usage.vue?raw';
import BordersCode from './borders.vue?raw';
import CardGroupsCode from './card-groups.vue?raw';
import EqualHeightCardsCode from './equal-height-cards.vue?raw';
import GridCardsCode from './grid-cards.vue?raw';
import HorizontalCode from './horizontal.vue?raw';
import ImageCapsCode from './image-caps.vue?raw';
import ImageOverlaysCode from './image-overlays.vue?raw';
import MixedStylesCode from './mixed-styles.vue?raw';
import NavigationCode from './navigation.vue?raw';
import SizingCode from './sizing.vue?raw';
import TextAlignmentCode from './text-alignment.vue?raw';

import CodeWrapper from '@/components/CodeWrapper.vue';
import DocsPager from '@/components/DocsPager.vue';
import { useSeoMeta } from '@unhead/vue';
import data from '@/assets/data.js';

const title = '卡片';
const description = '使用灵活可扩展的 Bootstrap 卡片容器展示内容，探索图片、配色、导航及网格等布局示例。';

useSeoMeta({
  title: `${title} - ${data.title}`,
  description
});
</script>
