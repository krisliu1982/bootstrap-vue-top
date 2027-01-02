import { createVNode, mergeProps, resolveComponent, unref, useSSRContext, withCtx } from "vue";
import { ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { c as _plugin_vue_export_helper_default, u as data_default } from "../main.mjs";
import { n as _sfc_main$2, t as _sfc_main$3 } from "./DocsPager-BIdC0rtp.js";
import { useSeoMeta } from "@unhead/vue";
// src/docs/components/tooltip/example.vue
var _sfc_main$1 = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
	const _component_BvTooltip = resolveComponent("BvTooltip");
	_push(`<section${ssrRenderAttrs(mergeProps({ class: "mb-4" }, _attrs))}><p class="fw-bold">————— Vue 组件 —————</p>`);
	_push(ssrRenderComponent(_component_BvTooltip, {
		content: "Floating UI positions this Bootstrap-styled tooltip.",
		placement: "top"
	}, {
		default: withCtx((_, _push, _parent, _scopeId) => {
			if (_push) _push(`<span${_scopeId}>Vue Tooltip</span>`);
			else return [createVNode("span", null, "Vue Tooltip")];
		}),
		_: 1
	}, _parent));
	_push(`</section>`);
}
var _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/tooltip/example.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var example_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$1, [["ssrRender", _sfc_ssrRender]]);
// src/docs/components/tooltip/example.vue?raw
var example_default = "<template>\r\n  <section class=\"mb-4\">\r\n    <p class=\"fw-bold\">————— Vue 组件 —————</p>\r\n    <BvTooltip content=\"Floating UI positions this Bootstrap-styled tooltip.\" placement=\"top\">\r\n      <span>Vue Tooltip</span>\r\n    </BvTooltip>\r\n  </section>\r\n</template>\r\n";
// src/docs/components/tooltip/index.vue
var _sfc_main = {
	__name: "index",
	__ssrInlineRender: true,
	setup(__props) {
		useSeoMeta({
			title: `文字提示 - BootstrapVueTop v${data_default.docVersion}`,
			description: "使用基于 Bootstrap 样式、由 Floating UI 定位的 Vue 文字提示组件，或使用 Bootstrap JS 指令。"
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<article${ssrRenderAttrs(mergeProps({ class: "docs-content" }, _attrs))}><h1>文字提示</h1><p class="lead">使用基于 Bootstrap 样式、由 Floating UI 定位的 Vue 文字提示组件，不依赖 Bootstrap JavaScript。</p><p>了解更多样式选项请阅读 <a href="https://bootstrap-zh.cn/docs/5.3/components/tooltips">Bootstrap Tooltips</a>。</p><p>组件不会生成触发按钮；外层触发区域可通过键盘聚焦，默认插槽用于触发内容，<code>#content</code> 插槽可自定义提示内容。</p><div class="docs-example">`);
			_push(ssrRenderComponent(example_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$2, { code: unref(example_default) }, null, _parent));
			_push(ssrRenderComponent(_sfc_main$3, null, null, _parent));
			_push(`</article>`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/tooltip/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export { _sfc_main as default };
