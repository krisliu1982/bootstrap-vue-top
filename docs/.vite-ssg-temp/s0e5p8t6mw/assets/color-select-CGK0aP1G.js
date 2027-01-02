import { mergeProps, ref, resolveDirective, unref, useSSRContext } from "vue";
import { ssrGetDirectiveProps, ssrGetDynamicModelProps, ssrInterpolate, ssrRenderAttr, ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { n as _sfc_main$4, t as _sfc_main$5 } from "./DocsPager-BIdC0rtp.js";
import { useSeoMeta } from "@unhead/vue";
import { u as data_default } from "../main.mjs";
// src/docs/forms/color-select/basic-usage.vue
var _sfc_main$3 = {
	__name: "basic-usage",
	__ssrInlineRender: true,
	setup(__props) {
		const colorVal = ref("#563d7c");
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[--><div class="mb-3"><label for="exampleColorInput1" class="form-label">Color picker</label><input type="color" class="form-control form-control-color" id="exampleColorInput1"${ssrRenderAttr("value", colorVal.value)} title="Choose your color"></div><output>Value : ${ssrInterpolate(colorVal.value)}</output><!--]-->`);
		};
	}
};
var _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/color-select/basic-usage.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
// src/docs/forms/color-select/size.vue
var _sfc_main$2 = {
	__name: "size",
	__ssrInlineRender: true,
	setup(__props) {
		const colorVal = ref("#563d7c");
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "hstack gap-3" }, _attrs))}><input class="form-control form-control-color form-control-lg" type="color" title="Choose your color"${ssrRenderAttr("value", colorVal.value)}><input class="form-control form-control-color" type="color" title="Choose your color"${ssrRenderAttr("value", colorVal.value)}><input class="form-control form-control-color form-control-sm" type="color" title="Choose your color"${ssrRenderAttr("value", colorVal.value)}></div>`);
		};
	}
};
var _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/color-select/size.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
// src/docs/forms/color-select/disabled-status.vue
var _sfc_main$1 = {
	__name: "disabled-status",
	__ssrInlineRender: true,
	setup(__props) {
		const colorVal = ref("#563d7c");
		return (_ctx, _push, _parent, _attrs) => {
			let _temp0;
			_push(`<input${ssrRenderAttrs((_temp0 = mergeProps({
				class: "form-control form-control-color",
				type: "color",
				title: "Choose your color",
				disabled: "",
				value: colorVal.value
			}, _attrs), mergeProps(_temp0, ssrGetDynamicModelProps(_temp0, colorVal.value))))}>`);
		};
	}
};
var _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/color-select/disabled-status.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
// src/docs/forms/color-select/basic-usage.vue?raw
var basic_usage_default = "<template>\r\n  <div class=\"mb-3\">\r\n    <label for=\"exampleColorInput1\" class=\"form-label\">Color picker</label>\r\n    <input type=\"color\" class=\"form-control form-control-color\" id=\"exampleColorInput1\" v-model=\"colorVal\" title=\"Choose your color\" />\r\n  </div>\r\n\r\n  <output>Value : {{ colorVal }}</output>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst colorVal = ref('#563d7c');\r\n<\/script>\r\n";
// src/docs/forms/color-select/size.vue?raw
var size_default = "<template>\r\n  <div class=\"hstack gap-3\">\r\n    <input class=\"form-control form-control-color form-control-lg\" type=\"color\" title=\"Choose your color\" v-model=\"colorVal\" />\r\n    <input class=\"form-control form-control-color\" type=\"color\" title=\"Choose your color\" v-model=\"colorVal\" />\r\n    <input class=\"form-control form-control-color form-control-sm\" type=\"color\" title=\"Choose your color\" v-model=\"colorVal\" />\r\n  </div>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst colorVal = ref('#563d7c');\r\n<\/script>\r\n";
// src/docs/forms/color-select/disabled-status.vue?raw
var disabled_status_default = "<template>\r\n  <input class=\"form-control form-control-color\" type=\"color\" title=\"Choose your color\" disabled v-model=\"colorVal\" />\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst colorVal = ref('#563d7c');\r\n<\/script>\r\n";
// src/docs/forms/color-select/index.vue
var title = "颜色选择器";
var description = "浏览器原生提供的颜色选择器控件，无需第三方库即可让用户选择颜色，绑定值为十六进制颜色字符串，适用于主题色、标签色等颜色设置场景。";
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
			_push(`<!--[--><article class="docs-content"><h1>${ssrInterpolate(title)}</h1><p class="lead">${ssrInterpolate(description)}</p><div class="docs-callout docs-callout-info"> 颜色选择器基于 <a href="https://bootstrap-zh.cn/docs/5.3/forms/form-control">Bootstrap 表单控件</a>。以下示例使用原生 <code>&lt;input type=&quot;color&quot;&gt;</code> 元素，配合 Bootstrap 的 <code>.form-control</code>、<code>.form-control-color</code> 样式类与 Vue 的 <code>v-model</code> 实现，原生属性与 Bootstrap 类名均可直接使用。 </div><h2 id="basic-usage">基础用法<a class="anchor-link" href="#basic-usage" aria-label="基础用法"></a></h2><p> 使用原生 <code>&lt;input type=&quot;color&quot;&gt;</code> 元素并添加 <code>.form-control</code> 和 <code>.form-control-color</code> 样式类，即可创建原生颜色选择器。示例通过 <code>&lt;label&gt;</code> 的 <code>for</code> 属性关联输入框的 <code>id</code>，使用 <code>v-model</code> 绑定颜色值，并在下方 <code>&lt;output&gt;</code> 中实时显示当前值；<code>title</code> 属性用于提供悬停提示。 </p><p class="small text-body-secondary"><code>&lt;input type=&quot;color&quot;&gt;</code> 的值为 <code>#rrggbb</code> 格式的十六进制颜色字符串，不支持透明度；省略值或设置无效值时会回退为 <code>#000000</code>。原生取色器的界面和交互由浏览器与操作系统决定。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$3, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$4, { code: unref(basic_usage_default) }, null, _parent));
			_push(`<h2 id="size">尺寸<a class="anchor-link" href="#size" aria-label="尺寸"></a></h2><p> 使用 <code>.form-control-lg</code> 和 <code>.form-control-sm</code> 调整颜色选择器的高度；不添加尺寸类时为默认大小。示例按大、默认、小三种尺寸横向排列，三个输入框共用同一个 <code>v-model</code> 绑定值，选择任意一个颜色时其他输入框的颜色会同步更新。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$2, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$4, { code: unref(size_default) }, null, _parent));
			_push(`<h2 id="disabled-status">禁用状态<a class="anchor-link" href="#disabled-status" aria-label="禁用状态"></a></h2><p> 在颜色选择器上添加 <code>disabled</code> 布尔属性可使其显示为灰色、移除指针事件并阻止聚焦，其值也不会随表单提交。示例中的输入框仍通过 <code>v-model</code> 绑定了初始颜色 <code>#563d7c</code>，但用户无法打开取色器修改它。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$4, { code: unref(disabled_status_default) }, null, _parent));
			_push(ssrRenderComponent(_sfc_main$5, null, null, _parent));
			_push(`</article><nav${ssrRenderAttrs(mergeProps({
				class: "docs-toc",
				"aria-label": "本页目录"
			}, ssrGetDirectiveProps(_ctx, _directive_scrollspy)))}><ul><li><a href="#basic-usage">基础用法</a></li><li><a href="#size">尺寸</a></li><li><a href="#disabled-status">禁用状态</a></li></ul></nav><!--]-->`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/color-select/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export { _sfc_main as default };
