import { createTextVNode, createVNode, mergeProps, resolveComponent, toDisplayString, unref, useSSRContext, withCtx } from "vue";
import { ssrInterpolate, ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { u as data_default } from "../main.mjs";
// src/home.vue
var _sfc_main = {
	__name: "home",
	__ssrInlineRender: true,
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			const _component_RouterLink = resolveComponent("RouterLink");
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "container-xxl" }, _attrs))}><header class="mt-5 mb-5"><h1 class="text-body-emphasis">稳健底座，无障碍默认，让 Vue UI 工程快而稳</h1><p class="fs-3 fw-light mb-4"> BootstrapVueTop 将 Bootstrap 的成熟设计体系与 Vue 的组件化能力结合，提供稳健、无障碍化、高效、灵活的 UI 解决方案——长期可维护。 </p><p>`);
			_push(ssrRenderComponent(_component_RouterLink, {
				to: "/docs",
				class: "btn btn-primary btn-lg"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`阅读文档<span class="badge text-bg-secondary ms-2"${_scopeId}>v${ssrInterpolate(unref(data_default).version)}</span>`);
					else return [createTextVNode("阅读文档"), createVNode("span", { class: "badge text-bg-secondary ms-2" }, "v" + toDisplayString(unref(data_default).version), 1)];
				}),
				_: 1
			}, _parent));
			_push(`</p></header><nav aria-label="Bootstrap 文档链接"><h2 class="h5">以下是 Bootstrap 文档</h2><ul class="ps-3"><li><a href="https://bootstrap-zh.cn/" class="d-inline-block py-1" target="_blank" rel="noopener noreferrer">Bootstrap v6.0 中文文档</a></li><li><a href="https://bootstrap-zh.cn/docs/5.3/" class="d-inline-block py-1" target="_blank" rel="noopener noreferrer">Bootstrap v5.3 中文文档</a></li></ul></nav></div>`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/home.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export { _sfc_main as default };
