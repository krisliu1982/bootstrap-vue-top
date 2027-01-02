import { mergeProps, ref, resolveComponent, resolveDirective, unref, useSSRContext } from "vue";
import { ssrGetDirectiveProps, ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { a as alertMessage, u as data_default } from "../main.mjs";
import { n as _sfc_main$5, t as _sfc_main$6 } from "./DocsPager-BIdC0rtp.js";
import { useSeoMeta } from "@unhead/vue";
// src/docs/components/tree/basic-usage.vue
var _sfc_main$4 = {
	__name: "basic-usage",
	__ssrInlineRender: true,
	setup(__props) {
		const treeData = {
			id: 1,
			name: "My Root",
			children: [
				{
					id: 2,
					name: "Kris2"
				},
				{
					id: 3,
					name: "kris3"
				},
				{
					id: 4,
					name: "kris4",
					children: [
						{
							id: 5,
							name: "Kris5",
							children: [{
								id: 6,
								name: "Kris6"
							}, {
								id: 7,
								name: "Kris7"
							}]
						},
						{
							id: 8,
							name: "Kris8"
						},
						{
							id: 9,
							name: "Kris9"
						},
						{
							id: 10,
							name: "Kris10",
							children: [{
								id: 11,
								name: "Kris11"
							}, {
								id: 12,
								name: "Kris12"
							}]
						}
					]
				}
			]
		};
		function handleClick(key) {
			console.log(key);
			alertMessage({ message: `树节点 ${key}` });
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_bv_tree = resolveComponent("bv-tree");
			_push(`<div${ssrRenderAttrs(mergeProps({
				style: {
					"width": "200px",
					"height": "200px",
					"overflow": "auto"
				},
				class: "border p-2"
			}, _attrs))}>`);
			_push(ssrRenderComponent(_component_bv_tree, {
				data: treeData,
				"attr-key": "id",
				"attr-label": "name",
				"attr-children": "children",
				"expand-level": 0,
				onNodeClick: handleClick
			}, null, _parent));
			_push(`</div>`);
		};
	}
};
var _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/tree/basic-usage.vue");
	return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
// src/docs/components/tree/checkbox-node.vue
var _sfc_main$3 = {
	__name: "checkbox-node",
	__ssrInlineRender: true,
	setup(__props) {
		const treeData = {
			id: 1,
			name: "My Root",
			children: [
				{
					id: 2,
					name: "Kris2"
				},
				{
					id: 3,
					name: "kris3"
				},
				{
					id: 4,
					name: "kris4",
					children: [
						{
							id: 5,
							name: "Kris5",
							children: [{
								id: 6,
								name: "Kris6"
							}, {
								id: 7,
								name: "Kris7"
							}]
						},
						{
							id: 8,
							name: "Kris8"
						},
						{
							id: 9,
							name: "Kris9"
						},
						{
							id: 10,
							name: "Kris10",
							children: [{
								id: 11,
								name: "Kris11"
							}, {
								id: 12,
								name: "Kris12"
							}]
						}
					]
				}
			]
		};
		const treeCheckboxRef = ref(null);
		return (_ctx, _push, _parent, _attrs) => {
			const _component_bv_tree = resolveComponent("bv-tree");
			_push(`<!--[--><div style="width:200px;height:200px;overflow:auto;" class="border p-2">`);
			_push(ssrRenderComponent(_component_bv_tree, {
				ref_key: "treeCheckboxRef",
				ref: treeCheckboxRef,
				data: treeData,
				"attr-key": "id",
				"attr-label": "name",
				"attr-children": "children",
				"expand-level": 0,
				mode: "checkbox"
			}, null, _parent));
			_push(`</div><br><div class="hstack gap-3 flex-wrap"><button type="button" class="btn btn-outline-primary">getCheckboxSelectedKeys</button><button type="button" class="btn btn-outline-primary">setCheckboxSelectedKeys</button></div><!--]-->`);
		};
	}
};
var _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/tree/checkbox-node.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
// src/docs/components/tree/expand-level.vue
var _sfc_main$2 = {
	__name: "expand-level",
	__ssrInlineRender: true,
	setup(__props) {
		const treeData = {
			id: 1,
			name: "My Root",
			children: [
				{
					id: 2,
					name: "Kris2"
				},
				{
					id: 3,
					name: "kris3"
				},
				{
					id: 4,
					name: "kris4",
					children: [
						{
							id: 5,
							name: "Kris5",
							children: [{
								id: 6,
								name: "Kris6"
							}, {
								id: 7,
								name: "Kris7"
							}]
						},
						{
							id: 8,
							name: "Kris8"
						},
						{
							id: 9,
							name: "Kris9"
						},
						{
							id: 10,
							name: "Kris10",
							children: [{
								id: 11,
								name: "Kris11"
							}, {
								id: 12,
								name: "Kris12"
							}]
						}
					]
				}
			]
		};
		return (_ctx, _push, _parent, _attrs) => {
			const _component_bv_tree = resolveComponent("bv-tree");
			_push(`<div${ssrRenderAttrs(mergeProps({
				style: {
					"width": "200px",
					"height": "200px",
					"overflow": "auto"
				},
				class: "border p-2"
			}, _attrs))}>`);
			_push(ssrRenderComponent(_component_bv_tree, {
				data: treeData,
				"attr-key": "id",
				"attr-label": "name",
				"attr-children": "children",
				"expand-level": 10
			}, null, _parent));
			_push(`</div>`);
		};
	}
};
var _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/tree/expand-level.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
// src/docs/components/tree/radio-node.vue
var _sfc_main$1 = {
	__name: "radio-node",
	__ssrInlineRender: true,
	setup(__props) {
		const treeData = {
			id: 1,
			name: "My Root",
			children: [
				{
					id: 2,
					name: "Kris2"
				},
				{
					id: 3,
					name: "kris3"
				},
				{
					id: 4,
					name: "kris4",
					children: [
						{
							id: 5,
							name: "Kris5",
							children: [{
								id: 6,
								name: "Kris6"
							}, {
								id: 7,
								name: "Kris7"
							}]
						},
						{
							id: 8,
							name: "Kris8"
						},
						{
							id: 9,
							name: "Kris9"
						},
						{
							id: 10,
							name: "Kris10",
							children: [{
								id: 11,
								name: "Kris11"
							}, {
								id: 12,
								name: "Kris12"
							}]
						}
					]
				}
			]
		};
		const treeRadioRef = ref(null);
		return (_ctx, _push, _parent, _attrs) => {
			const _component_bv_tree = resolveComponent("bv-tree");
			_push(`<!--[--><div style="width:200px;height:200px;overflow:auto;" class="border p-1">`);
			_push(ssrRenderComponent(_component_bv_tree, {
				ref_key: "treeRadioRef",
				ref: treeRadioRef,
				data: treeData,
				"attr-key": "id",
				"attr-label": "name",
				"attr-children": "children",
				"expand-level": 0,
				mode: "radio"
			}, null, _parent));
			_push(`</div><br><div class="hstack gap-3 flex-wrap"><button type="button" class="btn btn-outline-primary">getRadioSelectedKey</button><button type="button" class="btn btn-outline-primary">setRadioSelectedKey</button></div><!--]-->`);
		};
	}
};
var _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/tree/radio-node.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
// src/docs/components/tree/basic-usage.vue?raw
var basic_usage_default = "<template>\r\n  <div style=\"width: 200px; height: 200px; overflow: auto\" class=\"border p-2\">\r\n    <bv-tree :data=\"treeData\" attr-key=\"id\" attr-label=\"name\" attr-children=\"children\" :expand-level=\"0\" @node-click=\"handleClick\"> </bv-tree>\r\n  </div>\r\n</template>\r\n\r\n<script setup>\r\nimport { alertMessage } from 'bootstrap-vue-top';\r\n\r\nconst treeData = {\r\n  id: 1,\r\n  name: 'My Root',\r\n  children: [\r\n    { id: 2, name: 'Kris2' },\r\n    { id: 3, name: 'kris3' },\r\n    {\r\n      id: 4,\r\n      name: 'kris4',\r\n      children: [\r\n        {\r\n          id: 5,\r\n          name: 'Kris5',\r\n          children: [\r\n            { id: 6, name: 'Kris6' },\r\n            { id: 7, name: 'Kris7' }\r\n          ]\r\n        },\r\n        { id: 8, name: 'Kris8' },\r\n        { id: 9, name: 'Kris9' },\r\n        {\r\n          id: 10,\r\n          name: 'Kris10',\r\n          children: [\r\n            { id: 11, name: 'Kris11' },\r\n            { id: 12, name: 'Kris12' }\r\n          ]\r\n        }\r\n      ]\r\n    }\r\n  ]\r\n};\r\n\r\nfunction handleClick(key) {\r\n  console.log(key); //树节点数据的唯一标识\r\n  alertMessage({ message: `树节点 ${key}` });\r\n}\r\n<\/script>\r\n";
// src/docs/components/tree/checkbox-node.vue?raw
var checkbox_node_default = "<template>\r\n  <div style=\"width: 200px; height: 200px; overflow: auto\" class=\"border p-2\">\r\n    <bv-tree ref=\"treeCheckboxRef\" :data=\"treeData\" attr-key=\"id\" attr-label=\"name\" attr-children=\"children\" :expand-level=\"0\" mode=\"checkbox\"></bv-tree>\r\n  </div>\r\n  <br />\r\n  <div class=\"hstack gap-3 flex-wrap\">\r\n    <button type=\"button\" class=\"btn btn-outline-primary\" @click=\"handleGetCheckbox\">getCheckboxSelectedKeys</button>\r\n    <button type=\"button\" class=\"btn btn-outline-primary\" @click=\"handleSetCheckbox\">setCheckboxSelectedKeys</button>\r\n  </div>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\nimport { alertMessage } from 'bootstrap-vue-top';\r\n\r\nconst treeData = {\r\n  id: 1,\r\n  name: 'My Root',\r\n  children: [\r\n    { id: 2, name: 'Kris2' },\r\n    { id: 3, name: 'kris3' },\r\n    {\r\n      id: 4,\r\n      name: 'kris4',\r\n      children: [\r\n        {\r\n          id: 5,\r\n          name: 'Kris5',\r\n          children: [\r\n            { id: 6, name: 'Kris6' },\r\n            { id: 7, name: 'Kris7' }\r\n          ]\r\n        },\r\n        { id: 8, name: 'Kris8' },\r\n        { id: 9, name: 'Kris9' },\r\n        {\r\n          id: 10,\r\n          name: 'Kris10',\r\n          children: [\r\n            { id: 11, name: 'Kris11' },\r\n            { id: 12, name: 'Kris12' }\r\n          ]\r\n        }\r\n      ]\r\n    }\r\n  ]\r\n};\r\n\r\nconst treeCheckboxRef = ref(null);\r\n\r\nfunction handleGetCheckbox() {\r\n  const keys = treeCheckboxRef.value.getCheckboxSelectedKeys();\r\n  if (keys.length === 0) {\r\n    alertMessage({ type: 'warning', message: '没有节点被选择' });\r\n  } else {\r\n    alertMessage({ message: `被选节点 ${keys.join(',')}` });\r\n  }\r\n}\r\n\r\nfunction handleSetCheckbox() {\r\n  treeCheckboxRef.value.setCheckboxSelectedKeys([]);\r\n}\r\n<\/script>\r\n";
// src/docs/components/tree/expand-level.vue?raw
var expand_level_default = "<template>\r\n  <div style=\"width: 200px; height: 200px; overflow: auto\" class=\"border p-2\">\r\n    <bv-tree :data=\"treeData\" attr-key=\"id\" attr-label=\"name\" attr-children=\"children\" :expand-level=\"10\"> </bv-tree>\r\n  </div>\r\n</template>\r\n\r\n<script setup>\r\nconst treeData = {\r\n  id: 1,\r\n  name: 'My Root',\r\n  children: [\r\n    { id: 2, name: 'Kris2' },\r\n    { id: 3, name: 'kris3' },\r\n    {\r\n      id: 4,\r\n      name: 'kris4',\r\n      children: [\r\n        {\r\n          id: 5,\r\n          name: 'Kris5',\r\n          children: [\r\n            { id: 6, name: 'Kris6' },\r\n            { id: 7, name: 'Kris7' }\r\n          ]\r\n        },\r\n        { id: 8, name: 'Kris8' },\r\n        { id: 9, name: 'Kris9' },\r\n        {\r\n          id: 10,\r\n          name: 'Kris10',\r\n          children: [\r\n            { id: 11, name: 'Kris11' },\r\n            { id: 12, name: 'Kris12' }\r\n          ]\r\n        }\r\n      ]\r\n    }\r\n  ]\r\n};\r\n<\/script>\r\n";
// src/docs/components/tree/radio-node.vue?raw
var radio_node_default = "<template>\r\n  <div style=\"width: 200px; height: 200px; overflow: auto\" class=\"border p-1\">\r\n    <bv-tree ref=\"treeRadioRef\" :data=\"treeData\" attr-key=\"id\" attr-label=\"name\" attr-children=\"children\" :expand-level=\"0\" mode=\"radio\"></bv-tree>\r\n  </div>\r\n  <br />\r\n  <div class=\"hstack gap-3 flex-wrap\">\r\n    <button type=\"button\" class=\"btn btn-outline-primary\" @click=\"handleGetRadio\">getRadioSelectedKey</button>\r\n    <button type=\"button\" class=\"btn btn-outline-primary\" @click=\"handleSetRadio\">setRadioSelectedKey</button>\r\n  </div>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\nimport { alertMessage } from 'bootstrap-vue-top';\r\n\r\nconst treeData = {\r\n  id: 1,\r\n  name: 'My Root',\r\n  children: [\r\n    { id: 2, name: 'Kris2' },\r\n    { id: 3, name: 'kris3' },\r\n    {\r\n      id: 4,\r\n      name: 'kris4',\r\n      children: [\r\n        {\r\n          id: 5,\r\n          name: 'Kris5',\r\n          children: [\r\n            { id: 6, name: 'Kris6' },\r\n            { id: 7, name: 'Kris7' }\r\n          ]\r\n        },\r\n        { id: 8, name: 'Kris8' },\r\n        { id: 9, name: 'Kris9' },\r\n        {\r\n          id: 10,\r\n          name: 'Kris10',\r\n          children: [\r\n            { id: 11, name: 'Kris11' },\r\n            { id: 12, name: 'Kris12' }\r\n          ]\r\n        }\r\n      ]\r\n    }\r\n  ]\r\n};\r\n\r\nconst treeRadioRef = ref(null);\r\n\r\nfunction handleGetRadio() {\r\n  const key = treeRadioRef.value.getRadioSelectedKey();\r\n  if (key === null) {\r\n    alertMessage({ type: 'warning', message: '没有节点被选择' });\r\n  } else {\r\n    alertMessage({ message: `被选节点 ${key}` });\r\n  }\r\n}\r\n\r\nfunction handleSetRadio() {\r\n  treeRadioRef.value.setRadioSelectedKey(null);\r\n}\r\n<\/script>\r\n";
// src/docs/components/tree/index.vue
var _sfc_main = {
	__name: "index",
	__ssrInlineRender: true,
	setup(__props) {
		useSeoMeta({
			title: `树形结构 - BootstrapVueTop v${data_default.docVersion}`,
			description: "用于层级结构展示信息，可展开或折叠。"
		});
		return (_ctx, _push, _parent, _attrs) => {
			const _directive_scrollspy = resolveDirective("scrollspy");
			_push(`<!--[--><article class="docs-content"><h1>树形结构</h1><p class="lead">用于层级结构展示信息，可展开或折叠。</p><h2 id="basic-usage">基础用法<a class="anchor-link" href="#basic-usage" aria-label="基础用法"></a></h2><p> 通过 <code>data</code> 属性设置树形数据，通过 <code>attr-key</code> 属性设置节点唯一标识属性名，通过 <code>attr-label</code> 属性设置节点标签属性名，通过 <code>attr-children</code> 属性设置子树属性名。通过监听 <code>node-click</code> 事件，来进行点击节点后的回调操作。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$4, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$5, { code: unref(basic_usage_default) }, null, _parent));
			_push(`<h2 id="checkbox-node">多选节点<a class="anchor-link" href="#checkbox-node" aria-label="多选节点"></a></h2><p>设置 <code>mode</code> 属性为<code>checkbox</code>，使树形组件能多选节点。</p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$3, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$5, { code: unref(checkbox_node_default) }, null, _parent));
			_push(`<h2 id="radio-node">单选节点<a class="anchor-link" href="#radio-node" aria-label="单选节点"></a></h2><p>设置 <code>mode</code> 属性为<code>radio</code>，使树形组件能单选节点。</p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$5, { code: unref(radio_node_default) }, null, _parent));
			_push(`<h2 id="expand-level">展开层级<a class="anchor-link" href="#expand-level" aria-label="展开层级"></a></h2><p>通过 <code>expand-level</code> 属性控制展开多少层级节点。默认为 <code>0</code>, 即根节点展开。</p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$2, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$5, { code: unref(expand_level_default) }, null, _parent));
			_push(ssrRenderComponent(_sfc_main$6, null, null, _parent));
			_push(`</article><nav${ssrRenderAttrs(mergeProps({
				class: "docs-toc",
				"aria-label": "本页目录"
			}, ssrGetDirectiveProps(_ctx, _directive_scrollspy)))}><ul><li><a href="#basic-usage">基础用法</a></li><li><a href="#checkbox-node">多选节点</a></li><li><a href="#radio-node">单选节点</a></li><li><a href="#expand-level">展开层级</a></li></ul></nav><!--]-->`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/tree/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export { _sfc_main as default };
