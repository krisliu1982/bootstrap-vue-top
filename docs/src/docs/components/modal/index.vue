<template>
  <article class="docs-content">
    <h1>{{ title }}</h1>
    <p class="lead">{{ description }}</p>
    <div class="docs-callout docs-callout-info">
      <code>BvModal</code> 是以 Vue 实现的对话框组件，可使用 Bootstrap 模态框样式和尺寸工具类叠加多个对话框、自定义页脚及拖动标题栏。 它通过
      <code>v-model</code> 控制开关并自动管理焦点与背景滚动，无需加载 Bootstrap JavaScript。
    </div>

    <h2 id="basic-usage">基础用法<a class="anchor-link" href="#basic-usage" aria-label="基础用法"></a></h2>
    <p>
      用必填的布尔值 <code>v-model</code> 绑定开关，将正文放入默认插槽；
      单独的 <code>title</code> 属性显示在页眉中。组件渲染后传送到 <code>&lt;body&gt;</code>，避免受父级
      <code>overflow</code> 或层叠上下文限制。
    </p>
    <p>
      点击关闭按钮、点击背景或按 <code>Esc</code> 会关闭模态框。打开期间将焦点限制在对话框中。
    </p>
    <div class="docs-example"><BasicUsage /></div>
    <CodeWrapper :code="BasicUsageCode" />

    <h2 id="open-many">嵌套多个<a class="anchor-link" href="#open-many" aria-label="嵌套多个"></a></h2>
    <p>
      可将 <code>BvModal</code> 放在另一个模态框内部，在“第一个模态框”中再打开“第二个模态框”。每个对话框都维护独立的开关，关闭内层不会改变外层绑定。
      <code>Esc</code> 只关闭最后打开的可见对话框，焦点与滚动分别由当前顶层及仍有打开的模态框管理；全部关闭后恢复页面滚动。
    </p>
    <div class="docs-example"><OpenMany /></div>
    <CodeWrapper :code="OpenManyCode" />

    <h2 id="footer-slot">底部插槽<a class="anchor-link" href="#footer-slot" aria-label="底部插槽"></a></h2>
    <p>
      仅在提供 <code>#footer</code> 插槽时渲染 <code>.modal-footer</code>，否则底部不显示额外区域。插槽可使用任意内容或按钮，并可同时访问当前组件的
      <code>v-model</code> 来控制关闭。
    </p>
    <div class="docs-example"><FooterSlot /></div>
    <CodeWrapper :code="FooterSlotCode" />

    <h2 id="static-background">静态背景<a class="anchor-link" href="#static-background" aria-label="静态背景"></a></h2>
    <p>
      将 <code>backdrop</code> 设为 <code>static</code> 后，点击对话框外的背景不会关闭模态框；在未启用“减少动态效果”时，内容框会短暂显示一圈蓝色反馈。
      <code>backdrop</code> 不控制是否显示背景本身，也不改变 <code>Esc</code> 或关闭按钮的行为。需要主动关闭时，可使用页脚按钮或按 <code>Esc</code>。
    </p>
    <div class="docs-example"><StaticBackground /></div>
    <CodeWrapper :code="StaticBackgroundCode" />

    <h2 id="long-content">大量内容<a class="anchor-link" href="#long-content" aria-label="大量内容"></a></h2>
    <p>内容超过视口高度时，外层模态框可独立于页面滚动；打开模态框时页面滚动也被锁定。下例先展示滚动整个模态框，再展示仅滚动其正文区和底部工具区的方式。</p>
    <div class="docs-example"><LongContent /></div>
    <CodeWrapper :code="LongContentCode" />
    <p>
      添加 <code>dialog-class="modal-dialog-scrollable"</code> 后，Bootstrap 样式会限制对话框高度并让 <code>.modal-body</code> 独立滚动，页眉和页脚保持固定。
      组件的 <code>dialog-class</code> 仅将类名添加到 <code>.modal-dialog</code>，不限制内容长度；当内容足够长、无法容纳时，滚动容器才会出现滚动条。
    </p>
    <div class="docs-example"><LongContentScrollable /></div>
    <CodeWrapper :code="LongContentScrollableCode" />

    <h2 id="align-center">垂直居中<a class="anchor-link" href="#align-center" aria-label="垂直居中"></a></h2>
    <p>
      在 <code>dialog-class</code> 中添加 <code>.modal-dialog-centered</code>，即可让对话框在垂直方向上居中显示。该属性可用于叠加多个 Bootstrap 类，用空格分隔。
    </p>
    <div class="docs-example"><AlignCenter /></div>
    <CodeWrapper :code="AlignCenterCode" />

    <h2 id="optional-size">可选尺寸<a class="anchor-link" href="#optional-size" aria-label="可选尺寸"></a></h2>
    <p>
      模态框有四种可选的尺寸，将修饰符类传入 <code>dialog-class</code> 即可生效。尺寸是弹窗的最大宽度限制；在较窄的视口中，<code>.modal-dialog</code>
      自身的外边距也会限制实际可用宽度，避免出现横向滚动。
    </p>
    <div class="table-responsive">
      <table class="table">
        <thead>
          <tr>
            <th>尺寸</th>
            <th>类名</th>
            <th>模态框最大宽度</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>小</td>
            <td><code>.modal-sm</code></td>
            <td><code>300px</code></td>
          </tr>
          <tr>
            <td>默认</td>
            <td><span class="text-body-secondary">无</span></td>
            <td><code>500px</code></td>
          </tr>
          <tr>
            <td>大</td>
            <td><code>.modal-lg</code></td>
            <td><code>800px</code></td>
          </tr>
          <tr>
            <td>特大</td>
            <td><code>.modal-xl</code></td>
            <td><code>1140px</code></td>
          </tr>
          <tr>
            <td>超特大</td>
            <td><code>.modal-xxl</code></td>
            <td><code>1320px</code></td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="docs-example"><OptionalSize /></div>
    <CodeWrapper :code="OptionalSizeCode" />

    <h2 id="fullscreen">全屏模态框<a class="anchor-link" href="#fullscreen" aria-label="全屏模态框"></a></h2>
    <p>
      在 <code>dialog-class</code> 中设置全屏类即可。下表列出每种全屏样式在哪些屏幕宽度内生效；达到对应断点宽度后恢复为普通模态框，而非继续全屏。
      可以缩小浏览器窗口或调整视口宽度查看效果。
    </p>
    <div class="table-responsive">
      <table class="table">
        <thead>
          <tr>
            <th>类名</th>
            <th>全屏显示范围</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>.modal-fullscreen</code></td>
            <td>所有视口宽度</td>
          </tr>
          <tr>
            <td><code>.modal-fullscreen-sm-down</code></td>
            <td>小于 <code>576px</code></td>
          </tr>
          <tr>
            <td><code>.modal-fullscreen-md-down</code></td>
            <td>小于 <code>768px</code></td>
          </tr>
          <tr>
            <td><code>.modal-fullscreen-lg-down</code></td>
            <td>小于 <code>992px</code></td>
          </tr>
          <tr>
            <td><code>.modal-fullscreen-xl-down</code></td>
            <td>小于 <code>1200px</code></td>
          </tr>
          <tr>
            <td><code>.modal-fullscreen-xxl-down</code></td>
            <td>小于 <code>1400px</code></td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="docs-example"><Fullscreen /></div>
    <CodeWrapper :code="FullscreenCode" />

    <h2 id="close-destroy">关闭时销毁<a class="anchor-link" href="#close-destroy" aria-label="关闭时销毁"></a></h2>
    <p>
      默认关闭后内容仍保留在隐藏的对话框中，再次打开不重新创建插槽内容。设置
      <code>:destroy="true"</code> 后，关闭时卸载内容区，下次打开重新渲染，插槽内容及内部子组件的状态不再保留。 外部对话框容器与标题仍保留。
    </p>
    <div class="docs-example"><CloseDestroy /></div>
    <CodeWrapper :code="CloseDestroyCode" />

    <h2 id="draggable">可拖拽<a class="anchor-link" href="#draggable" aria-label="可拖拽"></a></h2>
    <p>
      设置 <code>draggable</code> 后，可按住鼠标在标题栏移动 <code>.modal-content</code>，松开后保留位移；也可使用
      <code>dialog-class="modal-dialog-centered"</code>
      让初始位置垂直居中。拖动使用鼠标事件，未实现触摸拖动。调整窗口大小会重置位移；启用 <code>destroy</code> 时关闭即重置并销毁内容。
      非销毁模式关闭时保留内容和位移，下次打开沿用该位置。
    </p>
    <div class="docs-example"><Draggable /></div>
    <CodeWrapper :code="DraggableCode" />

    <h2 id="behavior">交互说明<a class="anchor-link" href="#behavior" aria-label="交互说明"></a></h2>
    <ul class="ps-3">
      <li>允许通过背景、关闭按钮和 <code>Esc</code> 关闭；<code>backdrop="static"</code> 仅影响背景点击。组件不提供公开的打开结果、关闭原因或操作按钮事件。</li>
      <li>打开时在空闲状态下会限制 Tab 焦点在对话框中；启用其他焦点陷阱或嵌套模态框时需检查交互。内置淡入淡出不控制浏览器“减少动态效果”的偏好。</li>
      <li>拖动只支持鼠标，不处理键盘移动；未开放自定义页眉。</li>
      <li>如果只提示或确认简短消息，可参考警示框与警示确认文档，无需嵌入一个完整模态框。</li>
    </ul>

    <h2 id="api">API<a class="anchor-link" href="#api" aria-label="API"></a></h2>
    <h3 id="props">BvModal 属性<a class="anchor-link" href="#props" aria-label="BvModal 属性"></a></h3>
    <div class="table-responsive">
      <table class="table">
        <thead>
          <tr>
            <th>属性</th>
            <th>类型</th>
            <th>默认值</th>
            <th>说明</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><code>v-model</code></td>
            <td><code>Boolean</code></td>
            <td>必填，无默认值</td>
            <td>必填布尔状态，控制是否打开。通过背景、关闭按钮或 Esc 关闭时会同步更新状态。</td>
          </tr>
          <tr>
            <td><code>title</code></td>
            <td><code>String</code></td>
            <td><code>'Modal2'</code></td>
            <td>模态框顶部标题。</td>
          </tr>
          <tr>
            <td><code>backdrop</code></td>
            <td><code>String | Boolean</code></td>
            <td><code>true</code></td>
            <td>
              设为 <code>true</code> 可点击背景关闭；设为 <code>'static'</code> 时背景点击不关闭并给出聚焦脉冲，Esc 仍可关闭。其他值不启用上述背景点击行为。
            </td>
          </tr>
          <tr>
            <td><code>dialog-class</code></td>
            <td><code>String</code></td>
            <td><code>null</code></td>
            <td>添加到 <code>.modal-dialog</code> 的类名，可设置尺寸、全屏、滚动或居中。</td>
          </tr>
          <tr>
            <td><code>destroy</code></td>
            <td><code>Boolean</code></td>
            <td><code>false</code></td>
            <td>关闭时销毁正文、页眉和页脚内容区，下次打开时重新渲染。</td>
          </tr>
          <tr>
            <td><code>draggable</code></td>
            <td><code>Boolean</code></td>
            <td><code>false</code></td>
            <td>是否可通过标题栏使用鼠标拖动对话框。视口调整或启用 <code>destroy</code> 关闭时重置。</td>
          </tr>
        </tbody>
      </table>
    </div>
    <h3 id="slots">插槽<a class="anchor-link" href="#slots" aria-label="插槽"></a></h3>
    <div class="table-responsive">
      <table class="table">
        <thead>
          <tr>
            <th>名称</th>
            <th>说明</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>默认插槽</td>
            <td>显示在 <code>.modal-body</code> 中的内容。</td>
          </tr>
          <tr>
            <td><code>footer</code></td>
            <td>可选底部内容，渲染在 <code>.modal-footer</code> 中，常用于放置确认和取消按钮。</td>
          </tr>
        </tbody>
      </table>
    </div>
    <p>
      <code>BvModal</code> 不提供公开的组件事件、具名页眉插槽或实例方法。Bootstrap 的模态框样式变量调整宽度、背景等外观，相关内容可参考
      <a href="https://bootstrap-zh.cn/docs/5.3/components/modal/">Bootstrap Modal 官方文档</a>。
    </p>
    <DocsPager />
  </article>

  <nav v-scrollspy class="docs-toc" aria-label="本页目录">
    <ul>
      <li><a href="#basic-usage">基础用法</a></li>
      <li><a href="#open-many">嵌套多个</a></li>
      <li><a href="#footer-slot">底部插槽</a></li>
      <li><a href="#static-background">静态背景</a></li>
      <li><a href="#long-content">大量内容</a></li>
      <li><a href="#align-center">垂直居中</a></li>
      <li><a href="#optional-size">可选尺寸</a></li>
      <li><a href="#fullscreen">全屏模态框</a></li>
      <li><a href="#close-destroy">关闭时销毁</a></li>
      <li><a href="#draggable">可拖拽</a></li>
      <li><a href="#behavior">交互说明</a></li>
      <li>
        <a href="#api">API</a>
        <ul>
          <li><a href="#props">BvModal 属性</a></li>
          <li><a href="#slots">插槽</a></li>
        </ul>
      </li>
    </ul>
  </nav>
