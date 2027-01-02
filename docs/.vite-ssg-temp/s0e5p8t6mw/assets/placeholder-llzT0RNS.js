import { mergeProps, resolveDirective, unref, useSSRContext } from "vue";
import { ssrGetDirectiveProps, ssrInterpolate, ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { c as _plugin_vue_export_helper_default, u as data_default } from "../main.mjs";
import { n as _sfc_main$6, t as _sfc_main$7 } from "./DocsPager-BIdC0rtp.js";
import { useSeoMeta } from "@unhead/vue";
// src/docs/components/placeholder/animation.vue
var _sfc_main$5 = {};
function _sfc_ssrRender$4(_ctx, _push, _parent, _attrs) {
	_push(`<div${ssrRenderAttrs(mergeProps({
		class: "d-flex flex-column gap-3",
		"aria-hidden": "true"
	}, _attrs))}><div class="placeholder-glow"><span class="placeholder col-12"></span><span class="placeholder col-8"></span></div><div class="placeholder-wave"><span class="placeholder col-12"></span><span class="placeholder col-8"></span></div></div>`);
}
var _sfc_setup$5 = _sfc_main$5.setup;
_sfc_main$5.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/placeholder/animation.vue");
	return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
var animation_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$5, [["ssrRender", _sfc_ssrRender$4]]);
// src/docs/components/placeholder/colors.vue
var _sfc_main$4 = {};
function _sfc_ssrRender$3(_ctx, _push, _parent, _attrs) {
	_push(`<div${ssrRenderAttrs(mergeProps({
		class: "d-flex flex-column gap-2",
		"aria-hidden": "true"
	}, _attrs))}><span class="placeholder col-6 placeholder-primary"></span><span class="placeholder col-6 placeholder-secondary"></span><span class="placeholder col-6 placeholder-success"></span><span class="placeholder col-6 placeholder-danger"></span><span class="placeholder col-6 placeholder-warning"></span><span class="placeholder col-6 placeholder-info"></span><span class="placeholder col-6 placeholder-dark"></span><div class="bg-dark p-2"><span class="placeholder col-6 placeholder-light"></span></div></div>`);
}
var _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/placeholder/colors.vue");
	return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
