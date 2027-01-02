import { createVNode, mergeProps, resolveComponent, resolveDirective, unref, useSSRContext, withCtx } from "vue";
import { ssrGetDirectiveProps, ssrInterpolate, ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { c as _plugin_vue_export_helper_default, u as data_default } from "../main.mjs";
import { n as _sfc_main$9, t as _sfc_main$10 } from "./DocsPager-BIdC0rtp.js";
import { useSeoMeta } from "@unhead/vue";
// src/docs/components/button-group/basic-usage.vue
var _sfc_main$8 = {};
function _sfc_ssrRender$7(_ctx, _push, _parent, _attrs) {
	_push(`<div${ssrRenderAttrs(mergeProps({ class: "d-flex gap-3 flex-wrap" }, _attrs))}><div class="btn-group" role="group" aria-label="Basic example"><button type="button" class="btn btn-primary">Left</button><button type="button" class="btn btn-primary">Middle</button><button type="button" class="btn btn-primary">Right</button></div><div class="btn-group"><a href="#" class="btn btn-primary active" aria-current="page">Active link</a><a href="#" class="btn btn-primary">Link</a><a href="#" class="btn btn-primary">Link</a></div></div>`);
}
var _sfc_setup$8 = _sfc_main$8.setup;
_sfc_main$8.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/button-group/basic-usage.vue");
	return _sfc_setup$8 ? _sfc_setup$8(props, ctx) : void 0;
};
var basic_usage_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$8, [["ssrRender", _sfc_ssrRender$7]]);
// src/docs/components/button-group/mixed-styles.vue
var _sfc_main$7 = {};
function _sfc_ssrRender$6(_ctx, _push, _parent, _attrs) {
	_push(`<div${ssrRenderAttrs(mergeProps({
		class: "btn-group",
		role: "group",
		"aria-label": "Basic mixed styles example"
	}, _attrs))}><button type="button" class="btn btn-danger">Left</button><button type="button" class="btn btn-warning">Middle</button><button type="button" class="btn btn-success">Right</button></div>`);
}
var _sfc_setup$7 = _sfc_main$7.setup;
_sfc_main$7.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/button-group/mixed-styles.vue");
	return _sfc_setup$7 ? _sfc_setup$7(props, ctx) : void 0;
};
var mixed_styles_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$7, [["ssrRender", _sfc_ssrRender$6]]);
// src/docs/components/button-group/with-dropdown.vue
var _sfc_main$6 = {};
function _sfc_ssrRender$5(_ctx, _push, _parent, _attrs) {
	const _component_BvDropdown = resolveComponent("BvDropdown");
	_push(`<div${ssrRenderAttrs(mergeProps({
		class: "btn-group",
		role: "group",
		"aria-label": "Button group with nested dropdown"
	}, _attrs))}><button type="button" class="btn btn-primary">1</button><button type="button" class="btn btn-primary">2</button>`);
	_push(ssrRenderComponent(_component_BvDropdown, { "toggle-class": "btn btn-primary dropdown-toggle" }, {
		default: withCtx((_, _push, _parent, _scopeId) => {
			if (_push) _push(`<button type="button" class="dropdown-item"${_scopeId}>Dropdown item</button><button type="button" class="dropdown-item"${_scopeId}>Dropdown item</button>`);
			else return [createVNode("button", {
				type: "button",
				class: "dropdown-item"
			}, "Dropdown item"), createVNode("button", {
				type: "button",
				class: "dropdown-item"
			}, "Dropdown item")];
		}),
		_: 1
	}, _parent));
	_push(`</div>`);
}
var _sfc_setup$6 = _sfc_main$6.setup;
_sfc_main$6.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/button-group/with-dropdown.vue");
	return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
