import { createElementBlock, createElementVNode, createTextVNode, createVNode, markRaw, mergeProps, openBlock, ref, resolveComponent, resolveDirective, unref, useSSRContext, withCtx } from "vue";
import { ssrGetDirectiveProps, ssrInterpolate, ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { c as _plugin_vue_export_helper_default, u as data_default } from "../main.mjs";
import { n as _sfc_main$10, t as _sfc_main$11 } from "./DocsPager-BIdC0rtp.js";
import { useSeoMeta } from "@unhead/vue";
// src/docs/components/navbar/basic-usage.vue
var _sfc_main$9 = {};
function _sfc_ssrRender$7(_ctx, _push, _parent, _attrs) {
	const _component_BvDropdown = resolveComponent("BvDropdown");
	const _directive_collapse = resolveDirective("collapse");
	_push(`<nav${ssrRenderAttrs(mergeProps({ class: "navbar navbar-expand-lg bg-body-tertiary" }, _attrs))}><div class="container-fluid"><a class="navbar-brand" href="#navbar-basic">Navbar</a><button${ssrRenderAttrs(mergeProps({
		class: "navbar-toggler",
		type: "button",
		"aria-controls": "navbarBasicContent",
		"aria-expanded": "false",
		"aria-label": "切换导航菜单"
	}, ssrGetDirectiveProps(_ctx, _directive_collapse, "navbarBasicContent")))}><span class="navbar-toggler-icon"></span></button><div id="navbarBasicContent" class="collapse navbar-collapse"><ul class="navbar-nav me-auto mb-2 mb-lg-0"><li class="nav-item"><a class="nav-link active" aria-current="page" href="#navbar-basic">首页</a></li><li class="nav-item"><a class="nav-link" href="#navbar-basic">链接</a></li><li class="nav-item dropdown">`);
	_push(ssrRenderComponent(_component_BvDropdown, {
		"toggle-class": "nav-link dropdown-toggle",
		placement: "bottom-start"
	}, {
		toggle: withCtx((_, _push, _parent, _scopeId) => {
			if (_push) _push(`下拉菜单`);
			else return [createTextVNode("下拉菜单")];
		}),
		default: withCtx((_, _push, _parent, _scopeId) => {
			if (_push) _push(`<a class="dropdown-item" href="#navbar-basic"${_scopeId}>操作一</a><a class="dropdown-item" href="#navbar-basic"${_scopeId}>操作二</a><hr class="dropdown-divider"${_scopeId}><button type="button" class="dropdown-item"${_scopeId}>其他操作</button>`);
			else return [
				createVNode("a", {
					class: "dropdown-item",
					href: "#navbar-basic"
				}, "操作一"),
				createVNode("a", {
					class: "dropdown-item",
					href: "#navbar-basic"
				}, "操作二"),
				createVNode("hr", { class: "dropdown-divider" }),
				createVNode("button", {
					type: "button",
					class: "dropdown-item"
				}, "其他操作")
			];
		}),
		_: 1
	}, _parent));
	_push(`</li><li class="nav-item"><a class="nav-link disabled" role="link" aria-disabled="true">禁用项</a></li></ul><form class="d-flex gap-2" role="search"><input class="form-control" type="search" placeholder="搜索" aria-label="搜索导航项"><button class="btn btn-outline-success text-nowrap" type="submit">搜索</button></form></div></div></nav>`);
}
var _sfc_setup$9 = _sfc_main$9.setup;
_sfc_main$9.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/navbar/basic-usage.vue");
	return _sfc_setup$9 ? _sfc_setup$9(props, ctx) : void 0;
};
var basic_usage_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$9, [["ssrRender", _sfc_ssrRender$7]]);
// ~icons/bi/bootstrap-fill
var _hoisted_1 = {
	class: "bi",
	viewBox: "0 0 16 16",
	width: "1em",
	height: "1em"
};
function render(_ctx, _cache) {
	return openBlock(), createElementBlock("svg", _hoisted_1, [..._cache[0] || (_cache[0] = [createElementVNode("g", { fill: "currentColor" }, [createElementVNode("path", { d: "M6.375 7.125V4.658h1.78c.973 0 1.542.457 1.542 1.237c0 .802-.604 1.23-1.764 1.23zm0 3.762h1.898c1.184 0 1.81-.48 1.81-1.377c0-.885-.65-1.348-1.886-1.348H6.375z" }), createElementVNode("path", { d: "M4.002 0a4 4 0 0 0-4 4v8a4 4 0 0 0 4 4h8a4 4 0 0 0 4-4V4a4 4 0 0 0-4-4zm1.06 12V3.545h3.399c1.587 0 2.543.809 2.543 2.11c0 .884-.65 1.675-1.483 1.816v.1c1.143.117 1.904.931 1.904 2.033c0 1.488-1.084 2.396-2.888 2.396z" })], -1)])]);
}
var bootstrap_fill_default = markRaw({
	name: "bi-bootstrap-fill",
	render
});
// src/docs/components/navbar/brand.vue
var _sfc_main$8 = {};
function _sfc_ssrRender$6(_ctx, _push, _parent, _attrs) {
	const _component_BiBootstrapFill = bootstrap_fill_default;
	_push(`<nav${ssrRenderAttrs(mergeProps({ class: "navbar bg-body-tertiary" }, _attrs))}><div class="container-fluid"><a class="navbar-brand" href="#navbar-brand">`);
	_push(ssrRenderComponent(_component_BiBootstrapFill, {
		class: "me-2",
		"aria-hidden": "true"
	}, null, _parent));
	_push(` 品牌名称 </a></div></nav>`);
}
var _sfc_setup$8 = _sfc_main$8.setup;
_sfc_main$8.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/navbar/brand.vue");
	return _sfc_setup$8 ? _sfc_setup$8(props, ctx) : void 0;
};
var brand_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$8, [["ssrRender", _sfc_ssrRender$6]]);
// src/docs/components/navbar/color-schemes.vue
var _sfc_main$7 = {};
function _sfc_ssrRender$5(_ctx, _push, _parent, _attrs) {
	_push(`<div${ssrRenderAttrs(mergeProps({ class: "d-grid gap-3" }, _attrs))}><nav class="navbar navbar-expand-lg bg-primary" data-bs-theme="dark"><div class="container-fluid"><a class="navbar-brand" href="#navbar-primary">主色导航栏</a><ul class="navbar-nav flex-row gap-3"><li class="nav-item"><a class="nav-link" href="#navbar-primary">首页</a></li><li class="nav-item"><a class="nav-link" href="#navbar-primary">关于</a></li></ul></div></nav><nav class="navbar navbar-expand-lg bg-dark" data-bs-theme="dark"><div class="container-fluid"><a class="navbar-brand" href="#navbar-dark">深色导航栏</a><ul class="navbar-nav flex-row gap-3"><li class="nav-item"><a class="nav-link" href="#navbar-dark">首页</a></li><li class="nav-item"><a class="nav-link" href="#navbar-dark">关于</a></li></ul></div></nav><nav class="navbar navbar-expand-lg bg-light"><div class="container-fluid"><a class="navbar-brand" href="#navbar-light">浅色导航栏</a><ul class="navbar-nav flex-row gap-3"><li class="nav-item"><a class="nav-link" href="#navbar-light">首页</a></li><li class="nav-item"><a class="nav-link" href="#navbar-light">关于</a></li></ul></div></nav></div>`);
}
var _sfc_setup$7 = _sfc_main$7.setup;
_sfc_main$7.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/navbar/color-schemes.vue");
	return _sfc_setup$7 ? _sfc_setup$7(props, ctx) : void 0;
};
var color_schemes_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$7, [["ssrRender", _sfc_ssrRender$5]]);
// src/docs/components/navbar/containers.vue
var _sfc_main$6 = {};
function _sfc_ssrRender$4(_ctx, _push, _parent, _attrs) {
	_push(`<div${ssrRenderAttrs(mergeProps({ class: "d-grid gap-3" }, _attrs))}><nav class="navbar navbar-expand-lg bg-body-tertiary"><div class="container-fluid"><a class="navbar-brand" href="#navbar-fluid">全宽容器</a><ul class="navbar-nav gap-2"><li class="nav-item"><a class="nav-link active" href="#navbar-fluid">首页</a></li><li class="nav-item"><a class="nav-link" href="#navbar-fluid">功能</a></li></ul></div></nav><nav class="navbar navbar-expand-lg bg-body-tertiary"><div class="container"><a class="navbar-brand" href="#navbar-container">固定宽度容器</a><ul class="navbar-nav gap-2"><li class="nav-item"><a class="nav-link active" href="#navbar-container">首页</a></li><li class="nav-item"><a class="nav-link" href="#navbar-container">功能</a></li></ul></div></nav></div>`);
}
var _sfc_setup$6 = _sfc_main$6.setup;
_sfc_main$6.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/navbar/containers.vue");
	return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
