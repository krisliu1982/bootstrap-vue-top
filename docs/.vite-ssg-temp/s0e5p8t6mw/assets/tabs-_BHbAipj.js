import { createTextVNode, createVNode, mergeProps, resolveComponent, resolveDirective, unref, useSSRContext, withCtx } from "vue";
import { ssrGetDirectiveProps, ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { c as _plugin_vue_export_helper_default, u as data_default } from "../main.mjs";
import { n as _sfc_main$10, t as _sfc_main$11 } from "./DocsPager-BIdC0rtp.js";
import { useSeoMeta } from "@unhead/vue";
// src/docs/components/tabs/basic-usage.vue
var _sfc_main$9 = {};
function _sfc_ssrRender$8(_ctx, _push, _parent, _attrs) {
	const _component_bv_tabs = resolveComponent("bv-tabs");
	const _component_bv_tab_pane = resolveComponent("bv-tab-pane");
	_push(ssrRenderComponent(_component_bv_tabs, mergeProps({ "default-active-index": 0 }, _attrs), {
		default: withCtx((_, _push, _parent, _scopeId) => {
			if (_push) {
				_push(ssrRenderComponent(_component_bv_tab_pane, { label: "Home" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<div class="display-1 py-3"${_scopeId}>Home Tab</div>`);
						else return [createVNode("div", { class: "display-1 py-3" }, "Home Tab")];
					}),
					_: 1
				}, _parent, _scopeId));
				_push(ssrRenderComponent(_component_bv_tab_pane, { label: "Profile" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<div class="display-1 py-3"${_scopeId}>Profile Tab</div>`);
						else return [createVNode("div", { class: "display-1 py-3" }, "Profile Tab")];
					}),
					_: 1
				}, _parent, _scopeId));
				_push(ssrRenderComponent(_component_bv_tab_pane, { label: "Contact" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<div class="display-1 py-3"${_scopeId}>Contact Tab</div>`);
						else return [createVNode("div", { class: "display-1 py-3" }, "Contact Tab")];
					}),
					_: 1
				}, _parent, _scopeId));
				_push(ssrRenderComponent(_component_bv_tab_pane, {
					label: "Disabled",
					disabled: ""
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(` disabled `);
						else return [createTextVNode(" disabled ")];
					}),
					_: 1
				}, _parent, _scopeId));
			} else return [
				createVNode(_component_bv_tab_pane, { label: "Home" }, {
					default: withCtx(() => [createVNode("div", { class: "display-1 py-3" }, "Home Tab")]),
					_: 1
				}),
				createVNode(_component_bv_tab_pane, { label: "Profile" }, {
					default: withCtx(() => [createVNode("div", { class: "display-1 py-3" }, "Profile Tab")]),
					_: 1
				}),
				createVNode(_component_bv_tab_pane, { label: "Contact" }, {
					default: withCtx(() => [createVNode("div", { class: "display-1 py-3" }, "Contact Tab")]),
					_: 1
				}),
				createVNode(_component_bv_tab_pane, {
					label: "Disabled",
					disabled: ""
				}, {
					default: withCtx(() => [createTextVNode(" disabled ")]),
					_: 1
				})
			];
		}),
		_: 1
	}, _parent));
}
var _sfc_setup$9 = _sfc_main$9.setup;
_sfc_main$9.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/tabs/basic-usage.vue");
	return _sfc_setup$9 ? _sfc_setup$9(props, ctx) : void 0;
};
var basic_usage_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$9, [["ssrRender", _sfc_ssrRender$8]]);
// src/docs/components/tabs/tab-style.vue
var _sfc_main$8 = {};
function _sfc_ssrRender$7(_ctx, _push, _parent, _attrs) {
	const _component_bv_tabs = resolveComponent("bv-tabs");
	const _component_bv_tab_pane = resolveComponent("bv-tab-pane");
	_push(ssrRenderComponent(_component_bv_tabs, mergeProps({ "tabs-class": "nav-tabs" }, _attrs), {
		default: withCtx((_, _push, _parent, _scopeId) => {
			if (_push) {
				_push(ssrRenderComponent(_component_bv_tab_pane, { label: "Home" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<div class="display-1 py-3"${_scopeId}>Home Tab</div>`);
						else return [createVNode("div", { class: "display-1 py-3" }, "Home Tab")];
					}),
					_: 1
				}, _parent, _scopeId));
				_push(ssrRenderComponent(_component_bv_tab_pane, { label: "Profile" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<div class="display-1 py-3"${_scopeId}>Profile Tab</div>`);
						else return [createVNode("div", { class: "display-1 py-3" }, "Profile Tab")];
					}),
					_: 1
				}, _parent, _scopeId));
				_push(ssrRenderComponent(_component_bv_tab_pane, { label: "Contact" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<div class="display-1 py-3"${_scopeId}>Contact Tab</div>`);
						else return [createVNode("div", { class: "display-1 py-3" }, "Contact Tab")];
					}),
					_: 1
				}, _parent, _scopeId));
				_push(ssrRenderComponent(_component_bv_tab_pane, {
					label: "Disabled",
					disabled: ""
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(` disabled `);
						else return [createTextVNode(" disabled ")];
					}),
					_: 1
				}, _parent, _scopeId));
			} else return [
				createVNode(_component_bv_tab_pane, { label: "Home" }, {
					default: withCtx(() => [createVNode("div", { class: "display-1 py-3" }, "Home Tab")]),
					_: 1
				}),
				createVNode(_component_bv_tab_pane, { label: "Profile" }, {
					default: withCtx(() => [createVNode("div", { class: "display-1 py-3" }, "Profile Tab")]),
					_: 1
				}),
				createVNode(_component_bv_tab_pane, { label: "Contact" }, {
					default: withCtx(() => [createVNode("div", { class: "display-1 py-3" }, "Contact Tab")]),
					_: 1
				}),
				createVNode(_component_bv_tab_pane, {
					label: "Disabled",
					disabled: ""
				}, {
					default: withCtx(() => [createTextVNode(" disabled ")]),
					_: 1
				})
			];
		}),
		_: 1
	}, _parent));
}
var _sfc_setup$8 = _sfc_main$8.setup;
_sfc_main$8.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/tabs/tab-style.vue");
	return _sfc_setup$8 ? _sfc_setup$8(props, ctx) : void 0;
};
var tab_style_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$8, [["ssrRender", _sfc_ssrRender$7]]);
// src/docs/components/tabs/horizontal.vue
var _sfc_main$7 = {};
function _sfc_ssrRender$6(_ctx, _push, _parent, _attrs) {
	const _component_bv_tabs = resolveComponent("bv-tabs");
	const _component_bv_tab_pane = resolveComponent("bv-tab-pane");
	_push(`<!--[-->`);
	_push(ssrRenderComponent(_component_bv_tabs, { "tabs-class": "justify-content-center" }, {
		default: withCtx((_, _push, _parent, _scopeId) => {
			if (_push) {
				_push(ssrRenderComponent(_component_bv_tab_pane, { label: "Home" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<div class="display-1 py-3"${_scopeId}>Home Tab</div>`);
						else return [createVNode("div", { class: "display-1 py-3" }, "Home Tab")];
					}),
					_: 1
				}, _parent, _scopeId));
				_push(ssrRenderComponent(_component_bv_tab_pane, { label: "Profile" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<div class="display-1 py-3"${_scopeId}>Profile Tab</div>`);
						else return [createVNode("div", { class: "display-1 py-3" }, "Profile Tab")];
					}),
					_: 1
				}, _parent, _scopeId));
				_push(ssrRenderComponent(_component_bv_tab_pane, { label: "Contact" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<div class="display-1 py-3"${_scopeId}>Contact Tab</div>`);
						else return [createVNode("div", { class: "display-1 py-3" }, "Contact Tab")];
					}),
					_: 1
				}, _parent, _scopeId));
				_push(ssrRenderComponent(_component_bv_tab_pane, {
					label: "Disabled",
					disabled: ""
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(` disabled `);
						else return [createTextVNode(" disabled ")];
					}),
					_: 1
				}, _parent, _scopeId));
			} else return [
				createVNode(_component_bv_tab_pane, { label: "Home" }, {
					default: withCtx(() => [createVNode("div", { class: "display-1 py-3" }, "Home Tab")]),
					_: 1
				}),
				createVNode(_component_bv_tab_pane, { label: "Profile" }, {
					default: withCtx(() => [createVNode("div", { class: "display-1 py-3" }, "Profile Tab")]),
					_: 1
				}),
				createVNode(_component_bv_tab_pane, { label: "Contact" }, {
					default: withCtx(() => [createVNode("div", { class: "display-1 py-3" }, "Contact Tab")]),
					_: 1
				}),
				createVNode(_component_bv_tab_pane, {
					label: "Disabled",
					disabled: ""
				}, {
					default: withCtx(() => [createTextVNode(" disabled ")]),
					_: 1
				})
			];
		}),
		_: 1
	}, _parent));
	_push(`<hr>`);
	_push(ssrRenderComponent(_component_bv_tabs, { "tabs-class": "justify-content-end" }, {
		default: withCtx((_, _push, _parent, _scopeId) => {
			if (_push) {
				_push(ssrRenderComponent(_component_bv_tab_pane, { label: "Home" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<div class="display-1 py-3"${_scopeId}>Home Tab</div>`);
						else return [createVNode("div", { class: "display-1 py-3" }, "Home Tab")];
					}),
					_: 1
				}, _parent, _scopeId));
				_push(ssrRenderComponent(_component_bv_tab_pane, { label: "Profile" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<div class="display-1 py-3"${_scopeId}>Profile Tab</div>`);
						else return [createVNode("div", { class: "display-1 py-3" }, "Profile Tab")];
					}),
					_: 1
				}, _parent, _scopeId));
				_push(ssrRenderComponent(_component_bv_tab_pane, { label: "Contact" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<div class="display-1 py-3"${_scopeId}>Contact Tab</div>`);
						else return [createVNode("div", { class: "display-1 py-3" }, "Contact Tab")];
					}),
					_: 1
				}, _parent, _scopeId));
				_push(ssrRenderComponent(_component_bv_tab_pane, {
					label: "Disabled",
					disabled: ""
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(` disabled `);
						else return [createTextVNode(" disabled ")];
					}),
					_: 1
				}, _parent, _scopeId));
			} else return [
				createVNode(_component_bv_tab_pane, { label: "Home" }, {
					default: withCtx(() => [createVNode("div", { class: "display-1 py-3" }, "Home Tab")]),
					_: 1
				}),
				createVNode(_component_bv_tab_pane, { label: "Profile" }, {
					default: withCtx(() => [createVNode("div", { class: "display-1 py-3" }, "Profile Tab")]),
					_: 1
				}),
				createVNode(_component_bv_tab_pane, { label: "Contact" }, {
					default: withCtx(() => [createVNode("div", { class: "display-1 py-3" }, "Contact Tab")]),
					_: 1
				}),
				createVNode(_component_bv_tab_pane, {
					label: "Disabled",
					disabled: ""
				}, {
					default: withCtx(() => [createTextVNode(" disabled ")]),
					_: 1
				})
			];
		}),
		_: 1
	}, _parent));
	_push(`<!--]-->`);
}
var _sfc_setup$7 = _sfc_main$7.setup;
_sfc_main$7.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/tabs/horizontal.vue");
	return _sfc_setup$7 ? _sfc_setup$7(props, ctx) : void 0;
};
var horizontal_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$7, [["ssrRender", _sfc_ssrRender$6]]);
// src/docs/components/tabs/pill-style.vue
var _sfc_main$6 = {};
function _sfc_ssrRender$5(_ctx, _push, _parent, _attrs) {
	const _component_bv_tabs = resolveComponent("bv-tabs");
	const _component_bv_tab_pane = resolveComponent("bv-tab-pane");
	_push(ssrRenderComponent(_component_bv_tabs, mergeProps({ "tabs-class": "nav-pills" }, _attrs), {
		default: withCtx((_, _push, _parent, _scopeId) => {
			if (_push) {
				_push(ssrRenderComponent(_component_bv_tab_pane, { label: "Home" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<div class="display-1 py-3"${_scopeId}>Home Tab</div>`);
						else return [createVNode("div", { class: "display-1 py-3" }, "Home Tab")];
					}),
					_: 1
				}, _parent, _scopeId));
				_push(ssrRenderComponent(_component_bv_tab_pane, { label: "Profile" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<div class="display-1 py-3"${_scopeId}>Profile Tab</div>`);
						else return [createVNode("div", { class: "display-1 py-3" }, "Profile Tab")];
					}),
					_: 1
				}, _parent, _scopeId));
				_push(ssrRenderComponent(_component_bv_tab_pane, { label: "Contact" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<div class="display-1 py-3"${_scopeId}>Contact Tab</div>`);
						else return [createVNode("div", { class: "display-1 py-3" }, "Contact Tab")];
					}),
					_: 1
				}, _parent, _scopeId));
				_push(ssrRenderComponent(_component_bv_tab_pane, {
					label: "Disabled",
					disabled: ""
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(` disabled `);
						else return [createTextVNode(" disabled ")];
					}),
					_: 1
				}, _parent, _scopeId));
			} else return [
				createVNode(_component_bv_tab_pane, { label: "Home" }, {
					default: withCtx(() => [createVNode("div", { class: "display-1 py-3" }, "Home Tab")]),
					_: 1
				}),
				createVNode(_component_bv_tab_pane, { label: "Profile" }, {
					default: withCtx(() => [createVNode("div", { class: "display-1 py-3" }, "Profile Tab")]),
					_: 1
				}),
				createVNode(_component_bv_tab_pane, { label: "Contact" }, {
					default: withCtx(() => [createVNode("div", { class: "display-1 py-3" }, "Contact Tab")]),
					_: 1
				}),
				createVNode(_component_bv_tab_pane, {
					label: "Disabled",
					disabled: ""
				}, {
					default: withCtx(() => [createTextVNode(" disabled ")]),
					_: 1
				})
			];
		}),
		_: 1
	}, _parent));
}
var _sfc_setup$6 = _sfc_main$6.setup;
_sfc_main$6.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/tabs/pill-style.vue");
	return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
var pill_style_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$6, [["ssrRender", _sfc_ssrRender$5]]);
// src/docs/components/tabs/underline-style.vue
var _sfc_main$5 = {};
function _sfc_ssrRender$4(_ctx, _push, _parent, _attrs) {
	const _component_bv_tabs = resolveComponent("bv-tabs");
	const _component_bv_tab_pane = resolveComponent("bv-tab-pane");
	_push(ssrRenderComponent(_component_bv_tabs, mergeProps({
		"tabs-class": "nav-underline",
		"tabs-style": "--bs-nav-underline-gap: 1.5rem;"
	}, _attrs), {
		default: withCtx((_, _push, _parent, _scopeId) => {
			if (_push) {
				_push(ssrRenderComponent(_component_bv_tab_pane, { label: "Home" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<div class="display-1 py-3"${_scopeId}>Home Tab</div>`);
						else return [createVNode("div", { class: "display-1 py-3" }, "Home Tab")];
					}),
					_: 1
				}, _parent, _scopeId));
				_push(ssrRenderComponent(_component_bv_tab_pane, { label: "Profile" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<div class="display-1 py-3"${_scopeId}>Profile Tab</div>`);
						else return [createVNode("div", { class: "display-1 py-3" }, "Profile Tab")];
					}),
					_: 1
				}, _parent, _scopeId));
				_push(ssrRenderComponent(_component_bv_tab_pane, { label: "Contact" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<div class="display-1 py-3"${_scopeId}>Contact Tab</div>`);
						else return [createVNode("div", { class: "display-1 py-3" }, "Contact Tab")];
					}),
					_: 1
				}, _parent, _scopeId));
				_push(ssrRenderComponent(_component_bv_tab_pane, {
					label: "Disabled",
					disabled: ""
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(` disabled `);
						else return [createTextVNode(" disabled ")];
					}),
					_: 1
				}, _parent, _scopeId));
			} else return [
				createVNode(_component_bv_tab_pane, { label: "Home" }, {
					default: withCtx(() => [createVNode("div", { class: "display-1 py-3" }, "Home Tab")]),
					_: 1
				}),
				createVNode(_component_bv_tab_pane, { label: "Profile" }, {
					default: withCtx(() => [createVNode("div", { class: "display-1 py-3" }, "Profile Tab")]),
					_: 1
				}),
				createVNode(_component_bv_tab_pane, { label: "Contact" }, {
					default: withCtx(() => [createVNode("div", { class: "display-1 py-3" }, "Contact Tab")]),
					_: 1
				}),
				createVNode(_component_bv_tab_pane, {
					label: "Disabled",
					disabled: ""
				}, {
					default: withCtx(() => [createTextVNode(" disabled ")]),
					_: 1
				})
			];
		}),
		_: 1
	}, _parent));
}
var _sfc_setup$5 = _sfc_main$5.setup;
_sfc_main$5.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/tabs/underline-style.vue");
	return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
