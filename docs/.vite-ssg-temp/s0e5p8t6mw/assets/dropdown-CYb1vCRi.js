import { createTextVNode, createVNode, mergeProps, resolveComponent, resolveDirective, unref, useSSRContext, withCtx, withModifiers } from "vue";
import { ssrGetDirectiveProps, ssrInterpolate, ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { c as _plugin_vue_export_helper_default, u as data_default } from "../main.mjs";
import { n as _sfc_main$5, t as _sfc_main$6 } from "./DocsPager-BIdC0rtp.js";
import { useSeoMeta } from "@unhead/vue";
// src/docs/components/dropdown/auto-close.vue
var _sfc_main$4 = {};
function _sfc_ssrRender$3(_ctx, _push, _parent, _attrs) {
	const _component_BvDropdown = resolveComponent("BvDropdown");
	_push(ssrRenderComponent(_component_BvDropdown, mergeProps({ "auto-close": false }, _attrs), {
		toggle: withCtx((_, _push, _parent, _scopeId) => {
			if (_push) _push(`点击菜单项保持展开`);
			else return [createTextVNode("点击菜单项保持展开")];
		}),
		default: withCtx((_, _push, _parent, _scopeId) => {
			if (_push) _push(`<button type="button" class="dropdown-item"${_scopeId}>Action</button><button type="button" class="dropdown-item"${_scopeId}>Another action</button><hr class="dropdown-divider"${_scopeId}><button type="button" class="dropdown-item"${_scopeId}>Something else here</button>`);
			else return [
				createVNode("button", {
					type: "button",
					class: "dropdown-item"
				}, "Action"),
				createVNode("button", {
					type: "button",
					class: "dropdown-item"
				}, "Another action"),
				createVNode("hr", { class: "dropdown-divider" }),
				createVNode("button", {
					type: "button",
					class: "dropdown-item"
				}, "Something else here")
			];
		}),
		_: 1
	}, _parent));
}
var _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/dropdown/auto-close.vue");
	return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
var auto_close_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$4, [["ssrRender", _sfc_ssrRender$3]]);
// src/docs/components/dropdown/basic-usage.vue
var _sfc_main$3 = {};
function _sfc_ssrRender$2(_ctx, _push, _parent, _attrs) {
	const _component_BvDropdown = resolveComponent("BvDropdown");
	_push(ssrRenderComponent(_component_BvDropdown, mergeProps({ placement: "bottom-start" }, _attrs), {
		toggle: withCtx((_, _push, _parent, _scopeId) => {
			if (_push) _push(`Dropdown button`);
			else return [createTextVNode("Dropdown button")];
		}),
		default: withCtx((_, _push, _parent, _scopeId) => {
			if (_push) _push(`<a class="dropdown-item" href="#"${_scopeId}>Action</a><a class="dropdown-item" href="#"${_scopeId}>Another action</a><hr class="dropdown-divider"${_scopeId}><button type="button" class="dropdown-item"${_scopeId}>Something else here</button>`);
			else return [
				createVNode("a", {
					class: "dropdown-item",
					href: "#",
					onClick: withModifiers(() => {}, ["prevent"])
				}, "Action", 8, ["onClick"]),
				createVNode("a", {
					class: "dropdown-item",
					href: "#",
					onClick: withModifiers(() => {}, ["prevent"])
				}, "Another action", 8, ["onClick"]),
				createVNode("hr", { class: "dropdown-divider" }),
				createVNode("button", {
					type: "button",
					class: "dropdown-item"
				}, "Something else here")
			];
		}),
		_: 1
	}, _parent));
}
var _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/dropdown/basic-usage.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var basic_usage_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$3, [["ssrRender", _sfc_ssrRender$2]]);
// src/docs/components/dropdown/customization.vue
var _sfc_main$2 = {};
function _sfc_ssrRender$1(_ctx, _push, _parent, _attrs) {
	const _component_BvDropdown = resolveComponent("BvDropdown");
	_push(`<div${ssrRenderAttrs(mergeProps({ class: "d-flex flex-wrap gap-5" }, _attrs))}>`);
	_push(ssrRenderComponent(_component_BvDropdown, {
		"toggle-class": "btn btn-success dropdown-toggle",
		"menu-class": ["dropdown-menu-dark", "border-success"]
	}, {
		toggle: withCtx((_, _push, _parent, _scopeId) => {
			if (_push) _push(`<span${_scopeId}>菜单样式</span>`);
			else return [createVNode("span", null, "菜单样式")];
		}),
		default: withCtx((_, _push, _parent, _scopeId) => {
			if (_push) _push(`<button type="button" class="dropdown-item"${_scopeId}>Action</button><button type="button" class="dropdown-item text-success"${_scopeId}>Another action</button><hr class="dropdown-divider"${_scopeId}><button type="button" class="dropdown-item" disabled${_scopeId}>Disabled action</button>`);
			else return [
				createVNode("button", {
					type: "button",
					class: "dropdown-item"
				}, "Action"),
				createVNode("button", {
					type: "button",
					class: "dropdown-item text-success"
				}, "Another action"),
				createVNode("hr", { class: "dropdown-divider" }),
				createVNode("button", {
					type: "button",
					class: "dropdown-item",
					disabled: ""
				}, "Disabled action")
			];
		}),
		_: 1
	}, _parent));
	_push(ssrRenderComponent(_component_BvDropdown, { "toggle-class": "btn btn-link" }, {
		toggle: withCtx((_, _push, _parent, _scopeId) => {
			if (_push) _push(`链接按钮`);
			else return [createTextVNode("链接按钮")];
		}),
		default: withCtx((_, _push, _parent, _scopeId) => {
			if (_push) _push(`<button type="button" class="dropdown-item"${_scopeId}>Action</button><button type="button" class="dropdown-item"${_scopeId}>Another action</button>`);
			else return [createVNode("button", {
				type: "button",
				class: "dropdown-item"
			}, "Action"), createVNode("button", {
				type: "button",
				class: "dropdown-item"
			}, "Another action")];
		}),
		_: 1
	}, _parent));
	_push(ssrRenderComponent(_component_BvDropdown, {
		disabled: "",
		"toggle-class": "btn btn-outline-secondary dropdown-toggle"
	}, {
		toggle: withCtx((_, _push, _parent, _scopeId) => {
			if (_push) _push(`禁用按钮`);
			else return [createTextVNode("禁用按钮")];
		}),
		default: withCtx((_, _push, _parent, _scopeId) => {
			if (_push) _push(`<button type="button" class="dropdown-item"${_scopeId}>Action</button>`);
			else return [createVNode("button", {
				type: "button",
				class: "dropdown-item"
			}, "Action")];
		}),
		_: 1
	}, _parent));
	_push(`</div>`);
}
var _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/dropdown/customization.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var customization_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$2, [["ssrRender", _sfc_ssrRender$1]]);
// src/docs/components/dropdown/placement.vue
var _sfc_main$1 = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
	const _component_BvDropdown = resolveComponent("BvDropdown");
	_push(`<div${ssrRenderAttrs(mergeProps({ class: "d-flex justify-content-around align-items-center flex-wrap gap-4" }, _attrs))}><div class="dropdown">`);
	_push(ssrRenderComponent(_component_BvDropdown, {
		placement: "top-start",
		offset: 8
	}, {
		toggle: withCtx((_, _push, _parent, _scopeId) => {
			if (_push) _push(`Top start · 8px`);
			else return [createTextVNode("Top start · 8px")];
		}),
		default: withCtx((_, _push, _parent, _scopeId) => {
			if (_push) _push(`<button type="button" class="dropdown-item"${_scopeId}>Action</button><button type="button" class="dropdown-item"${_scopeId}>Another action</button>`);
			else return [createVNode("button", {
				type: "button",
				class: "dropdown-item"
			}, "Action"), createVNode("button", {
				type: "button",
				class: "dropdown-item"
			}, "Another action")];
		}),
		_: 1
	}, _parent));
	_push(`</div><div class="dropdown">`);
	_push(ssrRenderComponent(_component_BvDropdown, { "toggle-class": "btn btn-primary dropdown-toggle" }, {
		toggle: withCtx((_, _push, _parent, _scopeId) => {
			if (_push) _push(`Bottom start`);
			else return [createTextVNode("Bottom start")];
		}),
		default: withCtx((_, _push, _parent, _scopeId) => {
			if (_push) _push(`<button type="button" class="dropdown-item"${_scopeId}>Action</button><button type="button" class="dropdown-item"${_scopeId}>Another action</button>`);
			else return [createVNode("button", {
				type: "button",
				class: "dropdown-item"
			}, "Action"), createVNode("button", {
				type: "button",
				class: "dropdown-item"
			}, "Another action")];
		}),
		_: 1
	}, _parent));
	_push(`</div><div class="dropdown">`);
	_push(ssrRenderComponent(_component_BvDropdown, {
		placement: "bottom-end",
		"toggle-class": "btn btn-outline-primary"
	}, {
		toggle: withCtx((_, _push, _parent, _scopeId) => {
			if (_push) _push(`Bottom end · 图标`);
			else return [createTextVNode("Bottom end · 图标")];
		}),
		default: withCtx((_, _push, _parent, _scopeId) => {
			if (_push) _push(`<button type="button" class="dropdown-item"${_scopeId}>Action</button><button type="button" class="dropdown-item"${_scopeId}>Another action</button>`);
			else return [createVNode("button", {
				type: "button",
				class: "dropdown-item"
			}, "Action"), createVNode("button", {
				type: "button",
				class: "dropdown-item"
			}, "Another action")];
		}),
		_: 1
	}, _parent));
	_push(`</div></div>`);
}
var _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/dropdown/placement.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var placement_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$1, [["ssrRender", _sfc_ssrRender]]);
// src/docs/components/dropdown/auto-close.vue?raw
var auto_close_default = "<template>\r\n  <BvDropdown :auto-close=\"false\">\r\n    <template #toggle>点击菜单项保持展开</template>\r\n    <button type=\"button\" class=\"dropdown-item\">Action</button>\r\n    <button type=\"button\" class=\"dropdown-item\">Another action</button>\r\n    <hr class=\"dropdown-divider\" />\r\n    <button type=\"button\" class=\"dropdown-item\">Something else here</button>\r\n  </BvDropdown>\r\n</template>\r\n";
// src/docs/components/dropdown/basic-usage.vue?raw
var basic_usage_default = "<template>\r\n  <BvDropdown placement=\"bottom-start\">\r\n    <template #toggle>Dropdown button</template>\r\n    <a class=\"dropdown-item\" href=\"#\" @click.prevent>Action</a>\r\n    <a class=\"dropdown-item\" href=\"#\" @click.prevent>Another action</a>\r\n    <hr class=\"dropdown-divider\" />\r\n    <button type=\"button\" class=\"dropdown-item\">Something else here</button>\r\n  </BvDropdown>\r\n</template>\r\n";
// src/docs/components/dropdown/customization.vue?raw
var customization_default = "<template>\r\n  <div class=\"d-flex flex-wrap gap-5\">\r\n    <BvDropdown toggle-class=\"btn btn-success dropdown-toggle\" :menu-class=\"['dropdown-menu-dark', 'border-success']\">\r\n      <template #toggle>\r\n        <span>菜单样式</span>\r\n      </template>\r\n      <button type=\"button\" class=\"dropdown-item\">Action</button>\r\n      <button type=\"button\" class=\"dropdown-item text-success\">Another action</button>\r\n      <hr class=\"dropdown-divider\" />\r\n      <button type=\"button\" class=\"dropdown-item\" disabled>Disabled action</button>\r\n    </BvDropdown>\r\n    <BvDropdown toggle-class=\"btn btn-link\">\r\n      <template #toggle>链接按钮</template>\r\n      <button type=\"button\" class=\"dropdown-item\">Action</button>\r\n      <button type=\"button\" class=\"dropdown-item\">Another action</button>\r\n    </BvDropdown>\r\n    <BvDropdown disabled toggle-class=\"btn btn-outline-secondary dropdown-toggle\">\r\n      <template #toggle>禁用按钮</template>\r\n      <button type=\"button\" class=\"dropdown-item\">Action</button>\r\n    </BvDropdown>\r\n  </div>\r\n</template>\r\n";
// src/docs/components/dropdown/placement.vue?raw
var placement_default = "<template>\r\n  <div class=\"d-flex justify-content-around align-items-center flex-wrap gap-4\">\r\n    <div class=\"dropdown\">\r\n      <BvDropdown placement=\"top-start\" :offset=\"8\">\r\n        <template #toggle>Top start · 8px</template>\r\n        <button type=\"button\" class=\"dropdown-item\">Action</button>\r\n        <button type=\"button\" class=\"dropdown-item\">Another action</button>\r\n      </BvDropdown>\r\n    </div>\r\n    <div class=\"dropdown\">\r\n      <BvDropdown toggle-class=\"btn btn-primary dropdown-toggle\">\r\n        <template #toggle>Bottom start</template>\r\n        <button type=\"button\" class=\"dropdown-item\">Action</button>\r\n        <button type=\"button\" class=\"dropdown-item\">Another action</button>\r\n      </BvDropdown>\r\n    </div>\r\n    <div class=\"dropdown\">\r\n      <BvDropdown placement=\"bottom-end\" toggle-class=\"btn btn-outline-primary\">\r\n        <template #toggle>Bottom end · 图标</template>\r\n        <button type=\"button\" class=\"dropdown-item\">Action</button>\r\n        <button type=\"button\" class=\"dropdown-item\">Another action</button>\r\n      </BvDropdown>\r\n    </div>\r\n  </div>\r\n</template>\r\n";
// src/docs/components/dropdown/index.vue
var title = "下拉菜单";
var description = "使用 Floating UI 定位的 Vue 下拉菜单展示操作与链接，支持自动关闭和键盘导航。";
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
			_push(`<!--[--><article class="docs-content"><h1>${ssrInterpolate(title)}</h1><p class="lead">${ssrInterpolate(description)}</p><div class="docs-callout docs-callout-info"><code>BvDropdown</code> 使用 <a href="https://bootstrap-zh.cn/docs/5.3/components/dropdowns/">Bootstrap Dropdown</a> 样式，并通过 Floating UI 定位菜单，无需 Bootstrap JavaScript。 以下展示组件的常用用法；菜单使用 <code>.dropdown-item</code>、<code>.dropdown-divider</code> 等 Bootstrap 类名。 </div><h2 id="basic-usage">基本用法<a class="anchor-link" href="#basic-usage" aria-label="基本用法"></a></h2><p> 默认渲染一个带有箭头和 <code>btn btn-secondary dropdown-toggle</code> 类名的触发按钮，并显示文字 <code>Dropdown</code>。该按钮没有额外的外层容器，可放入自己的布局中；多次使用会各自维护开关状态。可使用 <code>#toggle</code> 插槽自定义文字或图标；默认插槽用于菜单项，支持链接、按钮和分隔线。下例中的链接通过 <code>@click.prevent</code> 阻止跳转，仅作演示。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(basic_usage_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$5, { code: unref(basic_usage_default) }, null, _parent));
			_push(`<h2 id="global-placement">定位<a class="anchor-link" href="#global-placement" aria-label="定位"></a></h2><p><code>placement</code> 设置首选展开方向，默认 <code>bottom-start</code>，即菜单左边缘对齐按钮左边缘并在下方显示。支持 <code>top</code>、<code>bottom</code>、<code>left</code>、<code>right</code> 及它们各自的 <code>-start</code>、<code>-end</code> 变体，共 12 个值。 菜单使用固定定位，会自动避开视口中超出边缘的位置，空间不足时也会翻转方向；<code>offset</code> 设置菜单与触发按钮之间的距离，默认 <code>4</code>。 </p><p> 下例使用带 <code>.dropdown</code> 的独立容器控制演示位置，该容器只提供留白，并不是组件的包装层。菜单会传送到 <code>&lt;body&gt;</code> 下，并使用浮层定位，通常不受父元素 <code>overflow</code> 或层叠上下文影响；菜单显示期间，组件也会随滚动或布局变化更新位置。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(placement_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$5, { code: unref(placement_default) }, null, _parent));
			_push(`<h2 id="customization">按钮与菜单样式<a class="anchor-link" href="#customization" aria-label="自定义样式"></a></h2><p> 使用 <code>toggle-class</code> 替换触发按钮的类名，使用 <code>menu-class</code> 向菜单追加类名、数组或对象。更换颜色时保留 <code>.dropdown-toggle</code>；使用 <code>.btn-link</code> 时仍保留箭头。菜单的默认类名已带内边距和圆角，只有重新设置这些样式时才需额外调整菜单及菜单项的类名。 禁用按钮使用 <code>disabled</code> 属性。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(customization_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$5, { code: unref(customization_default) }, null, _parent));
			_push(`<h2 id="auto-close">关闭行为<a class="anchor-link" href="#auto-close" aria-label="关闭行为"></a></h2><p><code>auto-close</code> 控制点击外部或菜单内部时的关闭行为。默认 <code>true</code>：点击菜单、在外部按下指针或将焦点移到外部时关闭。 <code>&#39;outside&#39;</code> 仅响应外部操作，<code>&#39;inside&#39;</code> 仅响应菜单内部的点击，<code>false</code> 关闭这两类自动关闭。 </p><p> 在 <code>false</code> 和 <code>&#39;inside&#39;</code> 模式下，点击已打开的触发按钮仍可收起菜单；在 <code>false</code> 模式下点击菜单项也不会自动收起。 无论该属性如何设置，按 <code>Esc</code> 都会关闭已打开的菜单并将焦点返回触发按钮。下例使用 <code>false</code>，可在选中菜单项后继续查看菜单。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(auto_close_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$5, { code: unref(auto_close_default) }, null, _parent));
			_push(`<h2 id="open-state">菜单状态<a class="anchor-link" href="#open-state" aria-label="菜单状态"></a></h2><p> 菜单默认关闭，打开状态由组件内部管理，不提供 <code>v-model</code>、状态属性、实例方法或展开和关闭事件。外部不能控制开关；可通过点击触发按钮、菜单项或外部区域，以及按 <code>Esc</code> 操作菜单，其中菜单项和外部区域是否自动关闭取决于 <code>auto-close</code>。禁用状态下，点击触发按钮不会打开菜单。 </p><h2 id="keyboard">键盘操作<a class="anchor-link" href="#keyboard" aria-label="键盘操作"></a></h2><p> 触发按钮和菜单根据状态维护 <code>aria-expanded</code>、<code>aria-controls</code>、<code>aria-labelledby</code> 等关联属性。将焦点放在触发按钮上， 按 <code>Enter</code> 或空格可切换菜单。方向键导航仅聚焦可见且启用的 <code>.dropdown-item</code>；禁用的菜单项可通过 <code>.disabled</code>、<code>disabled</code> 或 <code>aria-disabled=&quot;true&quot;</code> 标记。使用显示菜单的按钮，再配合键盘按键即可体验： </p><div class="table-responsive"><table class="table"><thead><tr><th>焦点位置</th><th>按键</th><th>行为</th></tr></thead><tbody><tr><td>触发按钮</td><td><code>ArrowDown</code> / <code>ArrowUp</code></td><td>菜单关闭时打开并聚焦第一项或最后一项；已打开时移动焦点到对应首尾项。</td></tr><tr><td>菜单项</td><td><code>ArrowDown</code> / <code>ArrowUp</code></td><td>移动到下一个或上一个可操作项，到达两端后会循环。</td></tr><tr><td>菜单项</td><td><code>Home</code> / <code>End</code></td><td>聚焦第一项或最后一项可操作菜单项。</td></tr><tr><td>任意位置</td><td><code>Esc</code></td><td>关闭菜单，将焦点返回触发按钮。</td></tr></tbody></table></div><h2 id="api">API<a class="anchor-link" href="#api" aria-label="API"></a></h2><h3 id="props">BvDropdown 属性<a class="anchor-link" href="#props" aria-label="BvDropdown 属性"></a></h3><div class="table-responsive"><table class="table"><thead><tr><th>属性</th><th>类型</th><th>默认值</th><th>说明</th></tr></thead><tbody><tr><td><code>toggle-class</code></td><td><code>String</code></td><td><code>&#39;btn btn-secondary dropdown-toggle&#39;</code></td><td>设置触发按钮的类名。</td></tr><tr><td><code>menu-class</code></td><td><code>String | Array | Object</code></td><td><code>null</code></td><td>向菜单元素追加类名，支持 Vue 的类名绑定格式。</td></tr><tr><td><code>placement</code></td><td><code>String</code></td><td><code>&#39;bottom-start&#39;</code></td><td> 首选展开方向，取值为 <code>top</code>、<code>bottom</code>、<code>left</code>、<code>right</code>，或分别加上 <code>-start</code>、<code>-end</code> 后缀。 </td></tr><tr><td><code>offset</code></td><td><code>Number</code></td><td><code>4</code></td><td>菜单与触发按钮之间的距离，单位为像素。</td></tr><tr><td><code>auto-close</code></td><td><code>Boolean | String</code></td><td><code>true</code></td><td>自动关闭模式，可选 <code>true</code>、<code>false</code>、<code>&#39;inside&#39;</code> 或 <code>&#39;outside&#39;</code>。</td></tr><tr><td><code>disabled</code></td><td><code>Boolean</code></td><td><code>false</code></td><td>禁用触发按钮并阻止打开菜单。</td></tr></tbody></table></div><h3 id="slots">插槽<a class="anchor-link" href="#slots" aria-label="插槽"></a></h3><div class="table-responsive"><table class="table"><thead><tr><th>名称</th><th>说明</th></tr></thead><tbody><tr><td><code>toggle</code></td><td>触发按钮的内容，默认显示 <code>Dropdown</code>。内容位于组件的 <code>&lt;button&gt;</code> 内，避免再嵌套按钮或交互元素。</td></tr><tr><td>默认插槽</td><td>菜单内容，通常由使用 <code>.dropdown-item</code> 的链接或按钮组成，可添加分隔线和标题等内容。</td></tr></tbody></table></div><p> 组件不提供实例方法或使用 <code>v-model</code> 监听开关状态。更多样式与原生用法请阅读 <a href="https://bootstrap-zh.cn/docs/5.3/components/dropdowns/">Bootstrap Dropdown 官方文档</a>。 </p>`);
			_push(ssrRenderComponent(_sfc_main$6, null, null, _parent));
			_push(`</article><nav${ssrRenderAttrs(mergeProps({
				class: "docs-toc",
				"aria-label": "本页目录"
			}, ssrGetDirectiveProps(_ctx, _directive_scrollspy)))}><ul><li><a href="#basic-usage">基本用法</a></li><li><a href="#global-placement">定位</a></li><li><a href="#customization">按钮与菜单样式</a></li><li><a href="#auto-close">关闭行为</a></li><li><a href="#open-state">菜单状态</a></li><li><a href="#keyboard">键盘操作</a></li><li><a href="#api">API</a><ul><li><a href="#props">BvDropdown 属性</a></li><li><a href="#slots">插槽</a></li></ul></li></ul></nav><!--]-->`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/dropdown/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export { _sfc_main as default };