var containers_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$6, [["ssrRender", _sfc_ssrRender$4]]);
// src/docs/components/navbar/nav.vue
var _sfc_main$5 = {};
function _sfc_ssrRender$3(_ctx, _push, _parent, _attrs) {
	const _component_BvDropdown = resolveComponent("BvDropdown");
	_push(`<nav${ssrRenderAttrs(mergeProps({ class: "navbar navbar-expand-lg bg-body-tertiary" }, _attrs))}><div class="container-fluid"><a class="navbar-brand" href="#navbar-nav">站点名称</a><ul class="navbar-nav"><li class="nav-item"><a class="nav-link active" aria-current="page" href="#navbar-nav">首页</a></li><li class="nav-item dropdown">`);
	_push(ssrRenderComponent(_component_BvDropdown, {
		"toggle-class": "nav-link dropdown-toggle",
		placement: "bottom-start"
	}, {
		toggle: withCtx((_, _push, _parent, _scopeId) => {
			if (_push) _push(`页面菜单`);
			else return [createTextVNode("页面菜单")];
		}),
		default: withCtx((_, _push, _parent, _scopeId) => {
			if (_push) _push(`<a class="dropdown-item" href="#navbar-nav"${_scopeId}>概览</a><a class="dropdown-item" href="#navbar-nav"${_scopeId}>配置</a><a class="dropdown-item" href="#navbar-nav"${_scopeId}>帮助</a>`);
			else return [
				createVNode("a", {
					class: "dropdown-item",
					href: "#navbar-nav"
				}, "概览"),
				createVNode("a", {
					class: "dropdown-item",
					href: "#navbar-nav"
				}, "配置"),
				createVNode("a", {
					class: "dropdown-item",
					href: "#navbar-nav"
				}, "帮助")
			];
		}),
		_: 1
	}, _parent));
	_push(`</li></ul><form class="d-flex gap-2" role="search"><input class="form-control" type="search" placeholder="搜索文档" aria-label="搜索文档"><button class="btn btn-outline-success text-nowrap" type="submit">搜索</button></form></div></nav>`);
}
var _sfc_setup$5 = _sfc_main$5.setup;
_sfc_main$5.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/navbar/nav.vue");
	return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