var underline_style_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$5, [["ssrRender", _sfc_ssrRender$4]]);
// src/docs/components/tabs/fill-style.vue
var _sfc_main$4 = {};
function _sfc_ssrRender$3(_ctx, _push, _parent, _attrs) {
	const _component_bv_tabs = resolveComponent("bv-tabs");
	const _component_bv_tab_pane = resolveComponent("bv-tab-pane");
	_push(ssrRenderComponent(_component_bv_tabs, mergeProps({ "tabs-class": "nav-pills nav-fill" }, _attrs), {
		default: withCtx((_, _push, _parent, _scopeId) => {
			if (_push) {
				_push(ssrRenderComponent(_component_bv_tab_pane, { label: "Home" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<div class="display-1 py-3"${_scopeId}>Home Tab</div>`);
						else return [createVNode("div", { class: "display-1 py-3" }, "Home Tab")];
					}),
					_: 1
				}, _parent, _scopeId));
				_push(ssrRenderComponent(_component_bv_tab_pane, { label: "Profile Long" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<div class="display-1 py-3"${_scopeId}>Profile Long Tab</div>`);
						else return [createVNode("div", { class: "display-1 py-3" }, "Profile Long Tab")];
					}),
					_: 1
				}, _parent, _scopeId));
				_push(ssrRenderComponent(_component_bv_tab_pane, { label: "Contact" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<div class="display-1 py-3"${_scopeId}>Contact Tab</div>`);
						else return [createVNode("div", { class: "display-1 py-3" }, "Contact Tab")];
					}),
					_: 1
				}, _parent, _scopeId));
				_push(ssrRenderComponent(_component_bv_tab_pane, {
					label: "Disabled",
					disabled: ""
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(` disabled `);
						else return [createTextVNode(" disabled ")];
					}),
					_: 1
				}, _parent, _scopeId));
			} else return [
				createVNode(_component_bv_tab_pane, { label: "Home" }, {
					default: withCtx(() => [createVNode("div", { class: "display-1 py-3" }, "Home Tab")]),
					_: 1
				}),
				createVNode(_component_bv_tab_pane, { label: "Profile Long" }, {
					default: withCtx(() => [createVNode("div", { class: "display-1 py-3" }, "Profile Long Tab")]),
					_: 1
				}),
				createVNode(_component_bv_tab_pane, { label: "Contact" }, {
					default: withCtx(() => [createVNode("div", { class: "display-1 py-3" }, "Contact Tab")]),
					_: 1
				}),
				createVNode(_component_bv_tab_pane, {
					label: "Disabled",
					disabled: ""
				}, {
					default: withCtx(() => [createTextVNode(" disabled ")]),
					_: 1
				})
			];
		}),
		_: 1
	}, _parent));
}
var _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/tabs/fill-style.vue");
	return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
var fill_style_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$4, [["ssrRender", _sfc_ssrRender$3]]);
// src/docs/components/tabs/justified-style.vue
var _sfc_main$3 = {};
function _sfc_ssrRender$2(_ctx, _push, _parent, _attrs) {
	const _component_bv_tabs = resolveComponent("bv-tabs");
	const _component_bv_tab_pane = resolveComponent("bv-tab-pane");
	_push(ssrRenderComponent(_component_bv_tabs, mergeProps({ "tabs-class": "nav-pills nav-justified" }, _attrs), {
		default: withCtx((_, _push, _parent, _scopeId) => {
			if (_push) {
				_push(ssrRenderComponent(_component_bv_tab_pane, { label: "Home" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<div class="display-1 py-3"${_scopeId}>Home Tab</div>`);
						else return [createVNode("div", { class: "display-1 py-3" }, "Home Tab")];
					}),
					_: 1
				}, _parent, _scopeId));
				_push(ssrRenderComponent(_component_bv_tab_pane, { label: "Profile Long" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<div class="display-1 py-3"${_scopeId}>Profile Long Tab</div>`);
						else return [createVNode("div", { class: "display-1 py-3" }, "Profile Long Tab")];
					}),
					_: 1
				}, _parent, _scopeId));
				_push(ssrRenderComponent(_component_bv_tab_pane, { label: "Contact" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<div class="display-1 py-3"${_scopeId}>Contact Tab</div>`);
						else return [createVNode("div", { class: "display-1 py-3" }, "Contact Tab")];
					}),
					_: 1
				}, _parent, _scopeId));
				_push(ssrRenderComponent(_component_bv_tab_pane, {
					label: "Disabled",
					disabled: ""
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(` disabled `);
						else return [createTextVNode(" disabled ")];
					}),
					_: 1
				}, _parent, _scopeId));
			} else return [
				createVNode(_component_bv_tab_pane, { label: "Home" }, {
					default: withCtx(() => [createVNode("div", { class: "display-1 py-3" }, "Home Tab")]),
					_: 1
				}),
				createVNode(_component_bv_tab_pane, { label: "Profile Long" }, {
					default: withCtx(() => [createVNode("div", { class: "display-1 py-3" }, "Profile Long Tab")]),
					_: 1
				}),
				createVNode(_component_bv_tab_pane, { label: "Contact" }, {
					default: withCtx(() => [createVNode("div", { class: "display-1 py-3" }, "Contact Tab")]),
					_: 1
				}),
				createVNode(_component_bv_tab_pane, {
					label: "Disabled",
					disabled: ""
				}, {
					default: withCtx(() => [createTextVNode(" disabled ")]),
					_: 1
				})
			];
		}),
		_: 1
	}, _parent));
}
var _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/tabs/justified-style.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var justified_style_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$3, [["ssrRender", _sfc_ssrRender$2]]);
// src/docs/components/tabs/position-change.vue
var _sfc_main$2 = {};
function _sfc_ssrRender$1(_ctx, _push, _parent, _attrs) {
	const _component_bv_tabs = resolveComponent("bv-tabs");
	const _component_bv_tab_pane = resolveComponent("bv-tab-pane");
	_push(`<!--[-->`);
	_push(ssrRenderComponent(_component_bv_tabs, {
		"tabs-class": "nav-pills",
		position: "bottom"
	}, {
		default: withCtx((_, _push, _parent, _scopeId) => {
			if (_push) {
				_push(ssrRenderComponent(_component_bv_tab_pane, { label: "Home" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<div class="display-1 py-3"${_scopeId}>Home Tab</div>`);
						else return [createVNode("div", { class: "display-1 py-3" }, "Home Tab")];
					}),
					_: 1
				}, _parent, _scopeId));
				_push(ssrRenderComponent(_component_bv_tab_pane, { label: "Profile" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<div class="display-1 py-3"${_scopeId}>Profile Tab</div>`);
						else return [createVNode("div", { class: "display-1 py-3" }, "Profile Tab")];
					}),
					_: 1
				}, _parent, _scopeId));
				_push(ssrRenderComponent(_component_bv_tab_pane, { label: "Contact" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<div class="display-1 py-3"${_scopeId}>Contact Tab</div>`);
						else return [createVNode("div", { class: "display-1 py-3" }, "Contact Tab")];
					}),
					_: 1
				}, _parent, _scopeId));
				_push(ssrRenderComponent(_component_bv_tab_pane, {
					label: "Disabled",
					disabled: ""
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(` disabled `);
						else return [createTextVNode(" disabled ")];
					}),
					_: 1
				}, _parent, _scopeId));
			} else return [
				createVNode(_component_bv_tab_pane, { label: "Home" }, {
					default: withCtx(() => [createVNode("div", { class: "display-1 py-3" }, "Home Tab")]),
					_: 1
				}),
				createVNode(_component_bv_tab_pane, { label: "Profile" }, {
					default: withCtx(() => [createVNode("div", { class: "display-1 py-3" }, "Profile Tab")]),
					_: 1
				}),
				createVNode(_component_bv_tab_pane, { label: "Contact" }, {
					default: withCtx(() => [createVNode("div", { class: "display-1 py-3" }, "Contact Tab")]),
					_: 1
				}),
				createVNode(_component_bv_tab_pane, {
					label: "Disabled",
					disabled: ""
				}, {
					default: withCtx(() => [createTextVNode(" disabled ")]),
					_: 1
				})
			];
		}),
		_: 1
	}, _parent));
	_push(`<hr>`);
	_push(ssrRenderComponent(_component_bv_tabs, {
		"tabs-class": "nav-pills",
		position: "start"
	}, {
		default: withCtx((_, _push, _parent, _scopeId) => {
			if (_push) {
				_push(ssrRenderComponent(_component_bv_tab_pane, { label: "Home" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<div class="display-1 px-3"${_scopeId}>Home Tab</div>`);
						else return [createVNode("div", { class: "display-1 px-3" }, "Home Tab")];
					}),
					_: 1
				}, _parent, _scopeId));
				_push(ssrRenderComponent(_component_bv_tab_pane, { label: "Profile" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<div class="display-1 px-3"${_scopeId}>Profile Tab</div>`);
						else return [createVNode("div", { class: "display-1 px-3" }, "Profile Tab")];
					}),
					_: 1
				}, _parent, _scopeId));
				_push(ssrRenderComponent(_component_bv_tab_pane, { label: "Contact" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<div class="display-1 px-3"${_scopeId}>Contact Tab</div>`);
						else return [createVNode("div", { class: "display-1 px-3" }, "Contact Tab")];
					}),
					_: 1
				}, _parent, _scopeId));
				_push(ssrRenderComponent(_component_bv_tab_pane, {
					label: "Disabled",
					disabled: ""
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(` disabled `);
						else return [createTextVNode(" disabled ")];
					}),
					_: 1
				}, _parent, _scopeId));
			} else return [
				createVNode(_component_bv_tab_pane, { label: "Home" }, {
					default: withCtx(() => [createVNode("div", { class: "display-1 px-3" }, "Home Tab")]),
					_: 1
				}),
				createVNode(_component_bv_tab_pane, { label: "Profile" }, {
					default: withCtx(() => [createVNode("div", { class: "display-1 px-3" }, "Profile Tab")]),
					_: 1
				}),
				createVNode(_component_bv_tab_pane, { label: "Contact" }, {
					default: withCtx(() => [createVNode("div", { class: "display-1 px-3" }, "Contact Tab")]),
					_: 1
				}),
				createVNode(_component_bv_tab_pane, {
					label: "Disabled",
					disabled: ""
				}, {
					default: withCtx(() => [createTextVNode(" disabled ")]),
					_: 1
				})
			];
		}),
		_: 1
	}, _parent));
	_push(`<hr>`);
	_push(ssrRenderComponent(_component_bv_tabs, {
		"tabs-class": "nav-pills",
		position: "end"
	}, {
		default: withCtx((_, _push, _parent, _scopeId) => {
			if (_push) {
				_push(ssrRenderComponent(_component_bv_tab_pane, { label: "Home" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<div class="display-1 px-3"${_scopeId}>Home Tab</div>`);
						else return [createVNode("div", { class: "display-1 px-3" }, "Home Tab")];
					}),
					_: 1
				}, _parent, _scopeId));
				_push(ssrRenderComponent(_component_bv_tab_pane, { label: "Profile" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<div class="display-1 px-3"${_scopeId}>Profile Tab</div>`);
						else return [createVNode("div", { class: "display-1 px-3" }, "Profile Tab")];
					}),
					_: 1
				}, _parent, _scopeId));
				_push(ssrRenderComponent(_component_bv_tab_pane, { label: "Contact" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<div class="display-1 px-3"${_scopeId}>Contact Tab</div>`);
						else return [createVNode("div", { class: "display-1 px-3" }, "Contact Tab")];
					}),
					_: 1
				}, _parent, _scopeId));
				_push(ssrRenderComponent(_component_bv_tab_pane, {
					label: "Disabled",
					disabled: ""
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(` disabled `);
						else return [createTextVNode(" disabled ")];
					}),
					_: 1
				}, _parent, _scopeId));
			} else return [
				createVNode(_component_bv_tab_pane, { label: "Home" }, {
					default: withCtx(() => [createVNode("div", { class: "display-1 px-3" }, "Home Tab")]),
					_: 1
				}),
				createVNode(_component_bv_tab_pane, { label: "Profile" }, {
					default: withCtx(() => [createVNode("div", { class: "display-1 px-3" }, "Profile Tab")]),
					_: 1
				}),
				createVNode(_component_bv_tab_pane, { label: "Contact" }, {
					default: withCtx(() => [createVNode("div", { class: "display-1 px-3" }, "Contact Tab")]),
					_: 1
				}),
				createVNode(_component_bv_tab_pane, {
					label: "Disabled",
					disabled: ""
				}, {
					default: withCtx(() => [createTextVNode(" disabled ")]),
					_: 1
				})
			];
		}),
		_: 1
	}, _parent));
	_push(`<!--]-->`);
}
var _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/tabs/position-change.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var position_change_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$2, [["ssrRender", _sfc_ssrRender$1]]);
// src/docs/components/tabs/lazy-render.vue
var _sfc_main$1 = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
	const _component_bv_tabs = resolveComponent("bv-tabs");
	const _component_bv_tab_pane = resolveComponent("bv-tab-pane");
	_push(ssrRenderComponent(_component_bv_tabs, mergeProps({ "tabs-class": "nav-tabs" }, _attrs), {
		default: withCtx((_, _push, _parent, _scopeId) => {
			if (_push) {
				_push(ssrRenderComponent(_component_bv_tab_pane, { label: "Home" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<div class="display-1 py-3"${_scopeId}>Home Tab</div>`);
						else return [createVNode("div", { class: "display-1 py-3" }, "Home Tab")];
					}),
					_: 1
				}, _parent, _scopeId));
				_push(ssrRenderComponent(_component_bv_tab_pane, {
					label: "Profile",
					lazy: ""
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<div class="display-1 py-3"${_scopeId}>Profile Tab</div>`);
						else return [createVNode("div", { class: "display-1 py-3" }, "Profile Tab")];
					}),
					_: 1
				}, _parent, _scopeId));
				_push(ssrRenderComponent(_component_bv_tab_pane, {
					label: "Contact",
					lazy: ""
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<div class="display-1 py-3"${_scopeId}>Contact Tab</div>`);
						else return [createVNode("div", { class: "display-1 py-3" }, "Contact Tab")];
					}),
					_: 1
				}, _parent, _scopeId));
				_push(ssrRenderComponent(_component_bv_tab_pane, {
					label: "Disabled",
					disabled: ""
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(` disabled `);
						else return [createTextVNode(" disabled ")];
					}),
					_: 1
				}, _parent, _scopeId));
			} else return [
				createVNode(_component_bv_tab_pane, { label: "Home" }, {
					default: withCtx(() => [createVNode("div", { class: "display-1 py-3" }, "Home Tab")]),
					_: 1
				}),
				createVNode(_component_bv_tab_pane, {
					label: "Profile",
					lazy: ""
				}, {
					default: withCtx(() => [createVNode("div", { class: "display-1 py-3" }, "Profile Tab")]),
					_: 1
				}),
				createVNode(_component_bv_tab_pane, {
					label: "Contact",
					lazy: ""
				}, {
					default: withCtx(() => [createVNode("div", { class: "display-1 py-3" }, "Contact Tab")]),
					_: 1
				}),
				createVNode(_component_bv_tab_pane, {
					label: "Disabled",
					disabled: ""
				}, {
					default: withCtx(() => [createTextVNode(" disabled ")]),
					_: 1
				})
			];
		}),
		_: 1
	}, _parent));
}
var _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/tabs/lazy-render.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var lazy_render_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$1, [["ssrRender", _sfc_ssrRender]]);
// src/docs/components/tabs/basic-usage.vue?raw
var basic_usage_default = "<template>\r\n  <bv-tabs :default-active-index=\"0\">\r\n    <bv-tab-pane label=\"Home\">\r\n      <div class=\"display-1 py-3\">Home Tab</div>\r\n    </bv-tab-pane>\r\n    <bv-tab-pane label=\"Profile\">\r\n      <div class=\"display-1 py-3\">Profile Tab</div>\r\n    </bv-tab-pane>\r\n    <bv-tab-pane label=\"Contact\">\r\n      <div class=\"display-1 py-3\">Contact Tab</div>\r\n    </bv-tab-pane>\r\n    <bv-tab-pane label=\"Disabled\" disabled> disabled </bv-tab-pane>\r\n  </bv-tabs>\r\n</template>\r\n";
// src/docs/components/tabs/tab-style.vue?raw
var tab_style_default = "<template>\r\n  <bv-tabs tabs-class=\"nav-tabs\">\r\n    <bv-tab-pane label=\"Home\">\r\n      <div class=\"display-1 py-3\">Home Tab</div>\r\n    </bv-tab-pane>\r\n    <bv-tab-pane label=\"Profile\">\r\n      <div class=\"display-1 py-3\">Profile Tab</div>\r\n    </bv-tab-pane>\r\n    <bv-tab-pane label=\"Contact\">\r\n      <div class=\"display-1 py-3\">Contact Tab</div>\r\n    </bv-tab-pane>\r\n    <bv-tab-pane label=\"Disabled\" disabled> disabled </bv-tab-pane>\r\n  </bv-tabs>\r\n</template>\r\n";
// src/docs/components/tabs/horizontal.vue?raw
var horizontal_default = "<template>\r\n  <bv-tabs tabs-class=\"justify-content-center\">\r\n    <bv-tab-pane label=\"Home\">\r\n      <div class=\"display-1 py-3\">Home Tab</div>\r\n    </bv-tab-pane>\r\n    <bv-tab-pane label=\"Profile\">\r\n      <div class=\"display-1 py-3\">Profile Tab</div>\r\n    </bv-tab-pane>\r\n    <bv-tab-pane label=\"Contact\">\r\n      <div class=\"display-1 py-3\">Contact Tab</div>\r\n    </bv-tab-pane>\r\n    <bv-tab-pane label=\"Disabled\" disabled> disabled </bv-tab-pane>\r\n  </bv-tabs>\r\n  <hr />\r\n  <bv-tabs tabs-class=\"justify-content-end\">\r\n    <bv-tab-pane label=\"Home\">\r\n      <div class=\"display-1 py-3\">Home Tab</div>\r\n    </bv-tab-pane>\r\n    <bv-tab-pane label=\"Profile\">\r\n      <div class=\"display-1 py-3\">Profile Tab</div>\r\n    </bv-tab-pane>\r\n    <bv-tab-pane label=\"Contact\">\r\n      <div class=\"display-1 py-3\">Contact Tab</div>\r\n    </bv-tab-pane>\r\n    <bv-tab-pane label=\"Disabled\" disabled> disabled </bv-tab-pane>\r\n  </bv-tabs>\r\n</template>\r\n";
// src/docs/components/tabs/pill-style.vue?raw
var pill_style_default = "<template>\r\n  <bv-tabs tabs-class=\"nav-pills\">\r\n    <bv-tab-pane label=\"Home\">\r\n      <div class=\"display-1 py-3\">Home Tab</div>\r\n    </bv-tab-pane>\r\n    <bv-tab-pane label=\"Profile\">\r\n      <div class=\"display-1 py-3\">Profile Tab</div>\r\n    </bv-tab-pane>\r\n    <bv-tab-pane label=\"Contact\">\r\n      <div class=\"display-1 py-3\">Contact Tab</div>\r\n    </bv-tab-pane>\r\n    <bv-tab-pane label=\"Disabled\" disabled> disabled </bv-tab-pane>\r\n  </bv-tabs>\r\n</template>\r\n";
// src/docs/components/tabs/underline-style.vue?raw
var underline_style_default = "<template>\r\n  <bv-tabs tabs-class=\"nav-underline\" tabs-style=\"--bs-nav-underline-gap: 1.5rem;\">\r\n    <bv-tab-pane label=\"Home\">\r\n      <div class=\"display-1 py-3\">Home Tab</div>\r\n    </bv-tab-pane>\r\n    <bv-tab-pane label=\"Profile\">\r\n      <div class=\"display-1 py-3\">Profile Tab</div>\r\n    </bv-tab-pane>\r\n    <bv-tab-pane label=\"Contact\">\r\n      <div class=\"display-1 py-3\">Contact Tab</div>\r\n    </bv-tab-pane>\r\n    <bv-tab-pane label=\"Disabled\" disabled> disabled </bv-tab-pane>\r\n  </bv-tabs>\r\n</template>\r\n";
// src/docs/components/tabs/fill-style.vue?raw
var fill_style_default = "<template>\r\n  <bv-tabs tabs-class=\"nav-pills nav-fill\">\r\n    <bv-tab-pane label=\"Home\">\r\n      <div class=\"display-1 py-3\">Home Tab</div>\r\n    </bv-tab-pane>\r\n    <bv-tab-pane label=\"Profile Long\">\r\n      <div class=\"display-1 py-3\">Profile Long Tab</div>\r\n    </bv-tab-pane>\r\n    <bv-tab-pane label=\"Contact\">\r\n      <div class=\"display-1 py-3\">Contact Tab</div>\r\n    </bv-tab-pane>\r\n    <bv-tab-pane label=\"Disabled\" disabled> disabled </bv-tab-pane>\r\n  </bv-tabs>\r\n</template>\r\n";
// src/docs/components/tabs/justified-style.vue?raw
var justified_style_default = "<template>\r\n  <bv-tabs tabs-class=\"nav-pills nav-justified\">\r\n    <bv-tab-pane label=\"Home\">\r\n      <div class=\"display-1 py-3\">Home Tab</div>\r\n    </bv-tab-pane>\r\n    <bv-tab-pane label=\"Profile Long\">\r\n      <div class=\"display-1 py-3\">Profile Long Tab</div>\r\n    </bv-tab-pane>\r\n    <bv-tab-pane label=\"Contact\">\r\n      <div class=\"display-1 py-3\">Contact Tab</div>\r\n    </bv-tab-pane>\r\n    <bv-tab-pane label=\"Disabled\" disabled> disabled </bv-tab-pane>\r\n  </bv-tabs>\r\n</template>\r\n";
// src/docs/components/tabs/position-change.vue?raw
var position_change_default = "<template>\r\n  <bv-tabs tabs-class=\"nav-pills\" position=\"bottom\">\r\n    <bv-tab-pane label=\"Home\">\r\n      <div class=\"display-1 py-3\">Home Tab</div>\r\n    </bv-tab-pane>\r\n    <bv-tab-pane label=\"Profile\">\r\n      <div class=\"display-1 py-3\">Profile Tab</div>\r\n    </bv-tab-pane>\r\n    <bv-tab-pane label=\"Contact\">\r\n      <div class=\"display-1 py-3\">Contact Tab</div>\r\n    </bv-tab-pane>\r\n    <bv-tab-pane label=\"Disabled\" disabled> disabled </bv-tab-pane>\r\n  </bv-tabs>\r\n  <hr />\r\n  <bv-tabs tabs-class=\"nav-pills\" position=\"start\">\r\n    <bv-tab-pane label=\"Home\">\r\n      <div class=\"display-1 px-3\">Home Tab</div>\r\n    </bv-tab-pane>\r\n    <bv-tab-pane label=\"Profile\">\r\n      <div class=\"display-1 px-3\">Profile Tab</div>\r\n    </bv-tab-pane>\r\n    <bv-tab-pane label=\"Contact\">\r\n      <div class=\"display-1 px-3\">Contact Tab</div>\r\n    </bv-tab-pane>\r\n    <bv-tab-pane label=\"Disabled\" disabled> disabled </bv-tab-pane>\r\n  </bv-tabs>\r\n  <hr />\r\n  <bv-tabs tabs-class=\"nav-pills\" position=\"end\">\r\n    <bv-tab-pane label=\"Home\">\r\n      <div class=\"display-1 px-3\">Home Tab</div>\r\n    </bv-tab-pane>\r\n    <bv-tab-pane label=\"Profile\">\r\n      <div class=\"display-1 px-3\">Profile Tab</div>\r\n    </bv-tab-pane>\r\n    <bv-tab-pane label=\"Contact\">\r\n      <div class=\"display-1 px-3\">Contact Tab</div>\r\n    </bv-tab-pane>\r\n    <bv-tab-pane label=\"Disabled\" disabled> disabled </bv-tab-pane>\r\n  </bv-tabs>\r\n</template>\r\n";
// src/docs/components/tabs/lazy-render.vue?raw
var lazy_render_default = "<template>\r\n  <bv-tabs tabs-class=\"nav-tabs\">\r\n    <bv-tab-pane label=\"Home\">\r\n      <div class=\"display-1 py-3\">Home Tab</div>\r\n    </bv-tab-pane>\r\n    <bv-tab-pane label=\"Profile\" lazy>\r\n      <div class=\"display-1 py-3\">Profile Tab</div>\r\n    </bv-tab-pane>\r\n    <bv-tab-pane label=\"Contact\" lazy>\r\n      <div class=\"display-1 py-3\">Contact Tab</div>\r\n    </bv-tab-pane>\r\n    <bv-tab-pane label=\"Disabled\" disabled> disabled </bv-tab-pane>\r\n  </bv-tabs>\r\n</template>\r\n";
// src/docs/components/tabs/index.vue
var _sfc_main = {
	__name: "index",
	__ssrInlineRender: true,
	setup(__props) {
		useSeoMeta({
			title: `标签页 - BootstrapVueTop v${data_default.docVersion}`,
			description: "分隔内容上有关联但属于不同类别的数据集合。"
		});
		return (_ctx, _push, _parent, _attrs) => {
			const _directive_scrollspy = resolveDirective("scrollspy");
			_push(`<!--[--><article class="docs-content"><h1>标签页</h1><p class="lead">分隔内容上有关联但属于不同类别的数据集合。</p><p class="lead">了解 Bootstrap Tabs JS 组件请阅读 <a href="https://bootstrap-zh.cn/docs/5.3/components/navs-tabs">Bootstrap Tabs</a>。</p><h2 id="basic-usage">基础用法<a class="anchor-link" href="#basic-usage" aria-label="基础用法"></a></h2><p>组件默认激活第一个标签页，通过 <code>default-active-index</code> 属性来指定当前激活的标签页。</p><div class="docs-example">`);
			_push(ssrRenderComponent(basic_usage_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$10, { code: unref(basic_usage_default) }, null, _parent));
			_push(`<h2 id="horizontal">水平对齐<a class="anchor-link" href="#horizontal" aria-label="水平对齐"></a></h2><p> 通过 <code>tabs-class</code> 属性设置水平对齐方式。<code>.justify-content-center</code> 样式类为居中对齐，<code>.justify-content-end</code> 样式类为右对齐。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(horizontal_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$10, { code: unref(horizontal_default) }, null, _parent));
			_push(`<h2 id="tab-style">选项卡样式<a class="anchor-link" href="#tab-style" aria-label="选项卡样式"></a></h2><p>添加 <code>.nav-tabs</code> 样式类到 <code>tabs-class</code> 属性上，会展现选项卡样式。</p><div class="docs-example">`);
			_push(ssrRenderComponent(tab_style_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$10, { code: unref(tab_style_default) }, null, _parent));
			_push(`<h2 id="pill-style">胶囊样式<a class="anchor-link" href="#pill-style" aria-label="胶囊样式"></a></h2><p>添加 <code>.nav-pills</code> 样式类到 <code>tabs-class</code> 属性上，会展现胶囊样式。</p><div class="docs-example">`);
			_push(ssrRenderComponent(pill_style_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$10, { code: unref(pill_style_default) }, null, _parent));
			_push(`<h2 id="underline-style">下划线样式<a class="anchor-link" href="#underline-style" aria-label="下划线样式"></a></h2><p> 添加 <code>.nav-underline</code> 样式类到 <code>tabs-class</code> 属性上，会展现下划线样式。默认标签项间距为 <code>1rem</code>，添加 <code>--bs-nav-underline-gap</code> CSS 变量到 <code>tabs-style</code> 属性上来改变标签项间距。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(underline_style_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$10, { code: unref(underline_style_default) }, null, _parent));
			_push(`<h2 id="fill-style">填充样式<a class="anchor-link" href="#fill-style" aria-label="填充样式"></a></h2><p>添加 <code>.nav-fill</code> 样式类到 <code>tabs-class</code> 属性上，标签栏的内容扩展至整个可用宽度，每个标签项均匀地占据所有可用空间。</p><div class="docs-example">`);
			_push(ssrRenderComponent(fill_style_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$10, { code: unref(fill_style_default) }, null, _parent));
			_push(`<p>添加 <code>.nav-justified</code> 样式类到 <code>tabs-class</code> 属性上，每个标签项的宽度都将保持一致。</p><div class="docs-example">`);
			_push(ssrRenderComponent(justified_style_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$10, { code: unref(justified_style_default) }, null, _parent));
			_push(`<h2>位置改变</h2><h2 id="position-change">位置改变<a class="anchor-link" href="#position-change" aria-label="位置改变"></a></h2><p>通过 <code>position</code> 属性设置标签栏位置。预设四个方向 <code>start | end | top | bottom</code>。</p><div class="docs-example">`);
			_push(ssrRenderComponent(position_change_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$10, { code: unref(position_change_default) }, null, _parent));
			_push(`<h2 id="lazy-render">延迟渲染<a class="anchor-link" href="#lazy-render" aria-label="延迟渲染"></a></h2><p>通过在标签项上设置 <code>lazy</code> 属性为 <code>true</code>，使初始化时未激活的标签项不进行渲染，激活后才渲染。</p><div class="docs-example">`);
			_push(ssrRenderComponent(lazy_render_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$10, { code: unref(lazy_render_default) }, null, _parent));
			_push(ssrRenderComponent(_sfc_main$11, null, null, _parent));
			_push(`</article><nav${ssrRenderAttrs(mergeProps({
				class: "docs-toc",
				"aria-label": "本页目录"
			}, ssrGetDirectiveProps(_ctx, _directive_scrollspy)))}><ul><li><a href="#basic-usage">基础用法</a></li><li><a href="#horizontal">水平对齐</a></li><li><a href="#tab-style">选项卡样式</a></li><li><a href="#pill-style">胶囊样式</a></li><li><a href="#underline-style">下划线样式</a></li><li><a href="#fill-style">填充样式</a></li><li><a href="#position-change">位置改变</a></li><li><a href="#lazy-render">延迟渲染</a></li></ul></nav><!--]-->`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/tabs/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export { _sfc_main as default };