var colors_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$4, [["ssrRender", _sfc_ssrRender$3]]);
// src/docs/components/placeholder/card.vue
var _sfc_main$3 = {};
function _sfc_ssrRender$2(_ctx, _push, _parent, _attrs) {
	_push(`<div${ssrRenderAttrs(mergeProps({ class: "d-flex justify-content-around" }, _attrs))}><div class="card" style="width:15rem;"><img src="https://picsum.photos/id/112/400/300" class="card-img-top" alt="picsum image"><div class="card-body"><h5 class="card-title">Card title</h5><p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p><a href="#" class="btn btn-primary">Go somewhere</a></div></div><div class="card" aria-hidden="true" style="width:15rem;"><img src="https://picsum.photos/id/112/400/300?grayscale" class="card-img-top" alt="占位图片"><div class="card-body"><h5 class="card-title placeholder-glow"><span class="placeholder col-6"></span></h5><p class="card-text placeholder-glow"><span class="placeholder col-7"></span><span class="placeholder col-4"></span><span class="placeholder col-4"></span><span class="placeholder col-6"></span><span class="placeholder col-8"></span></p><a class="btn btn-primary disabled placeholder col-6" aria-disabled="true"></a></div></div></div>`);
}
var _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/placeholder/card.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var card_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$3, [["ssrRender", _sfc_ssrRender$2]]);
// src/docs/components/placeholder/sizing.vue
var _sfc_main$2 = {};
function _sfc_ssrRender$1(_ctx, _push, _parent, _attrs) {
	_push(`<div${ssrRenderAttrs(mergeProps({
		class: "d-flex flex-column gap-2",
		"aria-hidden": "true"
	}, _attrs))}><span class="placeholder col-6 placeholder-lg"></span><span class="placeholder col-6"></span><span class="placeholder col-6 placeholder-sm"></span><span class="placeholder col-6 placeholder-xs"></span></div>`);
}
var _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/placeholder/sizing.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var sizing_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$2, [["ssrRender", _sfc_ssrRender$1]]);
// src/docs/components/placeholder/width.vue
var _sfc_main$1 = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
	_push(`<div${ssrRenderAttrs(mergeProps({ "aria-hidden": "true" }, _attrs))}><span class="placeholder col-6 mb-2"></span><span class="placeholder w-75 mb-2"></span><span class="placeholder w-50"></span></div>`);
}
var _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/placeholder/width.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var width_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$1, [["ssrRender", _sfc_ssrRender]]);
// src/docs/components/placeholder/animation.vue?raw
var animation_default = "<template>\r\n  <div class=\"d-flex flex-column gap-3\" aria-hidden=\"true\">\r\n    <div class=\"placeholder-glow\">\r\n      <span class=\"placeholder col-12\"></span>\r\n      <span class=\"placeholder col-8\"></span>\r\n    </div>\r\n    <div class=\"placeholder-wave\">\r\n      <span class=\"placeholder col-12\"></span>\r\n      <span class=\"placeholder col-8\"></span>\r\n    </div>\r\n  </div>\r\n</template>\r\n";
// src/docs/components/placeholder/colors.vue?raw
var colors_default = "<template>\r\n  <div class=\"d-flex flex-column gap-2\" aria-hidden=\"true\">\r\n    <span class=\"placeholder col-6 placeholder-primary\"></span>\r\n    <span class=\"placeholder col-6 placeholder-secondary\"></span>\r\n    <span class=\"placeholder col-6 placeholder-success\"></span>\r\n    <span class=\"placeholder col-6 placeholder-danger\"></span>\r\n    <span class=\"placeholder col-6 placeholder-warning\"></span>\r\n    <span class=\"placeholder col-6 placeholder-info\"></span>\r\n    <span class=\"placeholder col-6 placeholder-dark\"></span>\r\n    <div class=\"bg-dark p-2\">\r\n      <span class=\"placeholder col-6 placeholder-light\"></span>\r\n    </div>\r\n  </div>\r\n</template>\r\n";
// src/docs/components/placeholder/card.vue?raw
var card_default = "<template>\r\n    <div class=\"d-flex justify-content-around\">\r\n      <div class=\"card\" style=\"width: 15rem\">\r\n        <img src=\"https://picsum.photos/id/112/400/300\" class=\"card-img-top\" alt=\"picsum image\" />\r\n\r\n        <div class=\"card-body\">\r\n          <h5 class=\"card-title\">Card title</h5>\r\n          <p class=\"card-text\">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>\r\n          <a href=\"#\" class=\"btn btn-primary\">Go somewhere</a>\r\n        </div>\r\n      </div>\r\n\r\n      <div class=\"card\" aria-hidden=\"true\" style=\"width: 15rem\">\r\n        <img src=\"https://picsum.photos/id/112/400/300?grayscale\" class=\"card-img-top\" alt=\"占位图片\" />\r\n        <div class=\"card-body\">\r\n          <h5 class=\"card-title placeholder-glow\">\r\n            <span class=\"placeholder col-6\"></span>\r\n          </h5>\r\n          <p class=\"card-text placeholder-glow\">\r\n            <span class=\"placeholder col-7\"></span>\r\n            <span class=\"placeholder col-4\"></span>\r\n            <span class=\"placeholder col-4\"></span>\r\n            <span class=\"placeholder col-6\"></span>\r\n            <span class=\"placeholder col-8\"></span>\r\n          </p>\r\n          <a class=\"btn btn-primary disabled placeholder col-6\" aria-disabled=\"true\"></a>\r\n        </div>\r\n      </div>\r\n    </div>\r\n</template>\r\n";
// src/docs/components/placeholder/sizing.vue?raw
var sizing_default = "<template>\r\n  <div class=\"d-flex flex-column gap-2\" aria-hidden=\"true\">\r\n    <span class=\"placeholder col-6 placeholder-lg\"></span>\r\n    <span class=\"placeholder col-6\"></span>\r\n    <span class=\"placeholder col-6 placeholder-sm\"></span>\r\n    <span class=\"placeholder col-6 placeholder-xs\"></span>\r\n  </div>\r\n</template>\r\n";
// src/docs/components/placeholder/width.vue?raw
var width_default = "<template>\r\n  <div aria-hidden=\"true\">\r\n    <span class=\"placeholder col-6 mb-2\"></span>\r\n    <span class=\"placeholder w-75 mb-2\"></span>\r\n    <span class=\"placeholder w-50\"></span>\r\n  </div>\r\n</template>\r\n";
// src/docs/components/placeholder/index.vue
var title = "占位符";
var description = "使用 Bootstrap 5.3 Placeholder 样式创建加载骨架，并自定义其宽度、颜色、尺寸和动画。";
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
			_push(`<!--[--><article class="docs-content"><h1>${ssrInterpolate(title)}</h1><p class="lead">${ssrInterpolate(description)}</p><div class="docs-callout docs-callout-info"> Placeholder 是 Bootstrap 5.3 提供的 CSS 样式，不是 Vue 组件，也不负责加载数据。加载逻辑需由应用实现；占位元素用于在内容加载完成前预留空间并提示加载状态。 </div><h2 id="card">卡片骨架<a class="anchor-link" href="#card" aria-label="卡片骨架"></a></h2><p> 将 <code>.placeholder</code> 与列宽工具类组合，替代尚未加载的标题、正文和按钮。可在骨架容器上添加 <code>aria-hidden=&quot;true&quot;</code>，避免屏幕阅读器逐个朗读装饰性占位块。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(card_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$6, { code: unref(card_default) }, null, _parent));
			_push(`<h2 id="width">宽度<a class="anchor-link" href="#width" aria-label="宽度"></a></h2><p> 使用 <code>.col-*</code> 网格列类或 <code>.w-*</code> 宽度工具类设置占位块长度。列类适合网格布局，宽度工具类可直接控制单条占位内容的宽度； 这些类只控制占位块尺寸，不会改变加载内容的逻辑。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(width_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$6, { code: unref(width_default) }, null, _parent));
			_push(`<h2 id="colors">颜色<a class="anchor-link" href="#colors" aria-label="颜色"></a></h2><p> 使用 <code>.placeholder-{context}</code> 上下文类设置占位块颜色，支持主题色、状态色和灰阶颜色。浅色占位块放在深色背景上时，注意保持足够的对比度。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(colors_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$6, { code: unref(colors_default) }, null, _parent));
			_push(`<h2 id="sizing">尺寸<a class="anchor-link" href="#sizing" aria-label="尺寸"></a></h2><p>使用 <code>.placeholder-lg</code>、<code>.placeholder-sm</code> 或 <code>.placeholder-xs</code> 改变占位块高度，默认尺寸与普通文本行高相近。</p><div class="docs-example">`);
			_push(ssrRenderComponent(sizing_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$6, { code: unref(sizing_default) }, null, _parent));
			_push(`<h2 id="animation">动画<a class="anchor-link" href="#animation" aria-label="动画"></a></h2><p> 在骨架内容的父级添加 <code>.placeholder-glow</code> 可显示柔和的闪烁效果；添加 <code>.placeholder-wave</code> 可显示扫过效果。 动画类应放在包裹占位元素的容器上，而不是单个 <code>.placeholder</code> 上。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(animation_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$6, { code: unref(animation_default) }, null, _parent));
			_push(`<p> 更多样式和用法请参阅 <a href="https://bootstrap-zh.cn/docs/5.3/components/placeholders/">Bootstrap 5.3 Placeholder 文档</a>。 </p>`);
			_push(ssrRenderComponent(_sfc_main$7, null, null, _parent));
			_push(`</article><nav${ssrRenderAttrs(mergeProps({
				class: "docs-toc",
				"aria-label": "本页目录"
			}, ssrGetDirectiveProps(_ctx, _directive_scrollspy)))}><ul><li><a href="#card">卡片骨架</a></li><li><a href="#width">宽度</a></li><li><a href="#colors">颜色</a></li><li><a href="#sizing">尺寸</a></li><li><a href="#animation">动画</a></li></ul></nav><!--]-->`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/placeholder/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export { _sfc_main as default };