var nav_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$5, [["ssrRender", _sfc_ssrRender$3]]);
// src/docs/components/navbar/offcanvas.vue
var _sfc_main$4 = {
	__name: "offcanvas",
	__ssrInlineRender: true,
	setup(__props) {
		const offcanvasRef = ref(null);
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BvOffcanvas = resolveComponent("BvOffcanvas");
			_push(`<nav${ssrRenderAttrs(mergeProps({ class: "navbar bg-body-tertiary" }, _attrs))}><div class="container-fluid"><a class="navbar-brand" href="#navbar-offcanvas">Offcanvas 导航</a><button class="navbar-toggler" type="button" aria-controls="navbarOffcanvas" aria-label="打开导航菜单"><span class="navbar-toggler-icon"></span></button>`);
			_push(ssrRenderComponent(_component_BvOffcanvas, {
				ref_key: "offcanvasRef",
				ref: offcanvasRef,
				id: "navbarOffcanvas",
				title: "站点导航",
				"offcanvas-class": "offcanvas offcanvas-end"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<ul class="navbar-nav justify-content-end flex-grow-1 pe-3"${_scopeId}><li class="nav-item"${_scopeId}><a class="nav-link active" aria-current="page" href="#navbar-offcanvas"${_scopeId}>首页</a></li><li class="nav-item"${_scopeId}><a class="nav-link" href="#navbar-offcanvas"${_scopeId}>指南</a></li><li class="nav-item"${_scopeId}><a class="nav-link" href="#navbar-offcanvas"${_scopeId}>参考</a></li></ul>`);
					else return [createVNode("ul", { class: "navbar-nav justify-content-end flex-grow-1 pe-3" }, [
						createVNode("li", { class: "nav-item" }, [createVNode("a", {
							class: "nav-link active",
							"aria-current": "page",
							href: "#navbar-offcanvas"
						}, "首页")]),
						createVNode("li", { class: "nav-item" }, [createVNode("a", {
							class: "nav-link",
							href: "#navbar-offcanvas"
						}, "指南")]),
						createVNode("li", { class: "nav-item" }, [createVNode("a", {
							class: "nav-link",
							href: "#navbar-offcanvas"
						}, "参考")])
					])];
				}),
				_: 1
			}, _parent));
			_push(`</div></nav>`);
		};
	}
};
var _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/navbar/offcanvas.vue");
	return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
// src/docs/components/navbar/placement.vue
var _sfc_main$3 = {};
function _sfc_ssrRender$2(_ctx, _push, _parent, _attrs) {
	_push(`<nav${ssrRenderAttrs(mergeProps({ class: "navbar fixed-bottom bg-body-tertiary" }, _attrs))}><div class="container-fluid"><a class="navbar-brand" href="#navbar-placement">固定在底部</a><ul class="navbar-nav flex-row gap-3"><li class="nav-item"><a class="nav-link" href="#navbar-placement">概况</a></li><li class="nav-item"><a class="nav-link" href="#navbar-placement">文档</a></li></ul></div></nav>`);
}
var _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/navbar/placement.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var placement_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$3, [["ssrRender", _sfc_ssrRender$2]]);
// src/docs/components/navbar/sticky.vue
var _sfc_main$2 = {};
function _sfc_ssrRender$1(_ctx, _push, _parent, _attrs) {
	_push(`<div${ssrRenderAttrs(mergeProps({ class: "border rounded p-3" }, _attrs))}><p class="text-body-secondary">向下滚动内容区域，再看整体滚回顶部，观察导航栏吸附并随内容一起滚出。</p><div class="border rounded overflow-y-auto" style="height:7rem;"><nav class="navbar sticky-top bg-body-tertiary"><div class="container-fluid"><a class="navbar-brand" href="#navbar-sticky">吸顶导航</a><ul class="navbar-nav flex-row gap-2"><li class="nav-item"><a class="nav-link active" aria-current="page" href="#navbar-sticky">文档</a></li><li class="nav-item"><a class="nav-link" href="#navbar-sticky">更新</a></li></ul></div></nav><div class="p-3"><p class="mb-3">导航栏从页面顶部滚动至当前内容区顶部时，会贴在滚动容器的上边缘。</p><p class="mb-3">在移动端打开导航菜单后，请先把菜单滚回可见区域，再进行导航操作。</p><p class="mb-0">如果上方有内容被导航栏挡住，可以调整 <code>scroll-padding-top</code> 为锚点预留空间。</p></div></div></div>`);
}
var _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/navbar/sticky.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var sticky_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$2, [["ssrRender", _sfc_ssrRender$1]]);
// src/docs/components/navbar/text-and-forms.vue
var _sfc_main$1 = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
	_push(`<div${ssrRenderAttrs(mergeProps({ class: "d-grid gap-3" }, _attrs))}><nav class="navbar bg-body-tertiary"><div class="container-fluid align-items-baseline"><span class="navbar-brand mb-0 h1">响应式导航栏</span><span class="navbar-text">当前页面有 3 条未读通知</span></div></nav><nav class="navbar bg-body-tertiary"><div class="container-fluid flex-wrap gap-2"><span class="navbar-text"> 已同步，<a href="#text-and-forms" class="link-primary">查看记录</a></span><form class="d-flex gap-2" role="search"><input class="form-control" type="search" placeholder="搜索站点" aria-label="搜索站点"><button class="btn btn-outline-primary text-nowrap" type="submit">搜索</button></form></div></nav></div>`);
}
var _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/navbar/text-and-forms.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var text_and_forms_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$1, [["ssrRender", _sfc_ssrRender]]);
// src/docs/components/navbar/basic-usage.vue?raw
var basic_usage_default = "<template>\r\n  <nav class=\"navbar navbar-expand-lg bg-body-tertiary\">\r\n    <div class=\"container-fluid\">\r\n      <a class=\"navbar-brand\" href=\"#navbar-basic\">Navbar</a>\r\n      <button\r\n        class=\"navbar-toggler\"\r\n        type=\"button\"\r\n        v-collapse=\"'navbarBasicContent'\"\r\n        aria-controls=\"navbarBasicContent\"\r\n        aria-expanded=\"false\"\r\n        aria-label=\"切换导航菜单\"\r\n      >\r\n        <span class=\"navbar-toggler-icon\"></span>\r\n      </button>\r\n      <div id=\"navbarBasicContent\" class=\"collapse navbar-collapse\">\r\n        <ul class=\"navbar-nav me-auto mb-2 mb-lg-0\">\r\n          <li class=\"nav-item\">\r\n            <a class=\"nav-link active\" aria-current=\"page\" href=\"#navbar-basic\">首页</a>\r\n          </li>\r\n          <li class=\"nav-item\">\r\n            <a class=\"nav-link\" href=\"#navbar-basic\">链接</a>\r\n          </li>\r\n          <li class=\"nav-item dropdown\">\r\n            <BvDropdown toggle-class=\"nav-link dropdown-toggle\" placement=\"bottom-start\">\r\n              <template #toggle>下拉菜单</template>\r\n              <a class=\"dropdown-item\" href=\"#navbar-basic\">操作一</a>\r\n              <a class=\"dropdown-item\" href=\"#navbar-basic\">操作二</a>\r\n              <hr class=\"dropdown-divider\" />\r\n              <button type=\"button\" class=\"dropdown-item\">其他操作</button>\r\n            </BvDropdown>\r\n          </li>\r\n          <li class=\"nav-item\">\r\n            <a class=\"nav-link disabled\" role=\"link\" aria-disabled=\"true\">禁用项</a>\r\n          </li>\r\n        </ul>\r\n        <form class=\"d-flex gap-2\" role=\"search\" @submit.prevent>\r\n          <input class=\"form-control\" type=\"search\" placeholder=\"搜索\" aria-label=\"搜索导航项\" />\r\n          <button class=\"btn btn-outline-success text-nowrap\" type=\"submit\">搜索</button>\r\n        </form>\r\n      </div>\r\n    </div>\r\n  </nav>\r\n</template>\r\n";
// src/docs/components/navbar/brand.vue?raw
var brand_default = "<template>\r\n  <nav class=\"navbar bg-body-tertiary\">\r\n    <div class=\"container-fluid\">\r\n      <a class=\"navbar-brand\" href=\"#navbar-brand\">\r\n        <BiBootstrapFill class=\"me-2\" aria-hidden=\"true\" />\r\n        品牌名称\r\n      </a>\r\n    </div>\r\n  </nav>\r\n</template>\r\n";
// src/docs/components/navbar/color-schemes.vue?raw
var color_schemes_default = "<template>\r\n  <div class=\"d-grid gap-3\">\r\n    <nav class=\"navbar navbar-expand-lg bg-primary\" data-bs-theme=\"dark\">\r\n      <div class=\"container-fluid\">\r\n        <a class=\"navbar-brand\" href=\"#navbar-primary\">主色导航栏</a>\r\n        <ul class=\"navbar-nav flex-row gap-3\">\r\n          <li class=\"nav-item\"><a class=\"nav-link\" href=\"#navbar-primary\">首页</a></li>\r\n          <li class=\"nav-item\"><a class=\"nav-link\" href=\"#navbar-primary\">关于</a></li>\r\n        </ul>\r\n      </div>\r\n    </nav>\r\n    <nav class=\"navbar navbar-expand-lg bg-dark\" data-bs-theme=\"dark\">\r\n      <div class=\"container-fluid\">\r\n        <a class=\"navbar-brand\" href=\"#navbar-dark\">深色导航栏</a>\r\n        <ul class=\"navbar-nav flex-row gap-3\">\r\n          <li class=\"nav-item\"><a class=\"nav-link\" href=\"#navbar-dark\">首页</a></li>\r\n          <li class=\"nav-item\"><a class=\"nav-link\" href=\"#navbar-dark\">关于</a></li>\r\n        </ul>\r\n      </div>\r\n    </nav>\r\n    <nav class=\"navbar navbar-expand-lg bg-light\">\r\n      <div class=\"container-fluid\">\r\n        <a class=\"navbar-brand\" href=\"#navbar-light\">浅色导航栏</a>\r\n        <ul class=\"navbar-nav flex-row gap-3\">\r\n          <li class=\"nav-item\"><a class=\"nav-link\" href=\"#navbar-light\">首页</a></li>\r\n          <li class=\"nav-item\"><a class=\"nav-link\" href=\"#navbar-light\">关于</a></li>\r\n        </ul>\r\n      </div>\r\n    </nav>\r\n  </div>\r\n</template>\r\n";
// src/docs/components/navbar/containers.vue?raw
var containers_default = "<template>\r\n  <div class=\"d-grid gap-3\">\r\n    <nav class=\"navbar navbar-expand-lg bg-body-tertiary\">\r\n      <div class=\"container-fluid\">\r\n        <a class=\"navbar-brand\" href=\"#navbar-fluid\">全宽容器</a>\r\n        <ul class=\"navbar-nav gap-2\">\r\n          <li class=\"nav-item\"><a class=\"nav-link active\" href=\"#navbar-fluid\">首页</a></li>\r\n          <li class=\"nav-item\"><a class=\"nav-link\" href=\"#navbar-fluid\">功能</a></li>\r\n        </ul>\r\n      </div>\r\n    </nav>\r\n    <nav class=\"navbar navbar-expand-lg bg-body-tertiary\">\r\n      <div class=\"container\">\r\n        <a class=\"navbar-brand\" href=\"#navbar-container\">固定宽度容器</a>\r\n        <ul class=\"navbar-nav gap-2\">\r\n          <li class=\"nav-item\"><a class=\"nav-link active\" href=\"#navbar-container\">首页</a></li>\r\n          <li class=\"nav-item\"><a class=\"nav-link\" href=\"#navbar-container\">功能</a></li>\r\n        </ul>\r\n      </div>\r\n    </nav>\r\n  </div>\r\n</template>\r\n";
// src/docs/components/navbar/nav.vue?raw
var nav_default = "<template>\r\n  <nav class=\"navbar navbar-expand-lg bg-body-tertiary\">\r\n    <div class=\"container-fluid\">\r\n      <a class=\"navbar-brand\" href=\"#navbar-nav\">站点名称</a>\r\n      <ul class=\"navbar-nav\">\r\n        <li class=\"nav-item\"><a class=\"nav-link active\" aria-current=\"page\" href=\"#navbar-nav\">首页</a></li>\r\n        <li class=\"nav-item dropdown\">\r\n          <BvDropdown toggle-class=\"nav-link dropdown-toggle\" placement=\"bottom-start\">\r\n            <template #toggle>页面菜单</template>\r\n            <a class=\"dropdown-item\" href=\"#navbar-nav\">概览</a>\r\n            <a class=\"dropdown-item\" href=\"#navbar-nav\">配置</a>\r\n            <a class=\"dropdown-item\" href=\"#navbar-nav\">帮助</a>\r\n          </BvDropdown>\r\n        </li>\r\n      </ul>\r\n      <form class=\"d-flex gap-2\" role=\"search\" @submit.prevent>\r\n        <input class=\"form-control\" type=\"search\" placeholder=\"搜索文档\" aria-label=\"搜索文档\" />\r\n        <button class=\"btn btn-outline-success text-nowrap\" type=\"submit\">搜索</button>\r\n      </form>\r\n    </div>\r\n  </nav>\r\n</template>\r\n";
// src/docs/components/navbar/offcanvas.vue?raw
var offcanvas_default = "<template>\r\n  <nav class=\"navbar bg-body-tertiary\">\r\n    <div class=\"container-fluid\">\r\n      <a class=\"navbar-brand\" href=\"#navbar-offcanvas\">Offcanvas 导航</a>\r\n      <button class=\"navbar-toggler\" type=\"button\" aria-controls=\"navbarOffcanvas\" aria-label=\"打开导航菜单\" @click=\"offcanvasRef.toggle()\">\r\n        <span class=\"navbar-toggler-icon\"></span>\r\n      </button>\r\n      <BvOffcanvas ref=\"offcanvasRef\" id=\"navbarOffcanvas\" title=\"站点导航\" offcanvas-class=\"offcanvas offcanvas-end\">\r\n        <ul class=\"navbar-nav justify-content-end flex-grow-1 pe-3\">\r\n          <li class=\"nav-item\"><a class=\"nav-link active\" aria-current=\"page\" href=\"#navbar-offcanvas\">首页</a></li>\r\n          <li class=\"nav-item\"><a class=\"nav-link\" href=\"#navbar-offcanvas\">指南</a></li>\r\n          <li class=\"nav-item\"><a class=\"nav-link\" href=\"#navbar-offcanvas\">参考</a></li>\r\n        </ul>\r\n      </BvOffcanvas>\r\n    </div>\r\n  </nav>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst offcanvasRef = ref(null);\r\n<\/script>\r\n";
// src/docs/components/navbar/placement.vue?raw
var placement_default = "<template>\r\n  <nav class=\"navbar fixed-bottom bg-body-tertiary\">\r\n    <div class=\"container-fluid\">\r\n      <a class=\"navbar-brand\" href=\"#navbar-placement\">固定在底部</a>\r\n      <ul class=\"navbar-nav flex-row gap-3\">\r\n        <li class=\"nav-item\"><a class=\"nav-link\" href=\"#navbar-placement\">概况</a></li>\r\n        <li class=\"nav-item\"><a class=\"nav-link\" href=\"#navbar-placement\">文档</a></li>\r\n      </ul>\r\n    </div>\r\n  </nav>\r\n</template>\r\n";
// src/docs/components/navbar/sticky.vue?raw
var sticky_default = "<template>\r\n  <div class=\"border rounded p-3\">\r\n    <p class=\"text-body-secondary\">向下滚动内容区域，再看整体滚回顶部，观察导航栏吸附并随内容一起滚出。</p>\r\n    <div class=\"border rounded overflow-y-auto\" style=\"height: 7rem\">\r\n      <nav class=\"navbar sticky-top bg-body-tertiary\">\r\n        <div class=\"container-fluid\">\r\n          <a class=\"navbar-brand\" href=\"#navbar-sticky\">吸顶导航</a>\r\n          <ul class=\"navbar-nav flex-row gap-2\">\r\n            <li class=\"nav-item\"><a class=\"nav-link active\" aria-current=\"page\" href=\"#navbar-sticky\">文档</a></li>\r\n            <li class=\"nav-item\"><a class=\"nav-link\" href=\"#navbar-sticky\">更新</a></li>\r\n          </ul>\r\n        </div>\r\n      </nav>\r\n      <div class=\"p-3\">\r\n        <p class=\"mb-3\">导航栏从页面顶部滚动至当前内容区顶部时，会贴在滚动容器的上边缘。</p>\r\n        <p class=\"mb-3\">在移动端打开导航菜单后，请先把菜单滚回可见区域，再进行导航操作。</p>\r\n        <p class=\"mb-0\">如果上方有内容被导航栏挡住，可以调整 <code>scroll-padding-top</code> 为锚点预留空间。</p>\r\n      </div>\r\n    </div>\r\n  </div>\r\n</template>\r\n";
// src/docs/components/navbar/text-and-forms.vue?raw
var text_and_forms_default = "<template>\r\n  <div class=\"d-grid gap-3\">\r\n    <nav class=\"navbar bg-body-tertiary\">\r\n      <div class=\"container-fluid align-items-baseline\">\r\n        <span class=\"navbar-brand mb-0 h1\">响应式导航栏</span>\r\n        <span class=\"navbar-text\">当前页面有 3 条未读通知</span>\r\n      </div>\r\n    </nav>\r\n    <nav class=\"navbar bg-body-tertiary\">\r\n      <div class=\"container-fluid flex-wrap gap-2\">\r\n        <span class=\"navbar-text\"> 已同步，<a href=\"#text-and-forms\" class=\"link-primary\">查看记录</a> </span>\r\n        <form class=\"d-flex gap-2\" role=\"search\" @submit.prevent>\r\n          <input class=\"form-control\" type=\"search\" placeholder=\"搜索站点\" aria-label=\"搜索站点\" />\r\n          <button class=\"btn btn-outline-primary text-nowrap\" type=\"submit\">搜索</button>\r\n        </form>\r\n      </div>\r\n    </nav>\r\n  </div>\r\n</template>\r\n";
// src/docs/components/navbar/index.vue
var title = "导航栏";
var description = "使用 Bootstrap 5.3 样式构建响应式导航栏，包含品牌、主题、容器、文本与表单、定位和折叠菜单。";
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
			_push(`<!--[--><article class="docs-content"><h1>${ssrInterpolate(title)}</h1><p class="lead">${ssrInterpolate(description)}</p><div class="docs-callout docs-callout-info"> 当前库没有封装导航栏组件，可以直接使用 <a href="https://bootstrap-zh.cn/docs/5.3/components/navbar/">Bootstrap Navbar</a> 的样式类。本页示例均使用 Vue 模板；响应式折叠菜单使用 <code>v-collapse</code>，下拉菜单使用 <code>BvDropdown</code>，不需要引入 Bootstrap JavaScript。 </div><p>下例的布局与 Bootstrap 官网的基础导航栏对应。窄屏时菜单折叠到菜单按钮中，<code>.navbar-expand-lg</code> 从 <code>992px</code> 起横向展开。</p><h2 id="basic-usage">基础导航栏<a class="anchor-link" href="#basic-usage" aria-label="基础导航栏"></a></h2><p> 使用 <code>.navbar</code> 作为根元素，<code>.navbar-brand</code> 放置品牌，<code>.navbar-nav</code> 与 <code>.nav-link</code> 组织链接，搜索表单随菜单一起折叠。触发器通过 <code>v-collapse</code> 绑定菜单的 ID（不带 <code>#</code>），并用同样的 <code>aria-controls</code> 与 <code>aria-expanded</code> 标识关联和状态。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(basic_usage_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$10, { code: unref(basic_usage_default) }, null, _parent));
			_push(`<h2 id="brand">品牌<a class="anchor-link" href="#brand" aria-label="品牌"></a></h2><p> 品牌区域使用 <code>.navbar-brand</code>，默认会随普通图片自适应高度，可加入图标、文字或 <code>&lt;img&gt;</code>。图标只是装饰时不附加文字说明，避免屏幕阅读器重复朗读。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(brand_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$10, { code: unref(brand_default) }, null, _parent));
			_push(`<h2 id="color-schemes">颜色与主题<a class="anchor-link" href="#color-schemes" aria-label="颜色与主题"></a></h2><p> 使用 <code>.bg-primary</code>、<code>.bg-light</code>、<code>.bg-dark</code> 等背景工具类。深色背景搭配 <code>data-bs-theme=&quot;dark&quot;</code>，使品牌、链接和菜单按钮适配深色主题； <code>.navbar-dark</code> 也可用于兼容旧版主题类。浅色背景保留默认主题。不要只修改背景而忽略文字对比和焦点可见性。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(color_schemes_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$10, { code: unref(color_schemes_default) }, null, _parent));
			_push(`<h2 id="containers">布局容器<a class="anchor-link" href="#containers" aria-label="布局容器"></a></h2><p> 在 <code>.navbar</code> 中放置 <code>.container-fluid</code> 可横向占满可用空间；放置有最大宽度的 <code>.container</code> 可按响应式断点对齐页面内容。不要把两种容器同时当成直接子元素；搜索和导航内容应放在同一个容器中。若导航栏本身不折叠，底部示例不使用 <code>.navbar-expand-*</code>，链接会纵向排列。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(containers_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$10, { code: unref(containers_default) }, null, _parent));
			_push(`<h2 id="text-and-forms">导航文本与表单<a class="anchor-link" href="#text-and-forms" aria-label="导航文本与表单"></a></h2><p> 使用 <code>.navbar-text</code> 放置文字提示，使其与导航链接的间距和对齐方式一致。<code>.align-items-baseline</code> 可使文本和品牌基线对齐；搜索表单使用 <code>.d-flex</code> 将输入框和按钮放在同一行，在窄屏中为表单留出空间。表单提交和链接跳转只作演示。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(text_and_forms_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$10, { code: unref(text_and_forms_default) }, null, _parent));
			_push(`<h2 id="placement">定位<a class="anchor-link" href="#placement" aria-label="定位"></a></h2><p><code>.fixed-top</code> 与 <code>.fixed-bottom</code> 分别将导航栏固定到视口顶部或底部，脱离正常文档流，可能遮挡页面内容，应为主内容预留间距。 <code>.sticky-top</code> 则随正常文档流滚动，到达指定位置后吸附。下例演示固定于底部的导航栏。页面滚动时它始终停留在视口底部，右侧是演示占位元素，不属于菜单。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(placement_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$10, { code: unref(placement_default) }, null, _parent));
			_push(`<h2 id="sticky">吸顶导航栏<a class="anchor-link" href="#sticky" aria-label="吸顶导航栏"></a></h2><p> 为导航栏添加 <code>.sticky-top</code>。下例的滚动区域限制了高度，因此可以观察导航栏在区域内吸附并随内容滚出。使用 <code>position: sticky</code> 时，祖先元素的滚动容器和溢出设置会影响吸附效果；导航栏宽度取其直接容器，可使用 <code>.w-100</code> 或放在占满宽度的容器内。锚点跳转时，可为滚动容器设置 <code>scroll-padding-top</code>，避免标题被吸附的导航栏遮挡。此示例的链接只用于演示，不包含页面内锚点。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(sticky_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$10, { code: unref(sticky_default) }, null, _parent));
			_push(`<h2 id="nav">导航链接、下拉菜单与表单<a class="anchor-link" href="#nav" aria-label="导航链接、下拉菜单与表单"></a></h2><p> 可将 <code>.navbar-nav</code>、<code>.nav-link</code>、<code>.nav-item</code> 与 <code>.navbar-brand</code> 等类搭配，组织常规导航项。链接自身提供导航，下拉菜单不替代主链接。 官网示例的下拉菜单由 Bootstrap JavaScript 提供，下面的下拉菜单改用 <code>BvDropdown</code>。搜索按钮和菜单项仅用于交互演示，不连接真实页面。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(nav_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$10, { code: unref(nav_default) }, null, _parent));
			_push(`<h2 id="offcanvas">抽屉导航<a class="anchor-link" href="#offcanvas" aria-label="抽屉导航"></a></h2><p> 使用 <code>BvOffcanvas</code> 创建右侧导航抽屉，将 <code>offcanvas-class</code> 设置为 <code>offcanvas offcanvas-end</code>，标题通过 <code>title</code> 传入，导航内容放在默认插槽中。点击导航栏的菜单按钮，通过组件实例的 <code>toggle()</code> 方法切换抽屉；抽屉打开后会锁定页面滚动并捕获焦点，可使用关闭按钮、背景遮罩或 <code>Esc</code> 关闭。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$4, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$10, { code: unref(offcanvas_default) }, null, _parent));
			_push(`<h2 id="responsive">响应式断点与常见问题<a class="anchor-link" href="#responsive" aria-label="响应式断点与常见问题"></a></h2><div class="table-responsive"><table class="table"><thead><tr><th>类名</th><th>菜单横向展开的最小视口宽度</th><th>窄于该宽度时</th></tr></thead><tbody><tr><td><code>.navbar-expand-sm</code></td><td><code>576px</code></td><td>使用折叠菜单按钮</td></tr><tr><td><code>.navbar-expand-md</code></td><td><code>768px</code></td><td>使用折叠菜单按钮</td></tr><tr><td><code>.navbar-expand-lg</code></td><td><code>992px</code></td><td>使用折叠菜单按钮</td></tr><tr><td><code>.navbar-expand-xl</code></td><td><code>1200px</code></td><td>使用折叠菜单按钮</td></tr><tr><td><code>.navbar-expand-xxl</code></td><td><code>1400px</code></td><td>使用折叠菜单按钮</td></tr><tr><td><code>.navbar-expand</code></td><td>始终横向展开</td><td>不适用，且隐藏菜单按钮</td></tr></tbody></table></div><ul><li> 在本库中，导航栏的折叠菜单应使用 <code>v-collapse</code>。它只切换高度，不会像 Bootstrap 的 JavaScript 折叠插件那样自动隐藏其他已打开的菜单；需要自动收起其他菜单时，由业务逻辑管理。 </li><li> 折叠菜单中的展开、收起按钮应使用 <code>type=&quot;button&quot;</code> 并设置可辨识的 <code>aria-label</code> 或文本。菜单展开后，在小视口中检查是否还能看到该按钮以及当前获得焦点的菜单项。 </li><li> 导航栏使用主题变量控制链接、悬停和禁用状态，不要覆写全部链接颜色。品牌只是普通链接时，可用 <code>aria-label</code> 为其补充用途，图片提供 <code>alt</code> 文本。使用 <code>aria-current=&quot;page&quot;</code> 标示当前页，禁用链接使用 <code>.disabled</code> 与 <code>aria-disabled=&quot;true&quot;</code>，不要添加会跳转的 <code>href</code>。 </li><li> 固定或吸顶的导航栏不会自动为内容腾出空间。包含多个独立折叠菜单时，请为每个菜单设置不同的 <code>id</code> 并使用对应的 <code>v-collapse</code> 绑定；不要把所有导航面板都绑定到同一个目标。 </li></ul><p> 更多布局和辅助类可参考 <code>Bootstrap Navbar</code> 官方文档的 <a href="https://bootstrap-zh.cn/docs/5.3/components/navbar/#containers">容器</a>与 <a href="https://bootstrap-zh.cn/docs/5.3/helpers/position/">定位工具</a>章节。使用其他原生 Bootstrap 交互插件（如下拉菜单、抽屉、标签页）时，需要按项目情况引入 Bootstrap JavaScript 或在 Vue 中改用对应的组件。 </p>`);
			_push(ssrRenderComponent(_sfc_main$11, null, null, _parent));
			_push(`</article><nav${ssrRenderAttrs(mergeProps({
				class: "docs-toc",
				"aria-label": "本页目录"
			}, ssrGetDirectiveProps(_ctx, _directive_scrollspy)))}><ul><li><a href="#basic-usage">基础导航栏</a></li><li><a href="#brand">品牌</a></li><li><a href="#color-schemes">颜色与主题</a></li><li><a href="#containers">布局容器</a></li><li><a href="#text-and-forms">导航文本与表单</a></li><li><a href="#placement">定位</a></li><li><a href="#sticky">吸顶导航栏</a></li><li><a href="#nav">导航链接、下拉菜单与表单</a></li><li><a href="#offcanvas">抽屉导航</a></li><li><a href="#responsive">响应式断点与常见问题</a></li></ul></nav><!--]-->`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/navbar/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export { _sfc_main as default };
