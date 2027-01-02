import { createElementBlock, createElementVNode, markRaw, mergeProps, openBlock, ref, resolveDirective, unref, useSSRContext } from "vue";
import { ssrGetDirectiveProps, ssrGetDynamicModelProps, ssrIncludeBooleanAttr, ssrInterpolate, ssrLooseEqual, ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { t as check_circle_fill_default, u as data_default } from "../main.mjs";
import { n as _sfc_main$7, t as _sfc_main$8 } from "./DocsPager-BIdC0rtp.js";
import { useSeoMeta } from "@unhead/vue";
// src/docs/forms/radio/basic-usage.vue
var _sfc_main$6 = {
	__name: "basic-usage",
	__ssrInlineRender: true,
	setup(__props) {
		const val = ref("1");
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[--><div class="form-check"><input class="form-check-input" type="radio" id="radioDefault1" value="1"${ssrIncludeBooleanAttr(ssrLooseEqual(val.value, "1")) ? " checked" : ""}><label class="form-check-label" for="radioDefault1">Default radio</label></div><div class="form-check"><input class="form-check-input" type="radio" id="radioChecked" value="2"${ssrIncludeBooleanAttr(ssrLooseEqual(val.value, "2")) ? " checked" : ""}><label class="form-check-label" for="radioChecked">Checked radio</label></div><!--]-->`);
		};
	}
};
var _sfc_setup$6 = _sfc_main$6.setup;
_sfc_main$6.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/radio/basic-usage.vue");
	return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
// src/docs/forms/radio/disabled-status.vue
var _sfc_main$5 = {
	__name: "disabled-status",
	__ssrInlineRender: true,
	setup(__props) {
		const val = ref("2");
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[--><div class="form-check"><input class="form-check-input" type="radio" name="radioDisabled" id="radioDisabled" value="1" disabled${ssrIncludeBooleanAttr(ssrLooseEqual(val.value, "1")) ? " checked" : ""}><label class="form-check-label" for="radioDisabled">Disabled radio</label></div><div class="form-check"><input class="form-check-input" type="radio" name="radioDisabled" id="radioCheckedDisabled" value="2" disabled${ssrIncludeBooleanAttr(ssrLooseEqual(val.value, "2")) ? " checked" : ""}><label class="form-check-label" for="radioCheckedDisabled">Disabled checked radio</label></div><!--]-->`);
		};
	}
};
var _sfc_setup$5 = _sfc_main$5.setup;
_sfc_main$5.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/radio/disabled-status.vue");
	return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