var with_dropdown_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$6, [["ssrRender", _sfc_ssrRender$5]]);
// src/docs/components/button-group/outline-buttons.vue
var _sfc_main$5 = {};
function _sfc_ssrRender$4(_ctx, _push, _parent, _attrs) {
	_push(`<div${ssrRenderAttrs(mergeProps({
		class: "btn-group",
		role: "group",
		"aria-label": "Basic outlined example"
	}, _attrs))}><button type="button" class="btn btn-outline-primary">Left</button><button type="button" class="btn btn-outline-primary">Middle</button><button type="button" class="btn btn-outline-primary">Right</button></div>`);
}
var _sfc_setup$5 = _sfc_main$5.setup;
_sfc_main$5.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/button-group/outline-buttons.vue");
	return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
var outline_buttons_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$5, [["ssrRender", _sfc_ssrRender$4]]);
// src/docs/components/button-group/sizes.vue
var _sfc_main$4 = {};
function _sfc_ssrRender$3(_ctx, _push, _parent, _attrs) {
	_push(`<!--[--><div class="btn-group btn-group-lg" role="group" aria-label="Large button group"><button type="button" class="btn btn-outline-primary">Left</button><button type="button" class="btn btn-outline-primary">Middle</button><button type="button" class="btn btn-outline-primary">Right</button></div><hr class="border-secondary-subtle"><div class="btn-group" role="group" aria-label="Default button group"><button type="button" class="btn btn-outline-primary">Left</button><button type="button" class="btn btn-outline-primary">Middle</button><button type="button" class="btn btn-outline-primary">Right</button></div><hr class="border-secondary-subtle"><div class="btn-group btn-group-sm" role="group" aria-label="Small button group"><button type="button" class="btn btn-outline-primary">Left</button><button type="button" class="btn btn-outline-primary">Middle</button><button type="button" class="btn btn-outline-primary">Right</button></div><!--]-->`);
}
var _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/button-group/sizes.vue");
	return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
