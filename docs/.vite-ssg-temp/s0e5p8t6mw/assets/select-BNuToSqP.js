import { mergeProps, ref, resolveDirective, unref, useSSRContext } from "vue";
import { ssrGetDirectiveProps, ssrIncludeBooleanAttr, ssrInterpolate, ssrLooseContain, ssrLooseEqual, ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { n as _sfc_main$5, t as _sfc_main$6 } from "./DocsPager-BIdC0rtp.js";
import { useSeoMeta } from "@unhead/vue";
import { u as data_default } from "../main.mjs";
// src/docs/forms/select/basic-usage.vue
var _sfc_main$4 = {
	__name: "basic-usage",
	__ssrInlineRender: true,
	setup(__props) {
		const val = ref("");
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[--><label for="exampleSelect" class="form-label">选择框标签</label><select id="exampleSelect" class="form-select" aria-label="默认选择框示例"><option value=""${ssrIncludeBooleanAttr(Array.isArray(val.value) ? ssrLooseContain(val.value, "") : ssrLooseEqual(val.value, "")) ? " selected" : ""}>请选择</option><option value="1"${ssrIncludeBooleanAttr(Array.isArray(val.value) ? ssrLooseContain(val.value, "1") : ssrLooseEqual(val.value, "1")) ? " selected" : ""}>选项 1</option><option value="2"${ssrIncludeBooleanAttr(Array.isArray(val.value) ? ssrLooseContain(val.value, "2") : ssrLooseEqual(val.value, "2")) ? " selected" : ""}>选项 2</option><option value="3"${ssrIncludeBooleanAttr(Array.isArray(val.value) ? ssrLooseContain(val.value, "3") : ssrLooseEqual(val.value, "3")) ? " selected" : ""}>选项 3</option></select><!--]-->`);
		};
	}
};
var _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/select/basic-usage.vue");
	return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
// src/docs/forms/select/multiple.vue
var _sfc_main$3 = {
	__name: "multiple",
	__ssrInlineRender: true,
	setup(__props) {
		const val = ref([]);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[--><label for="multipleSelect" class="form-label">多选选择框</label><select id="multipleSelect" class="form-select" multiple size="4" aria-label="多选选择框示例"><option value="1"${ssrIncludeBooleanAttr(Array.isArray(val.value) ? ssrLooseContain(val.value, "1") : ssrLooseEqual(val.value, "1")) ? " selected" : ""}>选项 1</option><option value="2"${ssrIncludeBooleanAttr(Array.isArray(val.value) ? ssrLooseContain(val.value, "2") : ssrLooseEqual(val.value, "2")) ? " selected" : ""}>选项 2</option><option value="3"${ssrIncludeBooleanAttr(Array.isArray(val.value) ? ssrLooseContain(val.value, "3") : ssrLooseEqual(val.value, "3")) ? " selected" : ""}>选项 3</option><option value="4"${ssrIncludeBooleanAttr(Array.isArray(val.value) ? ssrLooseContain(val.value, "4") : ssrLooseEqual(val.value, "4")) ? " selected" : ""}>选项 4</option><option value="5"${ssrIncludeBooleanAttr(Array.isArray(val.value) ? ssrLooseContain(val.value, "5") : ssrLooseEqual(val.value, "5")) ? " selected" : ""}>选项 5</option><option value="6"${ssrIncludeBooleanAttr(Array.isArray(val.value) ? ssrLooseContain(val.value, "6") : ssrLooseEqual(val.value, "6")) ? " selected" : ""}>选项 6</option></select><div class="form-text">按住 Ctrl（Windows、Linux）或 Command（macOS）选择多个选项。</div><output class="d-block mt-2" for="multipleSelect">已选择：${ssrInterpolate(val.value.length ? val.value.join("、") : "无")}</output><!--]-->`);
		};
	}
};
var _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/select/multiple.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
// src/docs/forms/select/size.vue
var _sfc_main$2 = {
	__name: "size",
	__ssrInlineRender: true,
	setup(__props) {
		const val = ref("");
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[--><select class="form-select form-select-lg mb-3" aria-label="大型选择框示例"><option value=""${ssrIncludeBooleanAttr(Array.isArray(val.value) ? ssrLooseContain(val.value, "") : ssrLooseEqual(val.value, "")) ? " selected" : ""}>请选择</option><option value="1"${ssrIncludeBooleanAttr(Array.isArray(val.value) ? ssrLooseContain(val.value, "1") : ssrLooseEqual(val.value, "1")) ? " selected" : ""}>选项 1</option><option value="2"${ssrIncludeBooleanAttr(Array.isArray(val.value) ? ssrLooseContain(val.value, "2") : ssrLooseEqual(val.value, "2")) ? " selected" : ""}>选项 2</option><option value="3"${ssrIncludeBooleanAttr(Array.isArray(val.value) ? ssrLooseContain(val.value, "3") : ssrLooseEqual(val.value, "3")) ? " selected" : ""}>选项 3</option></select><select class="form-select form-select-sm" aria-label="小型选择框示例"><option value=""${ssrIncludeBooleanAttr(Array.isArray(val.value) ? ssrLooseContain(val.value, "") : ssrLooseEqual(val.value, "")) ? " selected" : ""}>请选择</option><option value="1"${ssrIncludeBooleanAttr(Array.isArray(val.value) ? ssrLooseContain(val.value, "1") : ssrLooseEqual(val.value, "1")) ? " selected" : ""}>选项 1</option><option value="2"${ssrIncludeBooleanAttr(Array.isArray(val.value) ? ssrLooseContain(val.value, "2") : ssrLooseEqual(val.value, "2")) ? " selected" : ""}>选项 2</option><option value="3"${ssrIncludeBooleanAttr(Array.isArray(val.value) ? ssrLooseContain(val.value, "3") : ssrLooseEqual(val.value, "3")) ? " selected" : ""}>选项 3</option></select><!--]-->`);
		};
	}
};
var _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/select/size.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
// src/docs/forms/select/disabled-status.vue
var _sfc_main$1 = {
	__name: "disabled-status",
	__ssrInlineRender: true,
	setup(__props) {
		const val = ref("");
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<select${ssrRenderAttrs(mergeProps({
				class: "form-select",
				"aria-label": "禁用的选择框示例",
				disabled: ""
			}, _attrs))}><option value=""${ssrIncludeBooleanAttr(Array.isArray(val.value) ? ssrLooseContain(val.value, "") : ssrLooseEqual(val.value, "")) ? " selected" : ""}>请选择</option><option value="1"${ssrIncludeBooleanAttr(Array.isArray(val.value) ? ssrLooseContain(val.value, "1") : ssrLooseEqual(val.value, "1")) ? " selected" : ""}>选项 1</option><option value="2"${ssrIncludeBooleanAttr(Array.isArray(val.value) ? ssrLooseContain(val.value, "2") : ssrLooseEqual(val.value, "2")) ? " selected" : ""}>选项 2</option><option value="3"${ssrIncludeBooleanAttr(Array.isArray(val.value) ? ssrLooseContain(val.value, "3") : ssrLooseEqual(val.value, "3")) ? " selected" : ""}>选项 3</option></select>`);
		};
	}
};
var _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/select/disabled-status.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
// src/docs/forms/select/basic-usage.vue?raw
var basic_usage_default = "<template>\r\n  <label for=\"exampleSelect\" class=\"form-label\">选择框标签</label>\r\n  <select id=\"exampleSelect\" class=\"form-select\" aria-label=\"默认选择框示例\" v-model=\"val\">\r\n    <option value=\"\">请选择</option>\r\n    <option value=\"1\">选项 1</option>\r\n    <option value=\"2\">选项 2</option>\r\n    <option value=\"3\">选项 3</option>\r\n  </select>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst val = ref('');\r\n<\/script>\r\n";
// src/docs/forms/select/multiple.vue?raw
var multiple_default = "<template>\r\n  <label for=\"multipleSelect\" class=\"form-label\">多选选择框</label>\r\n  <select id=\"multipleSelect\" class=\"form-select\" multiple size=\"4\" aria-label=\"多选选择框示例\" v-model=\"val\">\r\n    <option value=\"1\">选项 1</option>\r\n    <option value=\"2\">选项 2</option>\r\n    <option value=\"3\">选项 3</option>\r\n    <option value=\"4\">选项 4</option>\r\n    <option value=\"5\">选项 5</option>\r\n    <option value=\"6\">选项 6</option>\r\n  </select>\r\n  <div class=\"form-text\">按住 Ctrl（Windows、Linux）或 Command（macOS）选择多个选项。</div>\r\n  <output class=\"d-block mt-2\" for=\"multipleSelect\">已选择：{{ val.length ? val.join('、') : '无' }}</output>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst val = ref([]);\r\n<\/script>\r\n";
// src/docs/forms/select/size.vue?raw
var size_default = "<template>\r\n  <select class=\"form-select form-select-lg mb-3\" aria-label=\"大型选择框示例\" v-model=\"val\">\r\n    <option value=\"\">请选择</option>\r\n    <option value=\"1\">选项 1</option>\r\n    <option value=\"2\">选项 2</option>\r\n    <option value=\"3\">选项 3</option>\r\n  </select>\r\n\r\n  <select class=\"form-select form-select-sm\" aria-label=\"小型选择框示例\" v-model=\"val\">\r\n    <option value=\"\">请选择</option>\r\n    <option value=\"1\">选项 1</option>\r\n    <option value=\"2\">选项 2</option>\r\n    <option value=\"3\">选项 3</option>\r\n  </select>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst val = ref('');\r\n<\/script>\r\n";
// src/docs/forms/select/disabled-status.vue?raw
var disabled_status_default = "<template>\r\n  <select class=\"form-select\" aria-label=\"禁用的选择框示例\" disabled v-model=\"val\">\r\n    <option value=\"\">请选择</option>\r\n    <option value=\"1\">选项 1</option>\r\n    <option value=\"2\">选项 2</option>\r\n    <option value=\"3\">选项 3</option>\r\n  </select>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst val = ref('');\r\n<\/script>\r\n";
// src/docs/forms/select/index.vue
var title = "选择框";
var description = "浏览器原生提供的下拉选择控件，可用于从一组预定义选项中选择单个或多个值，绑定值对应 option 的 value 属性。";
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
			_push(`<!--[--><article class="docs-content"><h1>${ssrInterpolate(title)}</h1><p class="lead">${ssrInterpolate(description)}</p><div class="docs-callout docs-callout-info"> 选择框基于 <a href="https://bootstrap-zh.cn/docs/5.3/forms/select/">Bootstrap 选择框</a>。以下示例使用原生 <code>&lt;select&gt;</code> 元素，配合 Bootstrap 的 <code>.form-select</code> 样式类与 Vue 的 <code>v-model</code> 实现，原生属性与 Bootstrap 类名均可直接使用。 </div><h2 id="basic-usage">基础用法<a class="anchor-link" href="#basic-usage" aria-label="基础用法"></a></h2><p> 使用原生 <code>&lt;select&gt;</code> 元素并添加 <code>.form-select</code> 样式类，即可获得 Bootstrap 自定义的下拉选择框样式。示例通过 <code>&lt;label&gt;</code> 的 <code>for</code> 属性关联 <code>&lt;select&gt;</code> 的 <code>id</code>，使用 <code>v-model</code> 绑定所选 <code>&lt;option&gt;</code> 的 <code>value</code>；初始值 <code>&#39;&#39;</code> 对应“请选择”选项。 </p><p class="small text-body-secondary"><code>.form-select</code> 自定义的是选择框本身的外观和右侧箭头，展开后的选项列表由浏览器和操作系统渲染，样式可能因平台而异。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$4, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$5, { code: unref(basic_usage_default) }, null, _parent));
			_push(`<h2 id="multiple">多选选择框<a class="anchor-link" href="#multiple" aria-label="多选选择框"></a></h2><p> 添加 <code>multiple</code> 属性后，用户可以同时选择多个选项；配合 <code>size=&quot;4&quot;</code> 可以设置同时可见的选项行数，此时选择框以列表框形式展示。使用 <code>v-model</code> 时应将绑定值初始化为数组，未选中任何选项时为空数组；示例中的绑定值为所选 <code>&lt;option&gt;</code> 的 <code>value</code> 组成的字符串数组。桌面端按住 <kbd>Ctrl</kbd>（Windows、Linux）或 <kbd>Command</kbd>（macOS）点击可追加或取消单个选项，按住 <kbd>Shift</kbd> 点击可选择连续范围。 </p><p class="small text-body-secondary"> 示例通过 <code>.form-text</code> 显示操作提示，并使用 <code>&lt;output&gt;</code> 实时展示已选择的选项值，多个值以顿号连接，未选择时显示“无”。触屏设备上的多选交互方式取决于操作系统。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$3, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$5, { code: unref(multiple_default) }, null, _parent));
			_push(`<h2 id="size">尺寸<a class="anchor-link" href="#size" aria-label="尺寸"></a></h2><p> 使用 <code>.form-select-lg</code> 和 <code>.form-select-sm</code> 调整选择框的高度、内边距和字号，以匹配同样尺寸的 <code>.form-control-lg</code> 与 <code>.form-control-sm</code>；不添加尺寸类时为默认大小。示例展示了大、小两种尺寸，两个选择框共用同一个 <code>v-model</code> 绑定值。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$2, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$5, { code: unref(size_default) }, null, _parent));
			_push(`<h2 id="disabled-status">禁用状态<a class="anchor-link" href="#disabled-status" aria-label="禁用状态"></a></h2><p> 在选择框上添加 <code>disabled</code> 布尔属性可使其显示为灰色、移除指针事件并阻止聚焦，其值也不会随表单提交。示例通过 <code>v-model</code> 绑定了初始值 <code>&#39;&#39;</code>（对应“请选择”），但用户无法展开或更改选项；由于没有可见的 <code>&lt;label&gt;</code>，示例使用 <code>aria-label</code> 提供可访问名称。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$5, { code: unref(disabled_status_default) }, null, _parent));
			_push(ssrRenderComponent(_sfc_main$6, null, null, _parent));
			_push(`</article><nav${ssrRenderAttrs(mergeProps({
				class: "docs-toc",
				"aria-label": "本页目录"
			}, ssrGetDirectiveProps(_ctx, _directive_scrollspy)))}><ul><li><a href="#basic-usage">基础用法</a></li><li><a href="#multiple">多选选择框</a></li><li><a href="#size">尺寸</a></li><li><a href="#disabled-status">禁用状态</a></li></ul></nav><!--]-->`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/select/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export { _sfc_main as default };
