import { createVNode, mergeProps, resolveComponent, resolveDirective, unref, useSSRContext, withCtx } from "vue";
import { ssrGetDirectiveProps, ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { a as alertMessage, u as data_default } from "../main.mjs";
import { n as _sfc_main$2, t as _sfc_main$3 } from "./DocsPager-BIdC0rtp.js";
import { useSeoMeta } from "@unhead/vue";
// src/docs/components/tree-table/basic-usage.vue
var _sfc_main$1 = {
	__name: "basic-usage",
	__ssrInlineRender: true,
	setup(__props) {
		const treeData = {
			code: "1001",
			name: "Root",
			address: "Honghu City, Hubei Province, China",
			children: [
				{
					code: "1002",
					name: "Kris2",
					address: "Honghu City, Hubei Province, China"
				},
				{
					code: "1004",
					name: "kris4",
					address: "Honghu City, Hubei Province, China",
					children: [
						{
							code: "1005",
							name: "Kris5",
							address: "Honghu City, Hubei Province, China"
						},
						{
							code: "1006",
							name: "Kris6",
							address: "Honghu City, Hubei Province, China"
						},
						{
							code: "1007",
							name: "Kris7",
							address: "Honghu City, Hubei Province, China"
						}
					]
				},
				{
					code: "1008",
					name: "Kris8",
					address: "Honghu City, Hubei Province, China"
				}
			]
		};
		return (_ctx, _push, _parent, _attrs) => {
			const _component_bv_treetable = resolveComponent("bv-treetable");
			const _component_bv_treetable_col = resolveComponent("bv-treetable-col");
			_push(ssrRenderComponent(_component_bv_treetable, mergeProps({
				data: treeData,
				"attr-key": "code",
				"attr-children": "children"
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(_component_bv_treetable_col, {
							header: "Name",
							field: "name",
							tree: ""
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_component_bv_treetable_col, {
							header: "Address",
							field: "address"
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_component_bv_treetable_col, { header: "Operation" }, {
							body: withCtx(({ item }, _push, _parent, _scopeId) => {
								if (_push) _push(`<div class="hstack gap-3 flex-wrap"${_scopeId}><button type="button" class="btn btn-link p-0 text-decoration-none"${_scopeId}>编辑</button><button type="button" class="btn btn-link p-0 text-decoration-none"${_scopeId}>删除</button></div>`);
								else return [createVNode("div", { class: "hstack gap-3 flex-wrap" }, [createVNode("button", {
									type: "button",
									class: "btn btn-link p-0 text-decoration-none",
									onClick: ($event) => unref(alertMessage)({
										type: "success",
										message: item.code
									})
								}, "编辑", 8, ["onClick"]), createVNode("button", {
									type: "button",
									class: "btn btn-link p-0 text-decoration-none",
									onClick: ($event) => unref(alertMessage)({
										type: "danger",
										message: item.code
									})
								}, "删除", 8, ["onClick"])])];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [
						createVNode(_component_bv_treetable_col, {
							header: "Name",
							field: "name",
							tree: ""
						}),
						createVNode(_component_bv_treetable_col, {
							header: "Address",
							field: "address"
						}),
						createVNode(_component_bv_treetable_col, { header: "Operation" }, {
							body: withCtx(({ item }) => [createVNode("div", { class: "hstack gap-3 flex-wrap" }, [createVNode("button", {
								type: "button",
								class: "btn btn-link p-0 text-decoration-none",
								onClick: ($event) => unref(alertMessage)({
									type: "success",
									message: item.code
								})
							}, "编辑", 8, ["onClick"]), createVNode("button", {
								type: "button",
								class: "btn btn-link p-0 text-decoration-none",
								onClick: ($event) => unref(alertMessage)({
									type: "danger",
									message: item.code
								})
							}, "删除", 8, ["onClick"])])]),
							_: 1
						})
					];
				}),
				_: 1
			}, _parent));
		};
	}
};
var _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/tree-table/basic-usage.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
// src/docs/components/tree-table/basic-usage.vue?raw
var basic_usage_default = "<template>\r\n  <bv-treetable :data=\"treeData\" attr-key=\"code\" attr-children=\"children\">\r\n    <bv-treetable-col header=\"Name\" field=\"name\" tree />\r\n    <bv-treetable-col header=\"Address\" field=\"address\" />\r\n    <bv-treetable-col header=\"Operation\">\r\n      <template #body=\"{ item }\">\r\n        <div class=\"hstack gap-3 flex-wrap\">\r\n          <button type=\"button\" class=\"btn btn-link p-0 text-decoration-none\" @click=\"alertMessage({ type: 'success', message: item.code })\">编辑</button>\r\n          <button type=\"button\" class=\"btn btn-link p-0 text-decoration-none\" @click=\"alertMessage({ type: 'danger', message: item.code })\">删除</button>\r\n        </div>\r\n      </template>\r\n    </bv-treetable-col>\r\n  </bv-treetable>\r\n</template>\r\n\r\n<script setup>\r\nimport { alertMessage } from 'bootstrap-vue-top';\r\n\r\nconst treeData = {\r\n  code: '1001',\r\n  name: 'Root',\r\n  address: 'Honghu City, Hubei Province, China',\r\n  children: [\r\n    { code: '1002', name: 'Kris2', address: 'Honghu City, Hubei Province, China' },\r\n    {\r\n      code: '1004',\r\n      name: 'kris4',\r\n      address: 'Honghu City, Hubei Province, China',\r\n      children: [\r\n        { code: '1005', name: 'Kris5', address: 'Honghu City, Hubei Province, China' },\r\n        { code: '1006', name: 'Kris6', address: 'Honghu City, Hubei Province, China' },\r\n        { code: '1007', name: 'Kris7', address: 'Honghu City, Hubei Province, China' }\r\n      ]\r\n    },\r\n    { code: '1008', name: 'Kris8', address: 'Honghu City, Hubei Province, China' }\r\n  ]\r\n};\r\n<\/script>\r\n";
// src/docs/components/tree-table/index.vue
var _sfc_main = {
	__name: "index",
	__ssrInlineRender: true,
	setup(__props) {
		useSeoMeta({
			title: `树形表格结构 - BootstrapVueTop v${data_default.docVersion}`,
			description: "以表格样式, 展示层级结构信息，可展开或折叠。"
		});
		return (_ctx, _push, _parent, _attrs) => {
			const _directive_scrollspy = resolveDirective("scrollspy");
			_push(`<!--[--><article class="docs-content"><h1>树形表格结构</h1><p class="lead">以表格样式, 展示层级结构信息，可展开或折叠。</p><h2 id="basic-usage">基础用法<a class="anchor-link" href="#basic-usage" aria-label="基础用法"></a></h2><p> 通过 <code>data</code> 属性设置树形数据，通过 <code>attr-key</code> 属性设置节点唯一标识属性名，通过 <code>attr-children</code> 属性设置子树属性名。在列上设置 <code>tree</code> 属性则该列为「树形列」。 </p><p>由于树形表格是基于 Table 组件开发，需变换样式请参考 Table 组件。</p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$2, { code: unref(basic_usage_default) }, null, _parent));
			_push(ssrRenderComponent(_sfc_main$3, null, null, _parent));
			_push(`</article><nav${ssrRenderAttrs(mergeProps({
				class: "docs-toc",
				"aria-label": "本页目录"
			}, ssrGetDirectiveProps(_ctx, _directive_scrollspy)))}><ul><li><a href="#basic-usage">基础用法</a></li></ul></nav><!--]-->`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/tree-table/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export { _sfc_main as default };