var sizes_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$4, [["ssrRender", _sfc_ssrRender$3]]);
// src/docs/components/button-group/toolbar.vue
var _sfc_main$3 = {};
function _sfc_ssrRender$2(_ctx, _push, _parent, _attrs) {
	_push(`<!--[--><div class="btn-toolbar gap-2" role="toolbar" aria-label="Toolbar with button groups"><div class="btn-group" role="group" aria-label="First group"><button type="button" class="btn btn-primary">1</button><button type="button" class="btn btn-primary">2</button><button type="button" class="btn btn-primary">3</button><button type="button" class="btn btn-primary">4</button></div><div class="btn-group" role="group" aria-label="Second group"><button type="button" class="btn btn-secondary">5</button><button type="button" class="btn btn-secondary">6</button><button type="button" class="btn btn-secondary">7</button></div><div class="btn-group" role="group" aria-label="Third group"><button type="button" class="btn btn-info">8</button></div></div><div class="btn-toolbar gap-2 mt-3" role="toolbar" aria-label="Toolbar with button and input groups"><div class="btn-group" role="group" aria-label="Number group"><button type="button" class="btn btn-outline-secondary">1</button><button type="button" class="btn btn-outline-secondary">2</button><button type="button" class="btn btn-outline-secondary">3</button><button type="button" class="btn btn-outline-secondary">4</button></div><div class="input-group"><div class="input-group-text" id="btnGroupAddon">@</div><input type="text" class="form-control" placeholder="Input group example" aria-label="Input group example" aria-describedby="btnGroupAddon"></div></div><!--]-->`);
}
var _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/button-group/toolbar.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var toolbar_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$3, [["ssrRender", _sfc_ssrRender$2]]);
// src/docs/components/button-group/vertical-buttons.vue
var _sfc_main$2 = {};
function _sfc_ssrRender$1(_ctx, _push, _parent, _attrs) {
	_push(`<div${ssrRenderAttrs(mergeProps({
		class: "btn-group-vertical",
		role: "group",
		"aria-label": "Vertical button group"
	}, _attrs))}><button type="button" class="btn btn-primary">Button</button><button type="button" class="btn btn-primary">Button</button><button type="button" class="btn btn-primary">Button</button><button type="button" class="btn btn-primary">Button</button></div>`);
}
var _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/button-group/vertical-buttons.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var vertical_buttons_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$2, [["ssrRender", _sfc_ssrRender$1]]);
// src/docs/components/button-group/vertical-dropdowns.vue
var _sfc_main$1 = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
	const _component_BvDropdown = resolveComponent("BvDropdown");
	_push(`<div${ssrRenderAttrs(mergeProps({
		class: "btn-group-vertical",
		role: "group",
		"aria-label": "Vertical button group with dropdowns"
	}, _attrs))}>`);
	_push(ssrRenderComponent(_component_BvDropdown, { "toggle-class": "btn btn-primary dropdown-toggle rounded-bottom-0" }, {
		default: withCtx((_, _push, _parent, _scopeId) => {
			if (_push) _push(`<button type="button" class="dropdown-item"${_scopeId}>Dropdown item</button><button type="button" class="dropdown-item"${_scopeId}>Dropdown item</button>`);
			else return [createVNode("button", {
				type: "button",
				class: "dropdown-item"
			}, "Dropdown item"), createVNode("button", {
				type: "button",
				class: "dropdown-item"
			}, "Dropdown item")];
		}),
		_: 1
	}, _parent));
	_push(`<button type="button" class="btn btn-primary">Button</button><button type="button" class="btn btn-primary">Button</button>`);
	_push(ssrRenderComponent(_component_BvDropdown, {
		"toggle-class": "btn btn-primary dropdown-toggle rounded-bottom-0",
		placement: "left-start"
	}, {
		default: withCtx((_, _push, _parent, _scopeId) => {
			if (_push) _push(`<button type="button" class="dropdown-item"${_scopeId}>Dropdown item</button><button type="button" class="dropdown-item"${_scopeId}>Dropdown item</button>`);
			else return [createVNode("button", {
				type: "button",
				class: "dropdown-item"
			}, "Dropdown item"), createVNode("button", {
				type: "button",
				class: "dropdown-item"
			}, "Dropdown item")];
		}),
		_: 1
	}, _parent));
	_push(ssrRenderComponent(_component_BvDropdown, {
		"toggle-class": "btn btn-primary dropdown-toggle rounded-bottom-0",
		placement: "right-start"
	}, {
		default: withCtx((_, _push, _parent, _scopeId) => {
			if (_push) _push(`<button type="button" class="dropdown-item"${_scopeId}>Dropdown item</button><button type="button" class="dropdown-item"${_scopeId}>Dropdown item</button>`);
			else return [createVNode("button", {
				type: "button",
				class: "dropdown-item"
			}, "Dropdown item"), createVNode("button", {
				type: "button",
				class: "dropdown-item"
			}, "Dropdown item")];
		}),
		_: 1
	}, _parent));
	_push(ssrRenderComponent(_component_BvDropdown, {
		"toggle-class": "btn btn-primary dropdown-toggle",
		placement: "top-start"
	}, {
		default: withCtx((_, _push, _parent, _scopeId) => {
			if (_push) _push(`<button type="button" class="dropdown-item"${_scopeId}>Dropdown item</button><button type="button" class="dropdown-item"${_scopeId}>Dropdown item</button>`);
			else return [createVNode("button", {
				type: "button",
				class: "dropdown-item"
			}, "Dropdown item"), createVNode("button", {
				type: "button",
				class: "dropdown-item"
			}, "Dropdown item")];
		}),
		_: 1
	}, _parent));
	_push(`</div>`);
}
var _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/button-group/vertical-dropdowns.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var vertical_dropdowns_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$1, [["ssrRender", _sfc_ssrRender]]);
// src/docs/components/button-group/basic-usage.vue?raw
var basic_usage_default = "<template>\r\n  <div class=\"d-flex gap-3 flex-wrap\">\r\n    <div class=\"btn-group\" role=\"group\" aria-label=\"Basic example\">\r\n      <button type=\"button\" class=\"btn btn-primary\">Left</button>\r\n      <button type=\"button\" class=\"btn btn-primary\">Middle</button>\r\n      <button type=\"button\" class=\"btn btn-primary\">Right</button>\r\n    </div>\r\n    <div class=\"btn-group\">\r\n      <a href=\"#\" class=\"btn btn-primary active\" aria-current=\"page\">Active link</a>\r\n      <a href=\"#\" class=\"btn btn-primary\">Link</a>\r\n      <a href=\"#\" class=\"btn btn-primary\">Link</a>\r\n    </div>\r\n  </div>\r\n</template>\r\n";
// src/docs/components/button-group/mixed-styles.vue?raw
var mixed_styles_default = "<template>\r\n  <div class=\"btn-group\" role=\"group\" aria-label=\"Basic mixed styles example\">\r\n    <button type=\"button\" class=\"btn btn-danger\">Left</button>\r\n    <button type=\"button\" class=\"btn btn-warning\">Middle</button>\r\n    <button type=\"button\" class=\"btn btn-success\">Right</button>\r\n  </div>\r\n</template>\r\n";
// src/docs/components/button-group/with-dropdown.vue?raw
var with_dropdown_default = "<template>\r\n  <div class=\"btn-group\" role=\"group\" aria-label=\"Button group with nested dropdown\">\r\n    <button type=\"button\" class=\"btn btn-primary\">1</button>\r\n    <button type=\"button\" class=\"btn btn-primary\">2</button>\r\n\r\n    <BvDropdown toggle-class=\"btn btn-primary dropdown-toggle\">\r\n      <button type=\"button\" class=\"dropdown-item\">Dropdown item</button>\r\n      <button type=\"button\" class=\"dropdown-item\">Dropdown item</button>\r\n    </BvDropdown>\r\n  </div>\r\n</template>\r\n";
// src/docs/components/button-group/outline-buttons.vue?raw
var outline_buttons_default = "<template>\r\n  <div class=\"btn-group\" role=\"group\" aria-label=\"Basic outlined example\">\r\n    <button type=\"button\" class=\"btn btn-outline-primary\">Left</button>\r\n    <button type=\"button\" class=\"btn btn-outline-primary\">Middle</button>\r\n    <button type=\"button\" class=\"btn btn-outline-primary\">Right</button>\r\n  </div>\r\n</template>\r\n";
// src/docs/components/button-group/sizes.vue?raw
var sizes_default = "<template>\r\n  <div class=\"btn-group btn-group-lg\" role=\"group\" aria-label=\"Large button group\">\r\n    <button type=\"button\" class=\"btn btn-outline-primary\">Left</button>\r\n    <button type=\"button\" class=\"btn btn-outline-primary\">Middle</button>\r\n    <button type=\"button\" class=\"btn btn-outline-primary\">Right</button>\r\n  </div>\r\n  <hr class=\"border-secondary-subtle\" />\r\n  <div class=\"btn-group\" role=\"group\" aria-label=\"Default button group\">\r\n    <button type=\"button\" class=\"btn btn-outline-primary\">Left</button>\r\n    <button type=\"button\" class=\"btn btn-outline-primary\">Middle</button>\r\n    <button type=\"button\" class=\"btn btn-outline-primary\">Right</button>\r\n  </div>\r\n  <hr class=\"border-secondary-subtle\" />\r\n  <div class=\"btn-group btn-group-sm\" role=\"group\" aria-label=\"Small button group\">\r\n    <button type=\"button\" class=\"btn btn-outline-primary\">Left</button>\r\n    <button type=\"button\" class=\"btn btn-outline-primary\">Middle</button>\r\n    <button type=\"button\" class=\"btn btn-outline-primary\">Right</button>\r\n  </div>\r\n</template>\r\n";
// src/docs/components/button-group/toolbar.vue?raw
var toolbar_default = "<template>\r\n  <div class=\"btn-toolbar gap-2\" role=\"toolbar\" aria-label=\"Toolbar with button groups\">\r\n    <div class=\"btn-group\" role=\"group\" aria-label=\"First group\">\r\n      <button type=\"button\" class=\"btn btn-primary\">1</button>\r\n      <button type=\"button\" class=\"btn btn-primary\">2</button>\r\n      <button type=\"button\" class=\"btn btn-primary\">3</button>\r\n      <button type=\"button\" class=\"btn btn-primary\">4</button>\r\n    </div>\r\n    <div class=\"btn-group\" role=\"group\" aria-label=\"Second group\">\r\n      <button type=\"button\" class=\"btn btn-secondary\">5</button>\r\n      <button type=\"button\" class=\"btn btn-secondary\">6</button>\r\n      <button type=\"button\" class=\"btn btn-secondary\">7</button>\r\n    </div>\r\n    <div class=\"btn-group\" role=\"group\" aria-label=\"Third group\">\r\n      <button type=\"button\" class=\"btn btn-info\">8</button>\r\n    </div>\r\n  </div>\r\n  <div class=\"btn-toolbar gap-2 mt-3\" role=\"toolbar\" aria-label=\"Toolbar with button and input groups\">\r\n    <div class=\"btn-group\" role=\"group\" aria-label=\"Number group\">\r\n      <button type=\"button\" class=\"btn btn-outline-secondary\">1</button>\r\n      <button type=\"button\" class=\"btn btn-outline-secondary\">2</button>\r\n      <button type=\"button\" class=\"btn btn-outline-secondary\">3</button>\r\n      <button type=\"button\" class=\"btn btn-outline-secondary\">4</button>\r\n    </div>\r\n    <div class=\"input-group\">\r\n      <div class=\"input-group-text\" id=\"btnGroupAddon\">@</div>\r\n      <input type=\"text\" class=\"form-control\" placeholder=\"Input group example\" aria-label=\"Input group example\" aria-describedby=\"btnGroupAddon\" />\r\n    </div>\r\n  </div>\r\n</template>\r\n";
// src/docs/components/button-group/vertical-buttons.vue?raw
var vertical_buttons_default = "<template>\r\n  <div class=\"btn-group-vertical\" role=\"group\" aria-label=\"Vertical button group\">\r\n    <button type=\"button\" class=\"btn btn-primary\">Button</button>\r\n    <button type=\"button\" class=\"btn btn-primary\">Button</button>\r\n    <button type=\"button\" class=\"btn btn-primary\">Button</button>\r\n    <button type=\"button\" class=\"btn btn-primary\">Button</button>\r\n  </div>\r\n</template>\r\n";
// src/docs/components/button-group/vertical-dropdowns.vue?raw
var vertical_dropdowns_default = "<template>\r\n  <div class=\"btn-group-vertical\" role=\"group\" aria-label=\"Vertical button group with dropdowns\">\r\n    <BvDropdown toggle-class=\"btn btn-primary dropdown-toggle rounded-bottom-0\">\r\n      <button type=\"button\" class=\"dropdown-item\">Dropdown item</button>\r\n      <button type=\"button\" class=\"dropdown-item\">Dropdown item</button>\r\n    </BvDropdown>\r\n    <button type=\"button\" class=\"btn btn-primary\">Button</button>\r\n    <button type=\"button\" class=\"btn btn-primary\">Button</button>\r\n    <BvDropdown toggle-class=\"btn btn-primary dropdown-toggle rounded-bottom-0\" placement=\"left-start\">\r\n      <button type=\"button\" class=\"dropdown-item\">Dropdown item</button>\r\n      <button type=\"button\" class=\"dropdown-item\">Dropdown item</button>\r\n    </BvDropdown>\r\n    <BvDropdown toggle-class=\"btn btn-primary dropdown-toggle rounded-bottom-0\" placement=\"right-start\">\r\n      <button type=\"button\" class=\"dropdown-item\">Dropdown item</button>\r\n      <button type=\"button\" class=\"dropdown-item\">Dropdown item</button>\r\n    </BvDropdown>\r\n    <BvDropdown toggle-class=\"btn btn-primary dropdown-toggle\" placement=\"top-start\">\r\n      <button type=\"button\" class=\"dropdown-item\">Dropdown item</button>\r\n      <button type=\"button\" class=\"dropdown-item\">Dropdown item</button>\r\n    </BvDropdown>\r\n  </div>\r\n</template>\r\n";
// src/docs/components/button-group/index.vue
var title = "按钮组";
var description = "将一系列按钮、链接或下拉菜单组合在同一行中，或将它们垂直堆叠成一列。";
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
			_push(`<!--[--><article class="docs-content"><h1>${ssrInterpolate(title)}</h1><p class="lead">${ssrInterpolate(description)}</p><div class="docs-callout docs-callout-info"> 按钮组使用 <a href="https://bootstrap-zh.cn/docs/5.3/components/button-group/">Bootstrap Button group</a> 样式，本组件库未对其提供额外的 Vue 封装。 带下拉菜单的按钮组示例使用 <code>BvDropdown</code> 渲染可交互菜单，其余示例为使用 Bootstrap 类名的 HTML，可直接放入 Vue 模板。 <code>BvDropdown</code> 不依赖 Bootstrap JavaScript，相关用法可查阅 <a href="/docs/components/dropdown">下拉菜单文档</a>。 </div><h2 id="basic-usage">基本用法<a class="anchor-link" href="#basic-usage" aria-label="基本用法"></a></h2><p> 使用 <code>.btn-group</code> 将一组按钮放在一起。它们会并排显示，相邻按钮自动重叠边框，并只保留整组外侧的圆角。 为外层添加 <code>role=&quot;group&quot;</code> 和 <code>aria-label</code> 描述这一组操作。也可以将 <code>&lt;a&gt;</code> 链接放入组中：当前链接可使用 <code>.active</code> 和 <code>aria-current=&quot;page&quot;</code> 标记。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(basic_usage_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$9, { code: unref(basic_usage_default) }, null, _parent));
			_push(`<h2 id="mixed-styles">混合样式<a class="anchor-link" href="#mixed-styles" aria-label="混合样式"></a></h2><p>组内按钮可以使用不同的颜色变体，例如将危险、警告和成功操作放在同一组中。</p><div class="docs-example">`);
			_push(ssrRenderComponent(mixed_styles_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$9, { code: unref(mixed_styles_default) }, null, _parent));
			_push(`<h2 id="outline-buttons">轮廓样式<a class="anchor-link" href="#outline-buttons" aria-label="轮廓样式"></a></h2><p>为组内按钮使用 <code>.btn-outline-*</code>，即可获得轮廓外观。按钮组的边框合并规则同样适用于轮廓按钮和链接。</p><div class="docs-example">`);
			_push(ssrRenderComponent(outline_buttons_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$9, { code: unref(outline_buttons_default) }, null, _parent));
			_push(`<h2 id="toolbar">按钮工具栏<a class="anchor-link" href="#toolbar" aria-label="按钮工具栏"></a></h2><p> 将多个 <code>.btn-group</code> 放入带 <code>.btn-toolbar</code> 的容器，可组织成工具栏。工具栏会换行显示，本例使用 <code>.gap-2</code> 控制组间距。按钮组也可以与输入框组合使用；输入框使用 <code>aria-label</code> 描述用途，并通过 <code>aria-describedby</code> 关联作为前缀的 <code>@</code> 文本。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(toolbar_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$9, { code: unref(toolbar_default) }, null, _parent));
			_push(`<h2 id="sizes">尺寸<a class="anchor-link" href="#sizes" aria-label="尺寸"></a></h2><p> 在按钮组容器上使用 <code>.btn-group-lg</code> 或 <code>.btn-group-sm</code>，可统一调整组内所有按钮的尺寸。 尺寸类加在按钮组上，而不是逐个加在按钮上，这样按钮的圆角和间距也能保持一致。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(sizes_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$9, { code: unref(sizes_default) }, null, _parent));
			_push(`<h2 id="with-dropdown">带下拉菜单的按钮组<a class="anchor-link" href="#with-dropdown" aria-label="带下拉菜单的按钮组"></a></h2><p> 为按钮组设置带唯一描述的 <code>aria-label</code>，说明这一组操作。可以在组内使用 <code>BvDropdown</code> 添加带下拉菜单的按钮，通过 <code>toggle-class</code> 设置主按钮的颜色和合并圆角，通过 <code>menu-class</code> 和菜单项上的 <code>.rounded</code> 保留 Bootstrap 的菜单内边距与圆角效果。 <code>BvDropdown</code> 会自动处理菜单的定位、开关和关闭行为，也可点击菜单项、按 <code>Esc</code> 或点击外部区域进行验证。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(with_dropdown_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$9, { code: unref(with_dropdown_default) }, null, _parent));
			_push(`<h2 id="vertical-variation">垂直排列<a class="anchor-link" href="#vertical-variation" aria-label="垂直排列"></a></h2><h3 id="vertical-buttons">垂直按钮组<a class="anchor-link" href="#vertical-buttons" aria-label="垂直按钮组"></a></h3><p>将容器从 <code>.btn-group</code> 改为 <code>.btn-group-vertical</code>，按钮会纵向堆叠。</p><div class="docs-example">`);
			_push(ssrRenderComponent(vertical_buttons_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$9, { code: unref(vertical_buttons_default) }, null, _parent));
			_push(`<h3 id="vertical-dropdowns">带下拉菜单的垂直按钮组<a class="anchor-link" href="#vertical-dropdowns" aria-label="带下拉菜单的垂直按钮组"></a></h3><p> 垂直按钮组中可以混合普通按钮和 <code>BvDropdown</code>。通过 <code>toggle-class</code> 统一按钮颜色，并使用 <code>placement</code> 设置菜单方向：不设置时默认在下方，<code>left-start</code> 和 <code>right-start</code> 分别从按钮左侧和右侧的上边缘展开， <code>top-start</code> 则在上方展开。这些方向均支持点击或键盘开关菜单。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(vertical_dropdowns_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$9, { code: unref(vertical_dropdowns_default) }, null, _parent));
			_push(`<h2 id="api">样式参考<a class="anchor-link" href="#api" aria-label="样式参考"></a></h2><div class="table-responsive"><table class="table"><thead><tr><th>类名</th><th>说明</th></tr></thead><tbody><tr><td><code>.btn-group</code></td><td>将按钮横向排列，合并相邻边框，并保留组外侧圆角。</td></tr><tr><td><code>.btn-group-lg</code>、<code>.btn-group-sm</code></td><td>设置按钮组的大号或小号尺寸。</td></tr><tr><td><code>.btn-group-vertical</code></td><td>将按钮组改为垂直排列，并纵向合并相邻边框。</td></tr><tr><td><code>.btn-toolbar</code></td><td>用弹性布局组织多个按钮组和输入组，可配合间距工具类。</td></tr><tr><td><code>.dropdown-toggle</code>、<code>.dropdown-item</code></td><td>为 <code>BvDropdown</code> 的触发按钮添加箭头并设置外观，为菜单项设置滚动项样式。</td></tr></tbody></table></div><p> 更多样式和用法请阅读 <a href="https://bootstrap-zh.cn/docs/5.3/components/button-group/">Bootstrap Button group 官方文档</a>。 </p>`);
			_push(ssrRenderComponent(_sfc_main$10, null, null, _parent));
			_push(`</article><nav${ssrRenderAttrs(mergeProps({
				class: "docs-toc",
				"aria-label": "本页目录"
			}, ssrGetDirectiveProps(_ctx, _directive_scrollspy)))}><ul><li><a href="#basic-usage">基本用法</a></li><li><a href="#mixed-styles">混合样式</a></li><li><a href="#outline-buttons">轮廓样式</a></li><li><a href="#toolbar">按钮工具栏</a></li><li><a href="#sizes">尺寸</a></li><li><a href="#with-dropdown">带下拉菜单的按钮组</a></li><li><a href="#vertical-variation">垂直排列</a><ul><li><a href="#vertical-buttons">垂直按钮组</a></li><li><a href="#vertical-dropdowns">带下拉菜单的垂直按钮组</a></li></ul></li><li><a href="#api">样式参考</a></li></ul></nav><!--]-->`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/button-group/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export { _sfc_main as default };
