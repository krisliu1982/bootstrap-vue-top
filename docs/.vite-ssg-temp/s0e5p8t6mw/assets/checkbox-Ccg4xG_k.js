import { createElementBlock, createElementVNode, markRaw, mergeProps, onMounted, openBlock, ref, resolveDirective, unref, useSSRContext } from "vue";
import { ssrGetDirectiveProps, ssrGetDynamicModelProps, ssrInterpolate, ssrRenderAttrs, ssrRenderComponent, ssrRenderDynamicModel } from "vue/server-renderer";
import { n as _sfc_main$10, t as _sfc_main$11 } from "./DocsPager-BIdC0rtp.js";
import { useSeoMeta } from "@unhead/vue";
import { u as data_default } from "../main.mjs";
// src/docs/forms/checkbox/basic-usage.vue
var _sfc_main$9 = {
	__name: "basic-usage",
	__ssrInlineRender: true,
	setup(__props) {
		const val = ref(["1"]);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[--><div class="form-check"><input class="form-check-input" type="checkbox" value="1" id="checkDefault"${ssrRenderDynamicModel("checkbox", val.value, "1")}><label class="form-check-label" for="checkDefault">Default checkbox</label></div><div class="form-check"><input class="form-check-input" type="checkbox" value="2" id="checkChecked"${ssrRenderDynamicModel("checkbox", val.value, "2")}><label class="form-check-label" for="checkChecked">Checked checkbox</label></div><!--]-->`);
		};
	}
};
var _sfc_setup$9 = _sfc_main$9.setup;
_sfc_main$9.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/checkbox/basic-usage.vue");
	return _sfc_setup$9 ? _sfc_setup$9(props, ctx) : void 0;
};
// src/docs/forms/checkbox/indeterminate-status.vue
var _sfc_main$8 = {
	__name: "indeterminate-status",
	__ssrInlineRender: true,
	setup(__props) {
		const val = ref(false);
		onMounted(() => {
			document.getElementById("checkIndeterminate").indeterminate = true;
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "form-check" }, _attrs))}><input class="form-check-input" type="checkbox" value="true" id="checkIndeterminate"${ssrRenderDynamicModel("checkbox", val.value, "true")}><label class="form-check-label" for="checkIndeterminate"> Indeterminate checkbox </label></div>`);
		};
	}
};
var _sfc_setup$8 = _sfc_main$8.setup;
_sfc_main$8.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/checkbox/indeterminate-status.vue");
	return _sfc_setup$8 ? _sfc_setup$8(props, ctx) : void 0;
};
// src/docs/forms/checkbox/disabled-status.vue
var _sfc_main$7 = {
	__name: "disabled-status",
	__ssrInlineRender: true,
	setup(__props) {
		const val = ref(["2"]);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[--><div class="form-check"><input class="form-check-input" type="checkbox" value="1" id="checkDisabled1" disabled${ssrRenderDynamicModel("checkbox", val.value, "1")}><label class="form-check-label" for="checkDisabled1"> Disabled checkbox 1</label></div><div class="form-check"><input class="form-check-input" type="checkbox" value="2" id="checkDisabled2" disabled${ssrRenderDynamicModel("checkbox", val.value, "2")}><label class="form-check-label" for="checkDisabled2"> Disabled checkbox 2</label></div><!--]-->`);
		};
	}
};
var _sfc_setup$7 = _sfc_main$7.setup;
_sfc_main$7.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/checkbox/disabled-status.vue");
	return _sfc_setup$7 ? _sfc_setup$7(props, ctx) : void 0;
};
// src/docs/forms/checkbox/inline.vue
var _sfc_main$6 = {
	__name: "inline",
	__ssrInlineRender: true,
	setup(__props) {
		const val = ref([]);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[--><div class="form-check form-check-inline"><input class="form-check-input" type="checkbox" id="inlineCheckbox1" value="1"${ssrRenderDynamicModel("checkbox", val.value, "1")}><label class="form-check-label" for="inlineCheckbox1">option1</label></div><div class="form-check form-check-inline"><input class="form-check-input" type="checkbox" id="inlineCheckbox2" value="2"${ssrRenderDynamicModel("checkbox", val.value, "2")}><label class="form-check-label" for="inlineCheckbox2">option2</label></div><div class="form-check form-check-inline"><input class="form-check-input" type="checkbox" id="inlineCheckbox3" value="3"${ssrRenderDynamicModel("checkbox", val.value, "3")}><label class="form-check-label" for="inlineCheckbox3">option3</label></div><!--]-->`);
		};
	}
};
var _sfc_setup$6 = _sfc_main$6.setup;
_sfc_main$6.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/checkbox/inline.vue");
	return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