</template>

<script setup>
import AlignCenter from './align-center.vue';
import BasicUsage from './basic-usage.vue';
import CloseDestroy from './close-destroy.vue';
import Draggable from './draggable.vue';
import FooterSlot from './footer-slot.vue';
import Fullscreen from './fullscreen.vue';
import LongContentScrollable from './long-content-scrollable.vue';
import LongContent from './long-content.vue';
import OpenMany from './open-many.vue';
import OptionalSize from './optional-size.vue';
import StaticBackground from './static-background.vue';

import AlignCenterCode from './align-center.vue?raw';
import BasicUsageCode from './basic-usage.vue?raw';
import CloseDestroyCode from './close-destroy.vue?raw';
import DraggableCode from './draggable.vue?raw';
import FooterSlotCode from './footer-slot.vue?raw';
import FullscreenCode from './fullscreen.vue?raw';
import LongContentScrollableCode from './long-content-scrollable.vue?raw';
import LongContentCode from './long-content.vue?raw';
import OpenManyCode from './open-many.vue?raw';
import OptionalSizeCode from './optional-size.vue?raw';
import StaticBackgroundCode from './static-background.vue?raw';

import CodeWrapper from '@/components/CodeWrapper.vue';
import DocsPager from '@/components/DocsPager.vue';
import { useSeoMeta } from '@unhead/vue';
import data from '@/assets/data.js';

const title = '模态框';
const description = '使用 BvModal 创建可交互的对话框，支持自定义内容与页脚、尺寸、嵌套和桌面端拖动。';

useSeoMeta({
  title: `${title} - ${data.title}`,
  description
});
</script>
