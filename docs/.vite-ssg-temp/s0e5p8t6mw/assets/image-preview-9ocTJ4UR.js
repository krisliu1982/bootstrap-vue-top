import { mergeProps, resolveDirective, unref, useSSRContext } from "vue";
import { ssrGetDirectiveProps, ssrInterpolate, ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { u as data_default } from "../main.mjs";
import { n as _sfc_main$3, t as _sfc_main$4 } from "./DocsPager-BIdC0rtp.js";
import { useSeoMeta } from "@unhead/vue";
// src/docs/components/image-preview/basic-usage.vue
var _sfc_main$2 = {
	__name: "basic-usage",
	__ssrInlineRender: true,
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<a${ssrRenderAttrs(mergeProps({ href: "#" }, _attrs))}><img src="https://picsum.photos/id/110/150/150" width="150" height="150" alt="缩略图"></a>`);
		};
	}
};
var _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/image-preview/basic-usage.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
// src/docs/components/image-preview/specify-index.vue
var _sfc_main$1 = {
	__name: "specify-index",
	__ssrInlineRender: true,
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "d-flex flex-wrap gap-4" }, _attrs))}><figure class="mb-0"><a href="#" class="d-block" aria-label="从第一张开始预览"><img src="https://picsum.photos/id/110/150/150" width="150" height="150" alt="从第一张开始预览"></a><figcaption class="small text-body-secondary mt-2">未传入索引 · 默认 0</figcaption></figure><figure class="mb-0"><a href="#" class="d-block" aria-label="从第三张开始预览"><img src="https://picsum.photos/id/112/150/150" width="150" height="150" alt="从第三张开始预览"></a><figcaption class="small text-body-secondary mt-2">指定索引 2 · 显示 3 / 5</figcaption></figure></div>`);
		};
	}
};
var _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/image-preview/specify-index.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
// src/docs/components/image-preview/basic-usage.vue?raw
var basic_usage_default = "<template>\r\n  <a href=\"#\" @click.prevent=\"handleImageManyPreview\">\r\n    <img src=\"https://picsum.photos/id/110/150/150\" width=\"150\" height=\"150\" alt=\"缩略图\" />\r\n  </a>\r\n</template>\r\n\r\n<script setup>\r\nimport { imagePreview } from 'bootstrap-vue-top';\r\n\r\nfunction handleImageManyPreview() {\r\n  const images = [\r\n    'https://picsum.photos/id/110/800/800',\r\n    'https://picsum.photos/id/111/800/800',\r\n    'https://picsum.photos/id/112/800/800',\r\n    'https://picsum.photos/id/113/800/800',\r\n    'https://picsum.photos/id/114/800/800'\r\n  ];\r\n  imagePreview(images, 0);\r\n}\r\n<\/script>\r\n";
// src/docs/components/image-preview/specify-index.vue?raw
var specify_index_default = "<template>\r\n  <div class=\"d-flex flex-wrap gap-4\">\r\n    <figure class=\"mb-0\">\r\n      <a href=\"#\" class=\"d-block\" aria-label=\"从第一张开始预览\" @click.prevent=\"showStartingFromFirst\">\r\n        <img src=\"https://picsum.photos/id/110/150/150\" width=\"150\" height=\"150\" alt=\"从第一张开始预览\" />\r\n      </a>\r\n      <figcaption class=\"small text-body-secondary mt-2\">未传入索引 · 默认 0</figcaption>\r\n    </figure>\r\n    <figure class=\"mb-0\">\r\n      <a href=\"#\" class=\"d-block\" aria-label=\"从第三张开始预览\" @click.prevent=\"showStartingFromThird\">\r\n        <img src=\"https://picsum.photos/id/112/150/150\" width=\"150\" height=\"150\" alt=\"从第三张开始预览\" />\r\n      </a>\r\n      <figcaption class=\"small text-body-secondary mt-2\">指定索引 2 · 显示 3 / 5</figcaption>\r\n    </figure>\r\n  </div>\r\n</template>\r\n\r\n<script setup>\r\nimport { imagePreview } from 'bootstrap-vue-top';\r\n\r\nconst images = [\r\n  'https://picsum.photos/id/110/800/800',\r\n  'https://picsum.photos/id/111/800/800',\r\n  'https://picsum.photos/id/112/800/800',\r\n  'https://picsum.photos/id/113/800/800',\r\n  'https://picsum.photos/id/114/800/800'\r\n];\r\n\r\nfunction showStartingFromFirst() {\r\n  imagePreview(images);\r\n}\r\n\r\nfunction showStartingFromThird() {\r\n  imagePreview(images, 2);\r\n}\r\n<\/script>\r\n";
// src/docs/components/image-preview/index.vue
var title = "图片预览";
var description = "通过函数打开图片放大预览，支持指定起始图片、缩放、拖拽与多图切换。";
var _sfc_main = {
	__name: "index",
	__ssrInlineRender: true,
	setup(__props) {
		useSeoMeta({
			title: `${title} - ${data_default.title}`,
			description
		});
		return (_ctx, _push, _parent, _attrs) => {
			const _directive_scrollspy = resolveDirective("scrollspy");
			_push(`<!--[--><article class="docs-content"><h1>${ssrInterpolate(title)}</h1><p class="lead">${ssrInterpolate(description)}</p><div class="docs-callout docs-callout-info"><code>imagePreview</code> 通过函数打开全屏图片预览，支持缩放、拖拽和多图切换。从 <code>bootstrap-vue-top</code> 导入后即可调用，无需在模板中放置预览组件。 </div><h2 id="basic-usage">基础用法<a class="anchor-link" href="#basic-usage" aria-label="基础用法"></a></h2><p> 调用 <code>imagePreview(images, initIndex)</code>。第一个参数为图片地址数组，必须至少包含一项；第二个参数为预览的起始索引，默认是 <code>0</code>。 传入多个图片地址时，界面会显示当前序号和总数，以及切换按钮。点击下方缩略图可查看五张图片的预览效果。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$2, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$3, { code: unref(basic_usage_default) }, null, _parent));
			_push(`<h2 id="specify-index">指定起始图片<a class="anchor-link" href="#specify-index" aria-label="指定起始图片"></a></h2><p><code>initIndex</code> 从 <code>0</code> 开始计数。下例指定索引 <code>2</code>，打开后即显示第三张图片，序号为 <code>3 / 5</code>。 超出范围的索引入口会自动修正：负数从第一张开始，超过最后一个有效索引时从最后一张开始。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$3, { code: unref(specify_index_default) }, null, _parent));
			_push(`<h2 id="controls">缩放与拖拽<a class="anchor-link" href="#controls" aria-label="缩放与拖拽"></a></h2><p> 预览底部工具栏中，放大和缩小按钮每次将比例调整 <code>0.2</code>，范围为 <code>0.5</code> 到 <code>2</code>；拖动已放大的图片以左键操作鼠标， 触摸设备也可按住拖动。位移会随缩放比例调整。点击底部工具栏的重置按钮，可将缩放和位移恢复为初始状态。 </p><p> 多张图片时，左右切换按钮会循环显示首尾图片，切换图片会重置缩放和位移。工具栏按钮只显示图标，未提供辅助技术可读的文字标签； 当前版本没有为方向键绑定切图快捷键。 </p><h2 id="behavior">关闭与交互说明<a class="anchor-link" href="#behavior" aria-label="关闭与交互说明"></a></h2><ul><li>点击右上角关闭按钮或按 <code>Esc</code> 关闭预览。关闭过程中有内置的淡出过渡，动画结束后才移除预览层。</li><li> 预览层使用 <code>role=&quot;dialog&quot;</code>、<code>aria-modal=&quot;true&quot;</code> 和焦点陷阱，初始焦点位于预览层，<code>Tab</code> 不会移到背景页面。关闭后不恢复之前的焦点位置。 </li><li><code>body</code> 内容高度超过视口时，打开预览会锁定背景滚动并补偿滚动条宽度，关闭后恢复。点击预览层背景本身不会关闭。</li><li>多图可循环切换；仅有一张图片时不显示切换按钮和序号，但仍可缩放、拖拽及重置。</li><li> 预览图片加载时显示加载动画。首次加载失败时显示“图片加载失败”占位图，成功加载过的图片会缓存。图片同时支持鼠标与触摸拖动，拖动事件不会冒泡到预览层背景。 </li><li>多次调用会移除前一个预览并打开新的实例。调用没有返回值，不提供结果回调；预览层在调用时立即挂载，请勿在服务端渲染阶段直接调用。</li></ul><h2 id="api">API<a class="anchor-link" href="#api" aria-label="API"></a></h2><div class="table-responsive"><table class="table"><thead><tr><th>参数</th><th>类型</th><th>默认值</th><th>说明</th></tr></thead><tbody><tr><td><code>images</code></td><td><code>string[]</code></td><td>必填</td><td>图片地址数组，至少包含一项，否则会触发 Vue 的校验警告。</td></tr><tr><td><code>initIndex</code></td><td><code>number</code></td><td><code>0</code></td><td>初始显示的图片索引，自动限制在有效范围内。</td></tr></tbody></table></div><p><code>imagePreview</code> 返回 <code>undefined</code>。示例中的图片为外部资源，加载成功后可预览；实际使用时可替换为自己的图片地址。 图片地址和起始索引在调用时传入，修改原数组不会影响已经打开的预览。 </p>`);
			_push(ssrRenderComponent(_sfc_main$4, null, null, _parent));
			_push(`</article><nav${ssrRenderAttrs(mergeProps({
				class: "docs-toc",
				"aria-label": "本页目录"
			}, ssrGetDirectiveProps(_ctx, _directive_scrollspy)))}><ul><li><a href="#basic-usage">基础用法</a></li><li><a href="#specify-index">指定起始图片</a></li><li><a href="#controls">缩放与拖拽</a></li><li><a href="#behavior">关闭与交互说明</a></li><li><a href="#api">API</a></li></ul></nav><!--]-->`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/image-preview/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export { _sfc_main as default };