// src/docs/forms/checkbox/reverse.vue
var _sfc_main$5 = {
	__name: "reverse",
	__ssrInlineRender: true,
	setup(__props) {
		const val = ref([]);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[--><div class="form-check form-check-reverse"><input class="form-check-input" type="checkbox" value="1" id="reverseCheck1"${ssrRenderDynamicModel("checkbox", val.value, "1")}><label class="form-check-label" for="reverseCheck1"> Reverse checkbox 1 </label></div><div class="form-check form-check-reverse"><input class="form-check-input" type="checkbox" value="2" id="reverseCheck2"${ssrRenderDynamicModel("checkbox", val.value, "2")}><label class="form-check-label" for="reverseCheck2"> Reverse checkbox 2 </label></div><div class="form-check form-check-reverse"><input class="form-check-input" type="checkbox" id="reverseCheck3" value="3" disabled${ssrRenderDynamicModel("checkbox", val.value, "3")}><label class="form-check-label" for="reverseRadio3">Disabled reverse checkbox</label></div><!--]-->`);
		};
	}
};
var _sfc_setup$5 = _sfc_main$5.setup;
_sfc_main$5.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/checkbox/reverse.vue");
	return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
// src/docs/forms/checkbox/switch.vue
var _sfc_main$4 = {
	__name: "switch",
	__ssrInlineRender: true,
	setup(__props) {
		const val = ref(false);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "form-check form-switch" }, _attrs))}><input class="form-check-input" type="checkbox" role="switch" id="switchCheckDefault" value="true"${ssrRenderDynamicModel("checkbox", val.value, "true")}><label class="form-check-label" for="switchCheckDefault">switch checkbox</label></div>`);
		};
	}
};
var _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/checkbox/switch.vue");
	return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