// src/docs/forms/radio/inline.vue
var _sfc_main$4 = {
	__name: "inline",
	__ssrInlineRender: true,
	setup(__props) {
		const val = ref("1");
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[--><div class="form-check form-check-inline"><input class="form-check-input" type="radio" name="inlineRadio" id="inlineRadio1" value="1"${ssrIncludeBooleanAttr(ssrLooseEqual(val.value, "1")) ? " checked" : ""}><label class="form-check-label" for="inlineRadio1">Radio 1</label></div><div class="form-check form-check-inline"><input class="form-check-input" type="radio" name="inlineRadio" id="inlineRadio2" value="2"${ssrIncludeBooleanAttr(ssrLooseEqual(val.value, "2")) ? " checked" : ""}><label class="form-check-label" for="inlineRadio2">Radio 2</label></div><div class="form-check form-check-inline"><input class="form-check-input" type="radio" name="inlineRadio" id="inlineRadio3" value="3" disabled${ssrIncludeBooleanAttr(ssrLooseEqual(val.value, "3")) ? " checked" : ""}><label class="form-check-label" for="inlineRadio3">Disabled radio</label></div><!--]-->`);
		};
	}
};
var _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/radio/inline.vue");
	return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
// src/docs/forms/radio/reverse.vue
var _sfc_main$3 = {
	__name: "reverse",
	__ssrInlineRender: true,
	setup(__props) {
		const val = ref("");
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[--><div class="form-check form-check-reverse"><input class="form-check-input" type="radio" id="reverseRadio1" value="1"${ssrIncludeBooleanAttr(ssrLooseEqual(val.value, "1")) ? " checked" : ""}><label class="form-check-label" for="reverseRadio1">Reverse radio 1</label></div><div class="form-check form-check-reverse"><input class="form-check-input" type="radio" id="reverseRadio2" value="2"${ssrIncludeBooleanAttr(ssrLooseEqual(val.value, "2")) ? " checked" : ""}><label class="form-check-label" for="reverseRadio2">Reverse radio 2</label></div><div class="form-check form-check-reverse"><input class="form-check-input" type="radio" id="reverseRadio3" value="3" disabled${ssrIncludeBooleanAttr(ssrLooseEqual(val.value, "3")) ? " checked" : ""}><label class="form-check-label" for="reverseRadio3">Disabled reverse radio</label></div><!--]-->`);
		};
	}
};
var _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/radio/reverse.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
// ~icons/bi/circle
var _hoisted_1 = {
	class: "bi",
	viewBox: "0 0 16 16",
	width: "1em",
	height: "1em"
};
function render(_ctx, _cache) {
	return openBlock(), createElementBlock("svg", _hoisted_1, [..._cache[0] || (_cache[0] = [createElementVNode("path", {
		fill: "currentColor",
		d: "M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16"
	}, null, -1)])]);
}
var circle_default = markRaw({
	name: "bi-circle",
	render
});
// src/docs/forms/radio/btn-check.vue
var _sfc_main$2 = {
	__name: "btn-check",
	__ssrInlineRender: true,
	setup(__props) {
		const val = ref("2");
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BiCheckCircleFill = check_circle_fill_default;
			const _component_BiCircle = circle_default;
			_push(`<!--[--><div class="btn-group mb-3" role="group" aria-label="Radio toggle buttons"><input type="radio" class="btn-check" id="option1" value="1"${ssrIncludeBooleanAttr(ssrLooseEqual(val.value, "1")) ? " checked" : ""}><label class="btn btn-outline-secondary" for="option1">Radio 1</label><input type="radio" class="btn-check" id="option2" value="2"${ssrIncludeBooleanAttr(ssrLooseEqual(val.value, "2")) ? " checked" : ""}><label class="btn btn-outline-secondary" for="option2">Radio 2</label><input type="radio" class="btn-check" id="option3" value="3"${ssrIncludeBooleanAttr(ssrLooseEqual(val.value, "3")) ? " checked" : ""}><label class="btn btn-outline-secondary" for="option3">Radio 3</label><input type="radio" class="btn-check" id="option4" value="4" disabled${ssrIncludeBooleanAttr(ssrLooseEqual(val.value, "4")) ? " checked" : ""}><label class="btn btn-outline-secondary" for="option4">Disabled radio</label></div><div class="btn-group" role="group" aria-label="Radio toggle buttons"><input type="radio" class="btn-check" id="option1" value="1"${ssrIncludeBooleanAttr(ssrLooseEqual(val.value, "1")) ? " checked" : ""}><label class="btn btn-outline-primary" for="option1">`);
			if (val.value === "1") _push(ssrRenderComponent(_component_BiCheckCircleFill, { class: "me-1" }, null, _parent));
			else _push(ssrRenderComponent(_component_BiCircle, { class: "me-1" }, null, _parent));
			_push(`Radio 1 </label><input type="radio" class="btn-check" id="option2" value="2"${ssrIncludeBooleanAttr(ssrLooseEqual(val.value, "2")) ? " checked" : ""}><label class="btn btn-outline-primary" for="option2">`);
			if (val.value === "2") _push(ssrRenderComponent(_component_BiCheckCircleFill, { class: "me-1" }, null, _parent));
			else _push(ssrRenderComponent(_component_BiCircle, { class: "me-1" }, null, _parent));
			_push(`Radio 2 </label><input type="radio" class="btn-check" id="option3" value="3"${ssrIncludeBooleanAttr(ssrLooseEqual(val.value, "3")) ? " checked" : ""}><label class="btn btn-outline-primary" for="option3">`);
			if (val.value === "3") _push(ssrRenderComponent(_component_BiCheckCircleFill, { class: "me-1" }, null, _parent));
			else _push(ssrRenderComponent(_component_BiCircle, { class: "me-1" }, null, _parent));
			_push(`Radio 3 </label><input type="radio" class="btn-check" id="option4" value="4" disabled${ssrIncludeBooleanAttr(ssrLooseEqual(val.value, "4")) ? " checked" : ""}><label class="btn btn-outline-primary" for="option4">`);
			if (val.value === "4") _push(ssrRenderComponent(_component_BiCheckCircleFill, { class: "me-1" }, null, _parent));
			else _push(ssrRenderComponent(_component_BiCircle, { class: "me-1" }, null, _parent));
			_push(`Disabled radio </label></div><!--]-->`);
		};
	}
};
var _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/radio/btn-check.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
// src/docs/forms/radio/label-not.vue
var _sfc_main$1 = {
	__name: "label-not",
	__ssrInlineRender: true,
	setup(__props) {
		const val = ref("");
		return (_ctx, _push, _parent, _attrs) => {
			let _temp0;
			_push(`<input${ssrRenderAttrs((_temp0 = mergeProps({
				class: "form-check-input",
				type: "radio",
				value: "1",
				"aria-label": "Select option 1",
				checked: ssrLooseEqual(val.value, "1")
			}, _attrs), mergeProps(_temp0, ssrGetDynamicModelProps(_temp0, val.value))))}>`);
		};
	}
};
var _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/radio/label-not.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
// src/docs/forms/radio/basic-usage.vue?raw
var basic_usage_default = "<template>\r\n  <div class=\"form-check\">\r\n    <input class=\"form-check-input\" type=\"radio\" id=\"radioDefault1\" value=\"1\" v-model=\"val\" />\r\n    <label class=\"form-check-label\" for=\"radioDefault1\">Default radio</label>\r\n  </div>\r\n  <div class=\"form-check\">\r\n    <input class=\"form-check-input\" type=\"radio\" id=\"radioChecked\" value=\"2\" v-model=\"val\" />\r\n    <label class=\"form-check-label\" for=\"radioChecked\">Checked radio</label>\r\n  </div>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst val = ref('1');\r\n<\/script>\r\n";
// src/docs/forms/radio/disabled-status.vue?raw
var disabled_status_default = "<template>\r\n  <div class=\"form-check\">\r\n    <input class=\"form-check-input\" type=\"radio\" name=\"radioDisabled\" id=\"radioDisabled\" value=\"1\" disabled v-model=\"val\" />\r\n    <label class=\"form-check-label\" for=\"radioDisabled\">Disabled radio</label>\r\n  </div>\r\n  <div class=\"form-check\">\r\n    <input class=\"form-check-input\" type=\"radio\" name=\"radioDisabled\" id=\"radioCheckedDisabled\" value=\"2\" disabled v-model=\"val\" />\r\n    <label class=\"form-check-label\" for=\"radioCheckedDisabled\">Disabled checked radio</label>\r\n  </div>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst val = ref('2');\r\n<\/script>\r\n";
// src/docs/forms/radio/inline.vue?raw
var inline_default = "<template>\r\n  <div class=\"form-check form-check-inline\">\r\n    <input class=\"form-check-input\" type=\"radio\" name=\"inlineRadio\" id=\"inlineRadio1\" value=\"1\" v-model=\"val\" />\r\n    <label class=\"form-check-label\" for=\"inlineRadio1\">Radio 1</label>\r\n  </div>\r\n  <div class=\"form-check form-check-inline\">\r\n    <input class=\"form-check-input\" type=\"radio\" name=\"inlineRadio\" id=\"inlineRadio2\" value=\"2\" v-model=\"val\" />\r\n    <label class=\"form-check-label\" for=\"inlineRadio2\">Radio 2</label>\r\n  </div>\r\n  <div class=\"form-check form-check-inline\">\r\n    <input class=\"form-check-input\" type=\"radio\" name=\"inlineRadio\" id=\"inlineRadio3\" value=\"3\" disabled v-model=\"val\" />\r\n    <label class=\"form-check-label\" for=\"inlineRadio3\">Disabled radio</label>\r\n  </div>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst val = ref('1');\r\n<\/script>\r\n";
// src/docs/forms/radio/reverse.vue?raw
var reverse_default = "<template>\r\n  <div class=\"form-check form-check-reverse\">\r\n    <input class=\"form-check-input\" type=\"radio\" id=\"reverseRadio1\" value=\"1\" v-model=\"val\" />\r\n    <label class=\"form-check-label\" for=\"reverseRadio1\">Reverse radio 1</label>\r\n  </div>\r\n  <div class=\"form-check form-check-reverse\">\r\n    <input class=\"form-check-input\" type=\"radio\" id=\"reverseRadio2\" value=\"2\" v-model=\"val\" />\r\n    <label class=\"form-check-label\" for=\"reverseRadio2\">Reverse radio 2</label>\r\n  </div>\r\n  <div class=\"form-check form-check-reverse\">\r\n    <input class=\"form-check-input\" type=\"radio\" id=\"reverseRadio3\" value=\"3\" disabled v-model=\"val\" />\r\n    <label class=\"form-check-label\" for=\"reverseRadio3\">Disabled reverse radio</label>\r\n  </div>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst val = ref('');\r\n<\/script>\r\n";
// src/docs/forms/radio/btn-check.vue?raw
var btn_check_default = "<template>\r\n  <div class=\"btn-group mb-3\" role=\"group\" aria-label=\"Radio toggle buttons\">\r\n    <input type=\"radio\" class=\"btn-check\" id=\"option1\" value=\"1\" v-model=\"val\" />\r\n    <label class=\"btn btn-outline-secondary\" for=\"option1\">Radio 1</label>\r\n\r\n    <input type=\"radio\" class=\"btn-check\" id=\"option2\" value=\"2\" v-model=\"val\" />\r\n    <label class=\"btn btn-outline-secondary\" for=\"option2\">Radio 2</label>\r\n\r\n    <input type=\"radio\" class=\"btn-check\" id=\"option3\" value=\"3\" v-model=\"val\" />\r\n    <label class=\"btn btn-outline-secondary\" for=\"option3\">Radio 3</label>\r\n\r\n    <input type=\"radio\" class=\"btn-check\" id=\"option4\" value=\"4\" disabled v-model=\"val\" />\r\n    <label class=\"btn btn-outline-secondary\" for=\"option4\">Disabled radio</label>\r\n  </div>\r\n\r\n  <div class=\"btn-group\" role=\"group\" aria-label=\"Radio toggle buttons\">\r\n    <input type=\"radio\" class=\"btn-check\" id=\"option1\" value=\"1\" v-model=\"val\" />\r\n    <label class=\"btn btn-outline-primary\" for=\"option1\"> <BiCheckCircleFill v-if=\"val === '1'\" class=\"me-1\" /><BiCircle v-else class=\"me-1\" />Radio 1 </label>\r\n\r\n    <input type=\"radio\" class=\"btn-check\" id=\"option2\" value=\"2\" v-model=\"val\" />\r\n    <label class=\"btn btn-outline-primary\" for=\"option2\"> <BiCheckCircleFill v-if=\"val === '2'\" class=\"me-1\" /><BiCircle v-else class=\"me-1\" />Radio 2 </label>\r\n\r\n    <input type=\"radio\" class=\"btn-check\" id=\"option3\" value=\"3\" v-model=\"val\" />\r\n    <label class=\"btn btn-outline-primary\" for=\"option3\"> <BiCheckCircleFill v-if=\"val === '3'\" class=\"me-1\" /><BiCircle v-else class=\"me-1\" />Radio 3 </label>\r\n\r\n    <input type=\"radio\" class=\"btn-check\" id=\"option4\" value=\"4\" disabled v-model=\"val\" />\r\n    <label class=\"btn btn-outline-primary\" for=\"option4\">\r\n      <BiCheckCircleFill v-if=\"val === '4'\" class=\"me-1\" /><BiCircle v-else class=\"me-1\" />Disabled radio\r\n    </label>\r\n  </div>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst val = ref('2');\r\n<\/script>\r\n";
// src/docs/forms/radio/label-not.vue?raw
var label_not_default = "<template>\r\n  <input class=\"form-check-input\" type=\"radio\" value=\"1\" aria-label=\"Select option 1\" v-model=\"val\" />\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst val = ref('');\r\n<\/script>\r\n";
// src/docs/forms/radio/index.vue
var title = "单选框";
var description = "浏览器原生单选框，用于让用户从一组互斥选项中只能选择一个值；示例结合 Bootstrap 样式类与 Vue 的 v-model 管理选中状态。";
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
			_push(`<!--[--><article class="docs-content"><h1>${ssrInterpolate(title)}</h1><p class="lead">${ssrInterpolate(description)}</p><div class="docs-callout docs-callout-info"> 单选框基于 <a href="https://bootstrap-zh.cn/docs/5.3/forms/checks-radios/">Bootstrap 复选框与单选框</a>。以下示例使用原生 <code>&lt;input type=&quot;radio&quot;&gt;</code> 元素，配合 Bootstrap 的 <code>.form-check</code> 等样式类与 Vue 的 <code>v-model</code> 实现，原生属性与 Bootstrap 类名均可直接使用。 </div><h2 id="basic-usage">基础用法<a class="anchor-link" href="#basic-usage" aria-label="基础用法"></a></h2><p> 使用原生 <code>&lt;input type=&quot;radio&quot;&gt;</code>，并搭配 <code>.form-check</code> 容器、<code>.form-check-input</code> 输入框和 <code>.form-check-label</code> 标签。每个输入框的 <code>id</code> 应与标签的 <code>for</code> 一致，这样点击标签也能选中对应选项，并提升可访问性。 </p><p class="small text-body-secondary"> 同一组单选框应共用同一个 <code>v-model</code>，<code>v-model</code> 绑定的是当前选中项的 <code>value</code> 字符串，Vue 会自动维护同组单选框的互斥关系。与复选框不同，单选框选中后再次点击已选项不会取消选中，如需恢复未选中状态需由代码修改绑定值。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$6, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$7, { code: unref(basic_usage_default) }, null, _parent));
			_push(`<h2 id="disabled-status">禁用状态<a class="anchor-link" href="#disabled-status" aria-label="禁用状态"></a></h2><p> 在单选框上添加 <code>disabled</code> 布尔属性可使其显示为灰色、移除指针事件并阻止聚焦，其值也不会随表单提交。无论是否选中，都可以应用禁用状态；示例同时展示了未选中与已选中的禁用单选框，但它们都无法被用户修改。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$5, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$7, { code: unref(disabled_status_default) }, null, _parent));
			_push(`<h2 id="inline">行内排列<a class="anchor-link" href="#inline" aria-label="行内排列"></a></h2><p> 在 <code>.form-check</code> 上同时添加 <code>.form-check-inline</code>，可以让多个单选框在同一行水平排列，禁用状态也可以与行内排列组合使用。示例中的三个单选框共用同一个 <code>v-model</code>，其中包含一个处于禁用状态的选项。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$4, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$7, { code: unref(inline_default) }, null, _parent));
			_push(`<h2 id="reverse">反向排列<a class="anchor-link" href="#reverse" aria-label="反向排列"></a></h2><p> 在 <code>.form-check</code> 上添加 <code>.form-check-reverse</code> 可将单选框与标签的位置反转，使单选框位于文字右侧，同时保留原有的间距与对齐方式。示例中的单选框共用同一个 <code>v-model</code>，并包含一个禁用的反向单选框。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$3, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$7, { code: unref(reverse_default) }, null, _parent));
			_push(`<h2 id="btn-check">按钮组切换<a class="anchor-link" href="#btn-check" aria-label="按钮组切换"></a></h2><p> 使用 <code>.btn-check</code> 将 <code>&lt;input type=&quot;radio&quot;&gt;</code> 与 <code>.btn</code> 样式的 <code>&lt;label&gt;</code> 组合：输入框会被隐藏，点击按钮标签即可选择该项，<code>id</code> 与 <code>for</code> 负责关联二者，<code>value</code> 决定写入 <code>v-model</code> 的值。输入框需要紧挨对应的按钮标签，Bootstrap 通过相邻兄弟选择器设置选中样式；同一组单选框由共享的 <code>v-model</code> 保持互斥，只能选中一项。 </p><p class="small text-body-secondary"> 示例包含两组按钮组，均使用 <code>role=&quot;group&quot;</code> 与 <code>aria-label</code> 提供分组说明。第一组使用 <code>.btn-outline-secondary</code> 样式；第二组使用 <code>.btn-outline-primary</code>，并根据 <code>val === &#39;...&#39;</code> 的结果在 <code>BiCheckCircleFill</code> 与 <code>BiCircle</code> 图标之间切换。两组按钮共用同一个 <code>v-model</code> 和相同取值，任意一组的选择都会同步到另一组；每组中的第四项均被禁用，无法点击。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$2, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$7, { code: unref(btn_check_default) }, null, _parent));
			_push(`<h2 id="label-not">不带标签<a class="anchor-link" href="#label-not" aria-label="不带标签"></a></h2><p> 不需要显示可见标签时（例如表格行内的单选按钮），可以单独使用 <code>.form-check-input</code> 而不包裹 <code>.form-check</code>，并添加 <code>aria-label</code> 为辅助技术提供可读名称。示例中的 <code>aria-label=&quot;Select option 1&quot;</code> 应根据实际业务用途调整，并使用 <code>v-model</code> 绑定选中值。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$7, { code: unref(label_not_default) }, null, _parent));
			_push(ssrRenderComponent(_sfc_main$8, null, null, _parent));
			_push(`</article><nav${ssrRenderAttrs(mergeProps({
				class: "docs-toc",
				"aria-label": "本页目录"
			}, ssrGetDirectiveProps(_ctx, _directive_scrollspy)))}><ul><li><a href="#basic-usage">基础用法</a></li><li><a href="#disabled-status">禁用状态</a></li><li><a href="#inline">行内排列</a></li><li><a href="#reverse">反向排列</a></li><li><a href="#btn-check">按钮组切换</a></li><li><a href="#label-not">不带标签</a></li></ul></nav><!--]-->`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/radio/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export { _sfc_main as default };
