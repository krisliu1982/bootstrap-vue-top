import { mergeProps, resolveDirective, unref, useSSRContext } from "vue";
import { ssrGetDirectiveProps, ssrInterpolate, ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { c as _plugin_vue_export_helper_default, u as data_default } from "../main.mjs";
import { n as _sfc_main$6, t as _sfc_main$7 } from "./DocsPager-BIdC0rtp.js";
import { useSeoMeta } from "@unhead/vue";
// src/docs/components/spinner/alignment.vue
var _sfc_main$5 = {};
function _sfc_ssrRender$4(_ctx, _push, _parent, _attrs) {
	_push(`<div${ssrRenderAttrs(mergeProps({ class: "vstack gap-4" }, _attrs))}><p class="mb-0"> 正在加载内容 <span class="spinner-border spinner-border-sm text-primary align-middle" role="status"><span class="visually-hidden">加载中</span></span></p><div class="d-flex justify-content-center border rounded p-4"><div class="spinner-border text-primary" role="status"><span class="visually-hidden">加载中</span></div></div></div>`);
}
var _sfc_setup$5 = _sfc_main$5.setup;
_sfc_main$5.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/spinner/alignment.vue");
	return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
var alignment_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$5, [["ssrRender", _sfc_ssrRender$4]]);
// src/docs/components/spinner/buttons.vue
var _sfc_main$4 = {};
function _sfc_ssrRender$3(_ctx, _push, _parent, _attrs) {
	_push(`<div${ssrRenderAttrs(mergeProps({ class: "hstack gap-3 flex-wrap" }, _attrs))}><button class="btn btn-primary" type="button" disabled><span class="spinner-border spinner-border-sm me-2" aria-hidden="true"></span> 正在保存 </button><button class="btn btn-secondary" type="button" disabled><span class="spinner-grow spinner-grow-sm me-2" aria-hidden="true"></span> 正在加载 </button></div>`);
}
var _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/spinner/buttons.vue");
	return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