// src/docs/forms/checkbox/switch-native.vue
var _sfc_main$3 = {
	__name: "switch-native",
	__ssrInlineRender: true,
	setup(__props) {
		const val = ref(false);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "form-check form-switch" }, _attrs))}><input class="form-check-input" type="checkbox" value="true" id="checkNativeSwitch" switch${ssrRenderDynamicModel("checkbox", val.value, "true")}><label class="form-check-label" for="checkNativeSwitch"> Native switch haptics </label></div>`);
		};
	}
};
var _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/checkbox/switch-native.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
// ~icons/bi/square
var _hoisted_1$1 = {
	class: "bi",
	viewBox: "0 0 16 16",
	width: "1em",
	height: "1em"
};
function render$1(_ctx, _cache) {
	return openBlock(), createElementBlock("svg", _hoisted_1$1, [..._cache[0] || (_cache[0] = [createElementVNode("path", {
		fill: "currentColor",
		d: "M14 1a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1zM2 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2z"
	}, null, -1)])]);
}
var square_default = markRaw({
	name: "bi-square",
	render: render$1
});
// ~icons/bi/check-square-fill
var _hoisted_1 = {
	class: "bi",
	viewBox: "0 0 16 16",
	width: "1em",
	height: "1em"
};
function render(_ctx, _cache) {
	return openBlock(), createElementBlock("svg", _hoisted_1, [..._cache[0] || (_cache[0] = [createElementVNode("path", {
		fill: "currentColor",
		d: "M2 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2zm10.03 4.97a.75.75 0 0 1 .011 1.05l-3.992 4.99a.75.75 0 0 1-1.08.02L4.324 8.384a.75.75 0 1 1 1.06-1.06l2.094 2.093l3.473-4.425a.75.75 0 0 1 1.08-.022z"
	}, null, -1)])]);
}
var check_square_fill_default = markRaw({
	name: "bi-check-square-fill",
	render
});
// src/docs/forms/checkbox/btn-check.vue
var _sfc_main$2 = {
	__name: "btn-check",
	__ssrInlineRender: true,
	setup(__props) {
		const val = ref([]);
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BiCheckSquareFill = check_square_fill_default;
			const _component_BiSquare = square_default;
			_push(`<!--[--><div class="btn-group mb-3" role="group" aria-label="Checkbox toggle buttons"><input type="checkbox" class="btn-check" id="btn-check-1" value="1"${ssrRenderDynamicModel("checkbox", val.value, "1")}><label class="btn btn-outline-secondary" for="btn-check-1"> Check button 1 </label><input type="checkbox" class="btn-check" id="btn-check-2" value="2"${ssrRenderDynamicModel("checkbox", val.value, "2")}><label class="btn btn-outline-secondary" for="btn-check-2"> Check button 2 </label><input type="checkbox" class="btn-check" id="btn-check-3" value="3"${ssrRenderDynamicModel("checkbox", val.value, "3")}><label class="btn btn-outline-secondary" for="btn-check-3"> Check button 3 </label><input type="checkbox" class="btn-check" id="btn-check-4" value="4" disabled${ssrRenderDynamicModel("checkbox", val.value, "4")}><label class="btn btn-outline-secondary" for="btn-check-4"> Disabled checkbox </label></div><div class="btn-group" role="group" aria-label="Checkbox toggle buttons"><input type="checkbox" class="btn-check" id="btn-check-1" value="1"${ssrRenderDynamicModel("checkbox", val.value, "1")}><label class="btn btn-outline-primary" for="btn-check-1">`);
			if (val.value.includes("1")) _push(ssrRenderComponent(_component_BiCheckSquareFill, { class: "me-1" }, null, _parent));
			else _push(ssrRenderComponent(_component_BiSquare, { class: "me-1" }, null, _parent));
			_push(`Check button 1 </label><input type="checkbox" class="btn-check" id="btn-check-2" value="2"${ssrRenderDynamicModel("checkbox", val.value, "2")}><label class="btn btn-outline-primary" for="btn-check-2">`);
			if (val.value.includes("2")) _push(ssrRenderComponent(_component_BiCheckSquareFill, { class: "me-1" }, null, _parent));
			else _push(ssrRenderComponent(_component_BiSquare, { class: "me-1" }, null, _parent));
			_push(`Check button 2 </label><input type="checkbox" class="btn-check" id="btn-check-3" value="3"${ssrRenderDynamicModel("checkbox", val.value, "3")}><label class="btn btn-outline-primary" for="btn-check-3">`);
			if (val.value.includes("3")) _push(ssrRenderComponent(_component_BiCheckSquareFill, { class: "me-1" }, null, _parent));
			else _push(ssrRenderComponent(_component_BiSquare, { class: "me-1" }, null, _parent));
			_push(`Check button 3 </label><input type="checkbox" class="btn-check" id="btn-check-4" value="4" disabled${ssrRenderDynamicModel("checkbox", val.value, "4")}><label class="btn btn-outline-primary" for="btn-check-4">`);
			if (val.value.includes("4")) _push(ssrRenderComponent(_component_BiCheckSquareFill, { class: "me-1" }, null, _parent));
			else _push(ssrRenderComponent(_component_BiSquare, { class: "me-1" }, null, _parent));
			_push(`Disabled checkbox </label></div><!--]-->`);
		};
	}
};
var _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/checkbox/btn-check.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
// src/docs/forms/checkbox/label-not.vue
var _sfc_main$1 = {
	__name: "label-not",
	__ssrInlineRender: true,
	setup(__props) {
		const val = ref(false);
		return (_ctx, _push, _parent, _attrs) => {
			let _temp0;
			_push(`<input${ssrRenderAttrs((_temp0 = mergeProps({
				class: "form-check-input",
				type: "checkbox",
				value: "true",
				"aria-label": "Select all rows"
			}, _attrs), mergeProps(_temp0, ssrGetDynamicModelProps(_temp0, val.value))))}>`);
		};
	}
};
var _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/checkbox/label-not.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
// src/docs/forms/checkbox/basic-usage.vue?raw
var basic_usage_default = "<template>\r\n  <div class=\"form-check\">\r\n    <input class=\"form-check-input\" type=\"checkbox\" value=\"1\" id=\"checkDefault\" v-model=\"val\" />\r\n    <label class=\"form-check-label\" for=\"checkDefault\">Default checkbox</label>\r\n  </div>\r\n  <div class=\"form-check\">\r\n    <input class=\"form-check-input\" type=\"checkbox\" value=\"2\" id=\"checkChecked\" v-model=\"val\" />\r\n    <label class=\"form-check-label\" for=\"checkChecked\">Checked checkbox</label>\r\n  </div>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst val = ref(['1']);\r\n<\/script>\r\n";
// src/docs/forms/checkbox/indeterminate-status.vue?raw
var indeterminate_status_default = "<template>\r\n  <div class=\"form-check\">\r\n    <input class=\"form-check-input\" type=\"checkbox\" value=\"true\" id=\"checkIndeterminate\" v-model=\"val\" />\r\n    <label class=\"form-check-label\" for=\"checkIndeterminate\"> Indeterminate checkbox </label>\r\n  </div>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref, onMounted } from 'vue';\r\n\r\nconst val = ref(false);\r\n\r\nonMounted(() => {\r\n  document.getElementById('checkIndeterminate').indeterminate = true;\r\n});\r\n<\/script>\r\n";
// src/docs/forms/checkbox/disabled-status.vue?raw
var disabled_status_default = "<template>\r\n  <div class=\"form-check\">\r\n    <input class=\"form-check-input\" type=\"checkbox\" value=\"1\" id=\"checkDisabled1\" disabled v-model=\"val\" />\r\n    <label class=\"form-check-label\" for=\"checkDisabled1\"> Disabled checkbox 1</label>\r\n  </div>\r\n  <div class=\"form-check\">\r\n    <input class=\"form-check-input\" type=\"checkbox\" value=\"2\" id=\"checkDisabled2\" disabled v-model=\"val\" />\r\n    <label class=\"form-check-label\" for=\"checkDisabled2\"> Disabled checkbox 2</label>\r\n  </div>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst val = ref(['2']);\r\n<\/script>\r\n";
// src/docs/forms/checkbox/inline.vue?raw
var inline_default = "<template>\r\n  <div class=\"form-check form-check-inline\">\r\n    <input class=\"form-check-input\" type=\"checkbox\" id=\"inlineCheckbox1\" value=\"1\" v-model=\"val\" />\r\n    <label class=\"form-check-label\" for=\"inlineCheckbox1\">option1</label>\r\n  </div>\r\n  <div class=\"form-check form-check-inline\">\r\n    <input class=\"form-check-input\" type=\"checkbox\" id=\"inlineCheckbox2\" value=\"2\" v-model=\"val\" />\r\n    <label class=\"form-check-label\" for=\"inlineCheckbox2\">option2</label>\r\n  </div>\r\n  <div class=\"form-check form-check-inline\">\r\n    <input class=\"form-check-input\" type=\"checkbox\" id=\"inlineCheckbox3\" value=\"3\" v-model=\"val\" />\r\n    <label class=\"form-check-label\" for=\"inlineCheckbox3\">option3</label>\r\n  </div>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst val = ref([]);\r\n<\/script>\r\n";
// src/docs/forms/checkbox/reverse.vue?raw
var reverse_default = "<template>\r\n  <div class=\"form-check form-check-reverse\">\r\n    <input class=\"form-check-input\" type=\"checkbox\" value=\"1\" id=\"reverseCheck1\" v-model=\"val\" />\r\n    <label class=\"form-check-label\" for=\"reverseCheck1\"> Reverse checkbox 1 </label>\r\n  </div>\r\n  <div class=\"form-check form-check-reverse\">\r\n    <input class=\"form-check-input\" type=\"checkbox\" value=\"2\" id=\"reverseCheck2\" v-model=\"val\" />\r\n    <label class=\"form-check-label\" for=\"reverseCheck2\"> Reverse checkbox 2 </label>\r\n  </div>\r\n  <div class=\"form-check form-check-reverse\">\r\n    <input class=\"form-check-input\" type=\"checkbox\" id=\"reverseCheck3\" value=\"3\" disabled v-model=\"val\" />\r\n    <label class=\"form-check-label\" for=\"reverseRadio3\">Disabled reverse checkbox</label>\r\n  </div>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst val = ref([]);\r\n<\/script>\r\n";
// src/docs/forms/checkbox/switch.vue?raw
var switch_default = "<template>\r\n  <div class=\"form-check form-switch\">\r\n    <input class=\"form-check-input\" type=\"checkbox\" role=\"switch\" id=\"switchCheckDefault\" value=\"true\" v-model=\"val\" />\r\n    <label class=\"form-check-label\" for=\"switchCheckDefault\">switch checkbox</label>\r\n  </div>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst val = ref(false);\r\n<\/script>\r\n";
// src/docs/forms/checkbox/switch-native.vue?raw
var switch_native_default = "<template>\r\n  <div class=\"form-check form-switch\">\r\n    <input class=\"form-check-input\" type=\"checkbox\" value=\"true\" id=\"checkNativeSwitch\" switch v-model=\"val\" />\r\n    <label class=\"form-check-label\" for=\"checkNativeSwitch\"> Native switch haptics </label>\r\n  </div>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst val = ref(false);\r\n<\/script>\r\n";
// src/docs/forms/checkbox/btn-check.vue?raw
var btn_check_default = "<template>\r\n  <div class=\"btn-group mb-3\" role=\"group\" aria-label=\"Checkbox toggle buttons\">\r\n    <input type=\"checkbox\" class=\"btn-check\" id=\"btn-check-1\" value=\"1\" v-model=\"val\" />\r\n    <label class=\"btn btn-outline-secondary\" for=\"btn-check-1\"> Check button 1 </label>\r\n\r\n    <input type=\"checkbox\" class=\"btn-check\" id=\"btn-check-2\" value=\"2\" v-model=\"val\" />\r\n    <label class=\"btn btn-outline-secondary\" for=\"btn-check-2\"> Check button 2 </label>\r\n\r\n    <input type=\"checkbox\" class=\"btn-check\" id=\"btn-check-3\" value=\"3\" v-model=\"val\" />\r\n    <label class=\"btn btn-outline-secondary\" for=\"btn-check-3\"> Check button 3 </label>\r\n\r\n    <input type=\"checkbox\" class=\"btn-check\" id=\"btn-check-4\" value=\"4\" disabled v-model=\"val\" />\r\n    <label class=\"btn btn-outline-secondary\" for=\"btn-check-4\"> Disabled checkbox </label>\r\n  </div>\r\n\r\n  <div class=\"btn-group\" role=\"group\" aria-label=\"Checkbox toggle buttons\">\r\n    <input type=\"checkbox\" class=\"btn-check\" id=\"btn-check-1\" value=\"1\" v-model=\"val\" />\r\n    <label class=\"btn btn-outline-primary\" for=\"btn-check-1\">\r\n      <BiCheckSquareFill v-if=\"val.includes('1')\" class=\"me-1\" /><BiSquare v-else class=\"me-1\" />Check button 1\r\n    </label>\r\n\r\n    <input type=\"checkbox\" class=\"btn-check\" id=\"btn-check-2\" value=\"2\" v-model=\"val\" />\r\n    <label class=\"btn btn-outline-primary\" for=\"btn-check-2\">\r\n      <BiCheckSquareFill v-if=\"val.includes('2')\" class=\"me-1\" /><BiSquare v-else class=\"me-1\" />Check button 2\r\n    </label>\r\n\r\n    <input type=\"checkbox\" class=\"btn-check\" id=\"btn-check-3\" value=\"3\" v-model=\"val\" />\r\n    <label class=\"btn btn-outline-primary\" for=\"btn-check-3\">\r\n      <BiCheckSquareFill v-if=\"val.includes('3')\" class=\"me-1\" /><BiSquare v-else class=\"me-1\" />Check button 3\r\n    </label>\r\n\r\n    <input type=\"checkbox\" class=\"btn-check\" id=\"btn-check-4\" value=\"4\" disabled v-model=\"val\" />\r\n    <label class=\"btn btn-outline-primary\" for=\"btn-check-4\">\r\n      <BiCheckSquareFill v-if=\"val.includes('4')\" class=\"me-1\" /><BiSquare v-else class=\"me-1\" />Disabled checkbox\r\n    </label>\r\n  </div>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst val = ref([]);\r\n<\/script>\r\n";
// src/docs/forms/checkbox/label-not.vue?raw
var label_not_default = "<template>\r\n  <input class=\"form-check-input\" type=\"checkbox\" value=\"true\" aria-label=\"Select all rows\" v-model=\"val\" />\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst val = ref(false);\r\n<\/script>\r\n";
// src/docs/forms/checkbox/index.vue
var title = "复选框";
var description = "浏览器原生复选框，可用于在一组独立选项中勾选零个或多个，也可单独用于布尔开关（同意条款、记住登录等）；示例结合 Bootstrap 样式类与 Vue 的 v-model 管理选中状态。";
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
			_push(`<!--[--><article class="docs-content"><h1>${ssrInterpolate(title)}</h1><p class="lead">${ssrInterpolate(description)}</p><div class="docs-callout docs-callout-info"> 复选框基于 <a href="https://bootstrap-zh.cn/docs/5.3/forms/checks-radios/">Bootstrap 复选框与单选框</a>。以下示例使用原生 <code>&lt;input type=&quot;checkbox&quot;&gt;</code> 元素，配合 Bootstrap 的 <code>.form-check</code> 等样式类与 Vue 的 <code>v-model</code> 实现，原生属性与 Bootstrap 类名均可直接使用。 </div><h2 id="basic-usage">基础用法<a class="anchor-link" href="#basic-usage" aria-label="基础用法"></a></h2><p> 使用原生 <code>&lt;input type=&quot;checkbox&quot;&gt;</code>，并搭配 <code>.form-check</code> 容器、<code>.form-check-input</code> 输入框和 <code>.form-check-label</code> 标签。每个输入框的 <code>id</code> 应与标签的 <code>for</code> 一致，这样点击标签也能切换选中状态，并提升可访问性。 </p><p class="small text-body-secondary"> 当多个复选框共享同一个 <code>v-model</code> 时，模型应为数组，每个复选框 <code>value</code> 属性的值会作为对应项写入数组；示例初始值 <code>[&#39;1&#39;]</code> 使第一个复选框处于选中状态。单个独立的复选框则通常直接绑定布尔值。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$9, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$10, { code: unref(basic_usage_default) }, null, _parent));
			_push(`<h2 id="indeterminate-status">不确定状态<a class="anchor-link" href="#indeterminate-status" aria-label="不确定状态"></a></h2><p><code>indeterminate</code> 是 DOM 元素的属性而非 HTML 属性，只能通过 JavaScript 设置，用于表示复选框处于“部分选中”的第三种视觉状态，例如全选控制中只选中了部分子项。它不等同于 <code>checked</code> 或 <code>v-model</code> 的值，也不会作为表单值提交。 </p><p class="small text-body-secondary"> 示例在 <code>onMounted</code> 中通过 <code>document.getElementById(&#39;checkIndeterminate&#39;).indeterminate = true</code> 设置该状态，同时使用布尔类型的 <code>v-model</code> 绑定复选框自身是否被勾选。用户点击后浏览器会自动清除 <code>indeterminate</code> 并正常切换选中状态；如需再次显示不确定状态，需要在业务逻辑中重新设置该属性。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$8, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$10, { code: unref(indeterminate_status_default) }, null, _parent));
			_push(`<h2 id="disabled-status">禁用状态<a class="anchor-link" href="#disabled-status" aria-label="禁用状态"></a></h2><p> 在复选框上添加 <code>disabled</code> 布尔属性可使其显示为灰色、移除指针事件并阻止聚焦，其值也不会随表单提交。示例中两个禁用的复选框共享数组 <code>v-model</code>，初始值 <code>[&#39;2&#39;]</code> 使第二个复选框显示为已选中，但用户无法点击修改。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$7, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$10, { code: unref(disabled_status_default) }, null, _parent));
			_push(`<h2 id="inline">行内排列<a class="anchor-link" href="#inline" aria-label="行内排列"></a></h2><p> 在 <code>.form-check</code> 上同时添加 <code>.form-check-inline</code>，可以让多个复选框在同一行水平排列。示例中三个选项共用同一个数组 <code>v-model</code>，<code>value</code> 分别为 <code>1</code>、<code>2</code>、<code>3</code>，勾选结果会以数组形式收集选中项的值。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$6, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$10, { code: unref(inline_default) }, null, _parent));
			_push(`<h2 id="reverse">反向排列<a class="anchor-link" href="#reverse" aria-label="反向排列"></a></h2><p> 在 <code>.form-check</code> 上添加 <code>.form-check-reverse</code> 可将复选框与标签的位置反转，使复选框位于文字右侧，同时保留原有的间距与对齐方式。示例包含两个可用的反向复选框和一个禁用的反向复选框，它们共用数组类型的 <code>v-model</code>。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$5, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$10, { code: unref(reverse_default) }, null, _parent));
			_push(`<h2 id="switch">开关<a class="anchor-link" href="#switch" aria-label="开关"></a></h2><p> 在 <code>.form-check</code> 上添加 <code>.form-switch</code> 即可将复选框显示为开关样式，输入框本身仍是 <code>&lt;input type=&quot;checkbox&quot;&gt;</code>。示例通过 <code>role=&quot;switch&quot;</code> 向辅助技术声明其开关语义，并使用布尔类型的 <code>v-model</code> 绑定开关状态，初始值为 <code>false</code>（关闭）。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$4, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$10, { code: unref(switch_default) }, null, _parent));
			_push(`<h3 id="switch-native">原生开关<a class="anchor-link" href="#switch-native" aria-label="原生开关"></a></h3><p> 在 <code>.form-check.form-switch</code> 的复选框上添加 <code>switch</code> 属性，可在支持该特性的浏览器中启用原生开关控件及其系统交互（例如触感反馈）；不支持的浏览器仍会显示由 <code>.form-switch</code> 提供的样式化开关。示例同样使用布尔类型的 <code>v-model</code> 绑定开关状态，初始值为 <code>false</code>（关闭），该属性不会改变复选框原有的表单语义与键盘操作。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$3, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$10, { code: unref(switch_native_default) }, null, _parent));
			_push(`<h2 id="btn-check">按钮组切换<a class="anchor-link" href="#btn-check" aria-label="按钮组切换"></a></h2><p> 使用 <code>.btn-check</code> 将 <code>&lt;input type=&quot;checkbox&quot;&gt;</code> 与 <code>.btn</code> 样式的 <code>&lt;label&gt;</code> 组合：输入框会被隐藏，点击按钮标签即可切换选中状态，<code>id</code> 与 <code>for</code> 负责关联二者，<code>value</code> 决定写入 <code>v-model</code> 数组的值。输入框需要紧挨对应的按钮标签，Bootstrap 通过相邻兄弟选择器设置选中样式。 </p><p class="small text-body-secondary"> 示例包含两组按钮组，均使用 <code>role=&quot;group&quot;</code> 与 <code>aria-label</code> 提供分组说明。第一组展示默认的 <code>.btn-outline-secondary</code> 按钮样式；第二组使用 <code>.btn-outline-primary</code>，并根据 <code>val.includes(...)</code> 的结果在 <code>BiCheckSquareFill</code> 与 <code>BiSquare</code> 图标之间切换。两组按钮共用同一个数组 <code>v-model</code> 和相同取值，任意一组的选中状态都会同步到另一组；第四项被禁用，无法点击切换。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$2, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$10, { code: unref(btn_check_default) }, null, _parent));
			_push(`<h2 id="label-not">不带标签<a class="anchor-link" href="#label-not" aria-label="不带标签"></a></h2><p> 不需要显示可见标签时（例如表格中的全选复选框），可以单独使用 <code>.form-check-input</code> 而不包裹 <code>.form-check</code>，并添加 <code>aria-label</code> 为辅助技术提供可读名称。示例中的 <code>aria-label=&quot;Select all rows&quot;</code> 应根据实际业务用途调整，复选框使用布尔类型的 <code>v-model</code>，初始为未选中。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$10, { code: unref(label_not_default) }, null, _parent));
			_push(ssrRenderComponent(_sfc_main$11, null, null, _parent));
			_push(`</article><nav${ssrRenderAttrs(mergeProps({
				class: "docs-toc",
				"aria-label": "本页目录"
			}, ssrGetDirectiveProps(_ctx, _directive_scrollspy)))}><ul><li><a href="#basic-usage">基础用法</a></li><li><a href="#indeterminate-status">不确定状态</a></li><li><a href="#disabled-status">禁用状态</a></li><li><a href="#inline">行内排列</a></li><li><a href="#reverse">反向排列</a></li><li><a href="#switch">开关</a><ul><li><a href="#switch-native">原生开关</a></li></ul></li><li><a href="#btn-check">按钮组切换</a></li><li><a href="#label-not">不带标签</a></li></ul></nav><!--]-->`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/checkbox/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export { _sfc_main as default };
