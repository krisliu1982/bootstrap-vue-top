import { createTextVNode, createVNode, mergeProps, resolveComponent, resolveDirective, unref, useSSRContext, withCtx } from "vue";
import { ssrGetDirectiveProps, ssrInterpolate, ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { c as _plugin_vue_export_helper_default, u as data_default } from "../main.mjs";
import { n as _sfc_main$4, t as _sfc_main$5 } from "./DocsPager-BIdC0rtp.js";
import { useSeoMeta } from "@unhead/vue";
// src/docs/components/accordion/always-open.vue
var _sfc_main$3 = {};
function _sfc_ssrRender$2(_ctx, _push, _parent, _attrs) {
	const _component_BvAccordion = resolveComponent("BvAccordion");
	const _component_BvAccordionItem = resolveComponent("BvAccordionItem");
	_push(ssrRenderComponent(_component_BvAccordion, mergeProps({
		always: "",
		"default-active-index": [0, 1]
	}, _attrs), {
		default: withCtx((_, _push, _parent, _scopeId) => {
			if (_push) {
				_push(ssrRenderComponent(_component_BvAccordionItem, { header: "Accordion Item #1" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<strong${_scopeId}>This is the first item’s accordion body.</strong> It is shown by default. `);
						else return [createVNode("strong", null, "This is the first item’s accordion body."), createTextVNode(" It is shown by default. ")];
					}),
					_: 1
				}, _parent, _scopeId));
				_push(ssrRenderComponent(_component_BvAccordionItem, { header: "Accordion Item #2" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<strong${_scopeId}>This is the second item’s accordion body.</strong> It is hidden by default. `);
						else return [createVNode("strong", null, "This is the second item’s accordion body."), createTextVNode(" It is hidden by default. ")];
					}),
					_: 1
				}, _parent, _scopeId));
				_push(ssrRenderComponent(_component_BvAccordionItem, { header: "Accordion Item #3" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<strong${_scopeId}>This is the third item’s accordion body.</strong> It is hidden by default. `);
						else return [createVNode("strong", null, "This is the third item’s accordion body."), createTextVNode(" It is hidden by default. ")];
					}),
					_: 1
				}, _parent, _scopeId));
			} else return [
				createVNode(_component_BvAccordionItem, { header: "Accordion Item #1" }, {
					default: withCtx(() => [createVNode("strong", null, "This is the first item’s accordion body."), createTextVNode(" It is shown by default. ")]),
					_: 1
				}),
				createVNode(_component_BvAccordionItem, { header: "Accordion Item #2" }, {
					default: withCtx(() => [createVNode("strong", null, "This is the second item’s accordion body."), createTextVNode(" It is hidden by default. ")]),
					_: 1
				}),
				createVNode(_component_BvAccordionItem, { header: "Accordion Item #3" }, {
					default: withCtx(() => [createVNode("strong", null, "This is the third item’s accordion body."), createTextVNode(" It is hidden by default. ")]),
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
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/accordion/always-open.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var always_open_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$3, [["ssrRender", _sfc_ssrRender$2]]);
// src/docs/components/accordion/basic-usage.vue
var _sfc_main$2 = {};
function _sfc_ssrRender$1(_ctx, _push, _parent, _attrs) {
	const _component_BvAccordion = resolveComponent("BvAccordion");
	const _component_BvAccordionItem = resolveComponent("BvAccordionItem");
	_push(ssrRenderComponent(_component_BvAccordion, mergeProps({ "default-active-index": [0] }, _attrs), {
		default: withCtx((_, _push, _parent, _scopeId) => {
			if (_push) {
				_push(ssrRenderComponent(_component_BvAccordionItem, { header: "Accordion Item #1" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<strong${_scopeId}>This is the first item’s accordion body.</strong> It is shown by default, until the collapse plugin adds the appropriate classes that we use to style each element. `);
						else return [createVNode("strong", null, "This is the first item’s accordion body."), createTextVNode(" It is shown by default, until the collapse plugin adds the appropriate classes that we use to style each element. ")];
					}),
					_: 1
				}, _parent, _scopeId));
				_push(ssrRenderComponent(_component_BvAccordionItem, { header: "Accordion Item #2" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<strong${_scopeId}>This is the second item’s accordion body.</strong> It is hidden by default, until the collapse plugin adds the appropriate classes that we use to style each element. `);
						else return [createVNode("strong", null, "This is the second item’s accordion body."), createTextVNode(" It is hidden by default, until the collapse plugin adds the appropriate classes that we use to style each element. ")];
					}),
					_: 1
				}, _parent, _scopeId));
				_push(ssrRenderComponent(_component_BvAccordionItem, { header: "Accordion Item #3" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<strong${_scopeId}>This is the third item’s accordion body.</strong> It is hidden by default, until the collapse plugin adds the appropriate classes that we use to style each element. `);
						else return [createVNode("strong", null, "This is the third item’s accordion body."), createTextVNode(" It is hidden by default, until the collapse plugin adds the appropriate classes that we use to style each element. ")];
					}),
					_: 1
				}, _parent, _scopeId));
			} else return [
				createVNode(_component_BvAccordionItem, { header: "Accordion Item #1" }, {
					default: withCtx(() => [createVNode("strong", null, "This is the first item’s accordion body."), createTextVNode(" It is shown by default, until the collapse plugin adds the appropriate classes that we use to style each element. ")]),
					_: 1
				}),
				createVNode(_component_BvAccordionItem, { header: "Accordion Item #2" }, {
					default: withCtx(() => [createVNode("strong", null, "This is the second item’s accordion body."), createTextVNode(" It is hidden by default, until the collapse plugin adds the appropriate classes that we use to style each element. ")]),
					_: 1
				}),
				createVNode(_component_BvAccordionItem, { header: "Accordion Item #3" }, {
					default: withCtx(() => [createVNode("strong", null, "This is the third item’s accordion body."), createTextVNode(" It is hidden by default, until the collapse plugin adds the appropriate classes that we use to style each element. ")]),
					_: 1
				})
			];
		}),
		_: 1
	}, _parent));
}
var _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/accordion/basic-usage.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var basic_usage_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$2, [["ssrRender", _sfc_ssrRender$1]]);
// src/docs/components/accordion/flush-style.vue
var _sfc_main$1 = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
	const _component_BvAccordion = resolveComponent("BvAccordion");
	const _component_BvAccordionItem = resolveComponent("BvAccordionItem");
	_push(ssrRenderComponent(_component_BvAccordion, mergeProps({
		"accordion-class": "accordion-flush",
		"default-active-index": [0]
	}, _attrs), {
		default: withCtx((_, _push, _parent, _scopeId) => {
			if (_push) {
				_push(ssrRenderComponent(_component_BvAccordionItem, { header: "Accordion Item #1" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<strong${_scopeId}>This is the first item’s accordion body.</strong> It is shown by default. `);
						else return [createVNode("strong", null, "This is the first item’s accordion body."), createTextVNode(" It is shown by default. ")];
					}),
					_: 1
				}, _parent, _scopeId));
				_push(ssrRenderComponent(_component_BvAccordionItem, { header: "Accordion Item #2" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<strong${_scopeId}>This is the second item’s accordion body.</strong> It is hidden by default. `);
						else return [createVNode("strong", null, "This is the second item’s accordion body."), createTextVNode(" It is hidden by default. ")];
					}),
					_: 1
				}, _parent, _scopeId));
				_push(ssrRenderComponent(_component_BvAccordionItem, { header: "Accordion Item #3" }, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<strong${_scopeId}>This is the third item’s accordion body.</strong> It is hidden by default. `);
						else return [createVNode("strong", null, "This is the third item’s accordion body."), createTextVNode(" It is hidden by default. ")];
					}),
					_: 1
				}, _parent, _scopeId));
			} else return [
				createVNode(_component_BvAccordionItem, { header: "Accordion Item #1" }, {
					default: withCtx(() => [createVNode("strong", null, "This is the first item’s accordion body."), createTextVNode(" It is shown by default. ")]),
					_: 1
				}),
				createVNode(_component_BvAccordionItem, { header: "Accordion Item #2" }, {
					default: withCtx(() => [createVNode("strong", null, "This is the second item’s accordion body."), createTextVNode(" It is hidden by default. ")]),
					_: 1
				}),
				createVNode(_component_BvAccordionItem, { header: "Accordion Item #3" }, {
					default: withCtx(() => [createVNode("strong", null, "This is the third item’s accordion body."), createTextVNode(" It is hidden by default. ")]),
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
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/accordion/flush-style.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var flush_style_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$1, [["ssrRender", _sfc_ssrRender]]);
// src/docs/components/accordion/always-open.vue?raw
var always_open_default = "<template>\r\n  <BvAccordion always :default-active-index=\"[0, 1]\">\r\n    <BvAccordionItem header=\"Accordion Item #1\"> <strong>This is the first item’s accordion body.</strong> It is shown by default. </BvAccordionItem>\r\n    <BvAccordionItem header=\"Accordion Item #2\"> <strong>This is the second item’s accordion body.</strong> It is hidden by default. </BvAccordionItem>\r\n    <BvAccordionItem header=\"Accordion Item #3\"> <strong>This is the third item’s accordion body.</strong> It is hidden by default. </BvAccordionItem>\r\n  </BvAccordion>\r\n</template>\r\n";
// src/docs/components/accordion/basic-usage.vue?raw
var basic_usage_default = "<template>\r\n  <BvAccordion :default-active-index=\"[0]\">\r\n    <BvAccordionItem header=\"Accordion Item #1\">\r\n      <strong>This is the first item’s accordion body.</strong> It is shown by default, until the collapse plugin adds the appropriate classes that we use to\r\n      style each element.\r\n    </BvAccordionItem>\r\n    <BvAccordionItem header=\"Accordion Item #2\">\r\n      <strong>This is the second item’s accordion body.</strong> It is hidden by default, until the collapse plugin adds the appropriate classes that we use to\r\n      style each element.\r\n    </BvAccordionItem>\r\n    <BvAccordionItem header=\"Accordion Item #3\">\r\n      <strong>This is the third item’s accordion body.</strong> It is hidden by default, until the collapse plugin adds the appropriate classes that we use to\r\n      style each element.\r\n    </BvAccordionItem>\r\n  </BvAccordion>\r\n</template>\r\n";
// src/docs/components/accordion/flush-style.vue?raw
var flush_style_default = "<template>\r\n  <BvAccordion accordion-class=\"accordion-flush\" :default-active-index=\"[0]\">\r\n    <BvAccordionItem header=\"Accordion Item #1\"> <strong>This is the first item’s accordion body.</strong> It is shown by default. </BvAccordionItem>\r\n    <BvAccordionItem header=\"Accordion Item #2\"> <strong>This is the second item’s accordion body.</strong> It is hidden by default. </BvAccordionItem>\r\n    <BvAccordionItem header=\"Accordion Item #3\"> <strong>This is the third item’s accordion body.</strong> It is hidden by default. </BvAccordionItem>\r\n  </BvAccordion>\r\n</template>\r\n";
// src/docs/components/accordion/index.vue
var title = "折叠面板";
var description = "使用 Bootstrap 样式和 Vue，创建可垂直展开和收起的折叠面板。";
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
			_push(`<!--[--><article class="docs-content"><h1>${ssrInterpolate(title)}</h1><p class="lead">${ssrInterpolate(description)}</p><div class="docs-callout docs-callout-info"> 折叠面板使用 <a href="https://bootstrap-zh.cn/docs/5.3/components/accordion/">Bootstrap Accordion</a> 样式，展开与收起动画由组件实现，无需引入 Bootstrap 的 JavaScript 插件。 </div><h2 id="basic-usage">基础用法<a class="anchor-link" href="#basic-usage" aria-label="基础用法"></a></h2><p> 使用 <code>BvAccordion</code> 和 <code>BvAccordionItem</code> 组合折叠面板。使用 <code>default-active-index</code> 设置初始展开的面板索引，省略时不展开任何面板。默认仅保持一个面板展开，再次点击已展开的面板可将其收起。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(basic_usage_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$4, { code: unref(basic_usage_default) }, null, _parent));
			_push(`<h2 id="always">允许同时展开<a class="anchor-link" href="#always" aria-label="允许同时展开"></a></h2><p>添加 <code>always</code> 属性后，可以同时展开多个面板；展开新面板时不会收起其他已展开的面板，点击已展开的面板可将其收起。</p><div class="docs-example">`);
			_push(ssrRenderComponent(always_open_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$4, { code: unref(always_open_default) }, null, _parent));
			_push(`<h2 id="flush-style">贴边显示<a class="anchor-link" href="#flush-style" aria-label="贴边显示"></a></h2><p>添加 <code>.accordion-flush</code> 样式类到 <code>accordion-class</code> 属性上，移除部分边框和圆角，使折叠面板与其父容器边缘贴合。</p><div class="docs-example bg-body-secondary">`);
			_push(ssrRenderComponent(flush_style_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$4, { code: unref(flush_style_default) }, null, _parent));
			_push(`<h2 id="api">API<a class="anchor-link" href="#api" aria-label="API"></a></h2><h3 id="accordion-props">BvAccordion 属性<a class="anchor-link" href="#accordion-props" aria-label="BvAccordion 属性"></a></h3><div class="table-responsive"><table class="table"><thead><tr><th>属性</th><th>类型</th><th>默认值</th><th>说明</th></tr></thead><tbody><tr><td><code>accordion-class</code></td><td><code>String</code></td><td><code>null</code></td><td>添加到根元素的样式类。</td></tr><tr><td><code>always</code></td><td><code>Boolean</code></td><td><code>false</code></td><td>是否允许同时展开多个面板。设置为 <code>true</code> 时，展开新面板不会收起其他面板。</td></tr><tr><td><code>default-active-index</code></td><td><code>Array</code></td><td><code>[]</code></td><td>初始展开的面板索引。</td></tr></tbody></table></div><h3 id="accordion-item-props">BvAccordionItem 属性<a class="anchor-link" href="#accordion-item-props" aria-label="BvAccordionItem 属性"></a></h3><div class="table-responsive"><table class="table"><thead><tr><th>属性</th><th>类型</th><th>默认值</th><th>说明</th></tr></thead><tbody><tr><td><code>header</code></td><td><code>String</code></td><td><code>&#39;Header&#39;</code></td><td>折叠面板的标题文本。</td></tr></tbody></table></div><h3 id="slots">插槽<a class="anchor-link" href="#slots" aria-label="插槽"></a></h3><div class="table-responsive"><table class="table"><thead><tr><th>组件</th><th>插槽</th><th>说明</th></tr></thead><tbody><tr><td><code>BvAccordion</code></td><td>默认插槽</td><td>放置 <code>BvAccordionItem</code>。</td></tr><tr><td><code>BvAccordionItem</code></td><td>默认插槽</td><td>面板展开时显示的内容。</td></tr></tbody></table></div>`);
			_push(ssrRenderComponent(_sfc_main$5, null, null, _parent));
			_push(`</article><nav${ssrRenderAttrs(mergeProps({
				class: "docs-toc",
				"aria-label": "本页目录"
			}, ssrGetDirectiveProps(_ctx, _directive_scrollspy)))}><ul><li><a href="#basic-usage">基础用法</a></li><li><a href="#always">允许同时展开</a></li><li><a href="#flush-style">贴边显示</a></li><li><a href="#api">API</a></li></ul></nav><!--]-->`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/accordion/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export { _sfc_main as default };