var buttons_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$4, [["ssrRender", _sfc_ssrRender$3]]);
// src/docs/components/spinner/border.vue
var _sfc_main$3 = {};
function _sfc_ssrRender$2(_ctx, _push, _parent, _attrs) {
	_push(`<div${ssrRenderAttrs(mergeProps({ class: "hstack gap-3 flex-wrap" }, _attrs))}><div class="spinner-border text-primary" role="status"><span class="visually-hidden">加载中</span></div><div class="spinner-border text-secondary" role="status"><span class="visually-hidden">加载中</span></div><div class="spinner-border text-success" role="status"><span class="visually-hidden">加载中</span></div><div class="spinner-border text-danger" role="status"><span class="visually-hidden">加载中</span></div><div class="spinner-border text-warning" role="status"><span class="visually-hidden">加载中</span></div><div class="spinner-border text-info" role="status"><span class="visually-hidden">加载中</span></div><div class="bg-dark p-2 rounded"><div class="spinner-border text-light" role="status"><span class="visually-hidden">加载中</span></div></div><div class="spinner-border text-dark" role="status"><span class="visually-hidden">加载中</span></div></div>`);
}
var _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/spinner/border.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var border_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$3, [["ssrRender", _sfc_ssrRender$2]]);
// src/docs/components/spinner/grow.vue
var _sfc_main$2 = {};
function _sfc_ssrRender$1(_ctx, _push, _parent, _attrs) {
	_push(`<div${ssrRenderAttrs(mergeProps({ class: "hstack gap-3 flex-wrap" }, _attrs))}><div class="spinner-grow text-primary" role="status"><span class="visually-hidden">加载中</span></div><div class="spinner-grow text-success" role="status"><span class="visually-hidden">加载中</span></div><div class="spinner-grow text-danger" role="status"><span class="visually-hidden">加载中</span></div><div class="spinner-grow text-warning" role="status"><span class="visually-hidden">加载中</span></div></div>`);
}
var _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/spinner/grow.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var grow_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$2, [["ssrRender", _sfc_ssrRender$1]]);
// src/docs/components/spinner/size.vue
var _sfc_main$1 = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
	_push(`<div${ssrRenderAttrs(mergeProps({ class: "hstack gap-4 align-items-center" }, _attrs))}><div class="spinner-border spinner-border-sm" role="status"><span class="visually-hidden">小尺寸边框动画</span></div><div class="spinner-grow spinner-grow-sm text-primary" role="status"><span class="visually-hidden">小尺寸渐进动画</span></div><div class="spinner-border text-success" style="width:3rem;height:3rem;" role="status"><span class="visually-hidden">自定义尺寸动画</span></div></div>`);
}
var _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/spinner/size.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var size_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$1, [["ssrRender", _sfc_ssrRender]]);
// src/docs/components/spinner/alignment.vue?raw
var alignment_default = "<template>\r\n  <div class=\"vstack gap-4\">\r\n    <p class=\"mb-0\">\r\n      正在加载内容\r\n      <span class=\"spinner-border spinner-border-sm text-primary align-middle\" role=\"status\">\r\n        <span class=\"visually-hidden\">加载中</span>\r\n      </span>\r\n    </p>\r\n    <div class=\"d-flex justify-content-center border rounded p-4\">\r\n      <div class=\"spinner-border text-primary\" role=\"status\">\r\n        <span class=\"visually-hidden\">加载中</span>\r\n      </div>\r\n    </div>\r\n  </div>\r\n</template>\r\n";
// src/docs/components/spinner/buttons.vue?raw
var buttons_default = "<template>\r\n  <div class=\"hstack gap-3 flex-wrap\">\r\n    <button class=\"btn btn-primary\" type=\"button\" disabled>\r\n      <span class=\"spinner-border spinner-border-sm me-2\" aria-hidden=\"true\"></span>\r\n      正在保存\r\n    </button>\r\n    <button class=\"btn btn-secondary\" type=\"button\" disabled>\r\n      <span class=\"spinner-grow spinner-grow-sm me-2\" aria-hidden=\"true\"></span>\r\n      正在加载\r\n    </button>\r\n  </div>\r\n</template>\r\n";
// src/docs/components/spinner/border.vue?raw
var border_default = "<template>\r\n  <div class=\"hstack gap-3 flex-wrap\">\r\n    <div class=\"spinner-border text-primary\" role=\"status\">\r\n      <span class=\"visually-hidden\">加载中</span>\r\n    </div>\r\n    <div class=\"spinner-border text-secondary\" role=\"status\">\r\n      <span class=\"visually-hidden\">加载中</span>\r\n    </div>\r\n    <div class=\"spinner-border text-success\" role=\"status\">\r\n      <span class=\"visually-hidden\">加载中</span>\r\n    </div>\r\n    <div class=\"spinner-border text-danger\" role=\"status\">\r\n      <span class=\"visually-hidden\">加载中</span>\r\n    </div>\r\n    <div class=\"spinner-border text-warning\" role=\"status\">\r\n      <span class=\"visually-hidden\">加载中</span>\r\n    </div>\r\n    <div class=\"spinner-border text-info\" role=\"status\">\r\n      <span class=\"visually-hidden\">加载中</span>\r\n    </div>\r\n    <div class=\"bg-dark p-2 rounded\">\r\n      <div class=\"spinner-border text-light\" role=\"status\">\r\n        <span class=\"visually-hidden\">加载中</span>\r\n      </div>\r\n    </div>\r\n    <div class=\"spinner-border text-dark\" role=\"status\">\r\n      <span class=\"visually-hidden\">加载中</span>\r\n    </div>\r\n  </div>\r\n</template>\r\n";
// src/docs/components/spinner/grow.vue?raw
var grow_default = "<template>\r\n  <div class=\"hstack gap-3 flex-wrap\">\r\n    <div class=\"spinner-grow text-primary\" role=\"status\">\r\n      <span class=\"visually-hidden\">加载中</span>\r\n    </div>\r\n    <div class=\"spinner-grow text-success\" role=\"status\">\r\n      <span class=\"visually-hidden\">加载中</span>\r\n    </div>\r\n    <div class=\"spinner-grow text-danger\" role=\"status\">\r\n      <span class=\"visually-hidden\">加载中</span>\r\n    </div>\r\n    <div class=\"spinner-grow text-warning\" role=\"status\">\r\n      <span class=\"visually-hidden\">加载中</span>\r\n    </div>\r\n  </div>\r\n</template>\r\n";
// src/docs/components/spinner/size.vue?raw
var size_default = "<template>\r\n  <div class=\"hstack gap-4 align-items-center\">\r\n    <div class=\"spinner-border spinner-border-sm\" role=\"status\">\r\n      <span class=\"visually-hidden\">小尺寸边框动画</span>\r\n    </div>\r\n    <div class=\"spinner-grow spinner-grow-sm text-primary\" role=\"status\">\r\n      <span class=\"visually-hidden\">小尺寸渐进动画</span>\r\n    </div>\r\n    <div class=\"spinner-border text-success\" style=\"width: 3rem; height: 3rem\" role=\"status\">\r\n      <span class=\"visually-hidden\">自定义尺寸动画</span>\r\n    </div>\r\n  </div>\r\n</template>\r\n";
// src/docs/components/spinner/index.vue
var title = "加载动画";
var description = "使用 Bootstrap 5.3 Spinner 样式指示加载状态，包含边框、渐进、尺寸、对齐和按钮用法。";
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
			_push(`<!--[--><article class="docs-content"><h1>${ssrInterpolate(title)}</h1><p class="lead">${ssrInterpolate(description)}</p><div class="docs-callout docs-callout-info"> Bootstrap Spinner 使用 HTML 和 CSS 绘制加载动画，不依赖 JavaScript。为辅助技术提供 <code>role=&quot;status&quot;</code> 和隐藏的状态文本，让用户了解加载状态。 </div><h2 id="border">边框旋转动画<a class="anchor-link" href="#border" aria-label="边框旋转动画"></a></h2><p> 使用 <code>.spinner-border</code> 创建边框旋转动画。可使用 <code>.text-*</code> 工具类设置颜色；浅色动画应放在深色背景上，以保持可见性。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(border_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$6, { code: unref(border_default) }, null, _parent));
			_push(`<h2 id="grow">渐进动画<a class="anchor-link" href="#grow" aria-label="渐进动画"></a></h2><p>使用 <code>.spinner-grow</code> 显示逐渐放大的动画，也可搭配文本颜色工具类改变颜色。</p><div class="docs-example">`);
			_push(ssrRenderComponent(grow_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$6, { code: unref(grow_default) }, null, _parent));
			_push(`<h2 id="size">尺寸<a class="anchor-link" href="#size" aria-label="尺寸"></a></h2><p><code>.spinner-border-sm</code> 和 <code>.spinner-grow-sm</code> 提供小尺寸动画。需要其他尺寸时，可通过 <code>width</code> 和 <code>height</code> 设置自定义大小。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(size_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$6, { code: unref(size_default) }, null, _parent));
			_push(`<h2 id="alignment">对齐方式<a class="anchor-link" href="#alignment" aria-label="对齐方式"></a></h2><p>加载动画是行内元素，可配合 Flexbox、文本对齐和间距工具类放置在页面内容中。</p><div class="docs-example">`);
			_push(ssrRenderComponent(alignment_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$6, { code: unref(alignment_default) }, null, _parent));
			_push(`<h2 id="buttons">按钮中的加载状态<a class="anchor-link" href="#buttons" aria-label="按钮中的加载状态"></a></h2><p>可将加载动画放在按钮文字旁边。加载期间可禁用按钮，避免重复操作；动画本身不负责管理按钮状态或异步任务。</p><div class="docs-example">`);
			_push(ssrRenderComponent(buttons_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$6, { code: unref(buttons_default) }, null, _parent));
			_push(`<h2 id="accessibility">无障碍<a class="anchor-link" href="#accessibility" aria-label="无障碍"></a></h2><p> 独立的加载动画可使用 <code>role=&quot;status&quot;</code>，并在其中放置 <code>.visually-hidden</code> 文本说明状态；纯装饰性的动画可加 <code>aria-hidden=&quot;true&quot;</code>，同时确保附近有可读的加载提示。Bootstrap 的 CSS 动画支持减少动态效果偏好。 </p><p>更多变体和用法请参阅 <a href="https://bootstrap-zh.cn/docs/5.3/components/spinners/">Bootstrap 5.3 Spinners 文档</a>。</p>`);
			_push(ssrRenderComponent(_sfc_main$7, null, null, _parent));
			_push(`</article><nav${ssrRenderAttrs(mergeProps({
				class: "docs-toc",
				"aria-label": "本页目录"
			}, ssrGetDirectiveProps(_ctx, _directive_scrollspy)))}><ul><li><a href="#border">边框旋转动画</a></li><li><a href="#grow">渐进动画</a></li><li><a href="#size">尺寸</a></li><li><a href="#alignment">对齐方式</a></li><li><a href="#buttons">按钮中的加载状态</a></li><li><a href="#accessibility">无障碍</a></li></ul></nav><!--]-->`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/spinner/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export { _sfc_main as default };
