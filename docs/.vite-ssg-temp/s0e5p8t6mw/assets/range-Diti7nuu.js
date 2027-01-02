import { mergeProps, ref, resolveDirective, unref, useSSRContext } from "vue";
import { ssrGetDirectiveProps, ssrGetDynamicModelProps, ssrInterpolate, ssrRenderAttr, ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { n as _sfc_main$7, t as _sfc_main$8 } from "./DocsPager-BIdC0rtp.js";
import { useSeoMeta } from "@unhead/vue";
import { u as data_default } from "../main.mjs";
// src/docs/forms/range/basic-usage.vue
var _sfc_main$6 = {
	__name: "basic-usage",
	__ssrInlineRender: true,
	setup(__props) {
		const val = ref(50);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[--><label for="range1" class="form-label">Example range</label><input type="range" class="form-range" id="range1"${ssrRenderAttr("value", val.value)}><!--]-->`);
		};
	}
};
var _sfc_setup$6 = _sfc_main$6.setup;
_sfc_main$6.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/range/basic-usage.vue");
	return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
// src/docs/forms/range/disabled-status.vue
var _sfc_main$5 = {
	__name: "disabled-status",
	__ssrInlineRender: true,
	setup(__props) {
		const val = ref(50);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[--><label for="disabledRange" class="form-label">Disabled range</label><input type="range" class="form-range" id="disabledRange" disabled${ssrRenderAttr("value", val.value)}><!--]-->`);
		};
	}
};
var _sfc_setup$5 = _sfc_main$5.setup;
_sfc_main$5.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/range/disabled-status.vue");
	return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
// src/docs/forms/range/min-max.vue
var _sfc_main$4 = {
	__name: "min-max",
	__ssrInlineRender: true,
	setup(__props) {
		const val = ref(0);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[--><label for="range2" class="form-label">Example range</label><input type="range" class="form-range" min="0" max="5" id="range2"${ssrRenderAttr("value", val.value)}><output class="d-block mt-2" for="range2">当前值：${ssrInterpolate(val.value)}</output><!--]-->`);
		};
	}
};
var _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/range/min-max.vue");
	return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
// src/docs/forms/range/step.vue
var _sfc_main$3 = {
	__name: "step",
	__ssrInlineRender: true,
	setup(__props) {
		const val = ref(0);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[--><label for="range3" class="form-label">Example range</label><input type="range" class="form-range" min="0" max="5" step="0.5" id="range3"${ssrRenderAttr("value", val.value)}><output class="d-block mt-2" for="range3">当前值：${ssrInterpolate(val.value)}</output><!--]-->`);
		};
	}
};
var _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/range/step.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
// src/docs/forms/range/output-value.vue
var _sfc_main$2 = {
	__name: "output-value",
	__ssrInlineRender: true,
	setup(__props) {
		const val = ref(50);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[--><label for="outputRange" class="form-label d-flex justify-content-between"><span>Volume</span><output for="outputRange">${ssrInterpolate(val.value)}</output></label><input type="range" class="form-range" id="outputRange" min="0" max="100"${ssrRenderAttr("value", val.value)}><!--]-->`);
		};
	}
};
var _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/range/output-value.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
// src/docs/forms/range/label-not.vue
var _sfc_main$1 = {
	__name: "label-not",
	__ssrInlineRender: true,
	setup(__props) {
		const val = ref(50);
		return (_ctx, _push, _parent, _attrs) => {
			let _temp0;
			_push(`<input${ssrRenderAttrs((_temp0 = mergeProps({
				type: "range",
				class: "form-range",
				"aria-label": "Volume",
				value: val.value
			}, _attrs), mergeProps(_temp0, ssrGetDynamicModelProps(_temp0, val.value))))}>`);
		};
	}
};
var _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/range/label-not.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
// src/docs/forms/range/basic-usage.vue?raw
var basic_usage_default = "<template>\r\n  <label for=\"range1\" class=\"form-label\">Example range</label>\r\n  <input type=\"range\" class=\"form-range\" id=\"range1\" v-model.number=\"val\" />\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst val = ref(50);\r\n<\/script>\r\n";
// src/docs/forms/range/disabled-status.vue?raw
var disabled_status_default = "<template>\r\n  <label for=\"disabledRange\" class=\"form-label\">Disabled range</label>\r\n  <input type=\"range\" class=\"form-range\" id=\"disabledRange\" disabled v-model.number=\"val\" />\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst val = ref(50);\r\n<\/script>\r\n";
// src/docs/forms/range/min-max.vue?raw
var min_max_default = "<template>\r\n  <label for=\"range2\" class=\"form-label\">Example range</label>\r\n  <input type=\"range\" class=\"form-range\" min=\"0\" max=\"5\" id=\"range2\" v-model.number=\"val\" />\r\n  <output class=\"d-block mt-2\" for=\"range2\">当前值：{{ val }}</output>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst val = ref(0);\r\n<\/script>\r\n";
// src/docs/forms/range/step.vue?raw
var step_default = "<template>\r\n  <label for=\"range3\" class=\"form-label\">Example range</label>\r\n  <input type=\"range\" class=\"form-range\" min=\"0\" max=\"5\" step=\"0.5\" id=\"range3\" v-model.number=\"val\" />\r\n  <output class=\"d-block mt-2\" for=\"range3\">当前值：{{ val }}</output>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst val = ref(0);\r\n<\/script>\r\n";
// src/docs/forms/range/output-value.vue?raw
var output_value_default = "<template>\r\n  <label for=\"outputRange\" class=\"form-label d-flex justify-content-between\">\r\n    <span>Volume</span>\r\n    <output for=\"outputRange\">{{ val }}</output>\r\n  </label>\r\n  <input type=\"range\" class=\"form-range\" id=\"outputRange\" min=\"0\" max=\"100\" v-model.number=\"val\" />\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst val = ref(50);\r\n<\/script>\r\n";
// src/docs/forms/range/label-not.vue?raw
var label_not_default = "<template>\r\n  <input type=\"range\" class=\"form-range\" aria-label=\"Volume\" v-model.number=\"val\" />\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst val = ref(50);\r\n<\/script>\r\n";
// src/docs/forms/range/index.vue
var title = "范围滑块";
var description = "浏览器原生范围滑块，用于在连续或离散的数值区间内选择一个值，典型场景包括音量、亮度、价格筛选等；示例结合 Bootstrap 样式类与 Vue 的 v-model 绑定数值。";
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
			_push(`<!--[--><article class="docs-content"><h1>${ssrInterpolate(title)}</h1><p class="lead">${ssrInterpolate(description)}</p><div class="docs-callout docs-callout-info"> 范围滑块基于 <a href="https://bootstrap-zh.cn/docs/5.3/forms/range/">Bootstrap 范围滑块</a>。以下示例使用原生 <code>&lt;input type=&quot;range&quot;&gt;</code> 元素，配合 Bootstrap 的 <code>.form-range</code> 样式类与 Vue 的 <code>v-model</code> 实现，原生属性与 Bootstrap 类名均可直接使用。 </div><h2 id="basic-usage">基础用法<a class="anchor-link" href="#basic-usage" aria-label="基础用法"></a></h2><p> 使用原生 <code>&lt;input type=&quot;range&quot;&gt;</code> 并添加 <code>.form-range</code> 样式类，即可创建跨浏览器外观一致的范围滑块，并通过 <code>v-model</code> 绑定当前值。示例通过 <code>&lt;label&gt;</code> 的 <code>for</code> 属性关联滑块的 <code>id</code>，点击标签即可聚焦滑块，同时提升可访问性。 </p><p class="small text-body-secondary"><code>&lt;input type=&quot;range&quot;&gt;</code> 默认最小值为 <code>0</code>、最大值为 <code>100</code>、步长为 <code>1</code>，支持鼠标或触屏拖动以及键盘方向键调整。示例均使用 <code>v-model.number</code>：滑块的原始 <code>value</code> 是字符串，添加 <code>.number</code> 修饰符后 Vue 会将其转换为数字，便于直接比较或计算。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$6, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$7, { code: unref(basic_usage_default) }, null, _parent));
			_push(`<h2 id="disabled-status">禁用状态<a class="anchor-link" href="#disabled-status" aria-label="禁用状态"></a></h2><p> 在滑块上添加 <code>disabled</code> 布尔属性可禁用滑块，阻止鼠标或触屏拖动及键盘操作，并应用 Bootstrap 的禁用样式；其值也不会随表单提交。示例同样通过 <code>&lt;label&gt;</code> 的 <code>for</code> 与滑块的 <code>id</code> 关联标签。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$5, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$7, { code: unref(disabled_status_default) }, null, _parent));
			_push(`<h2 id="min-max">最小值和最大值<a class="anchor-link" href="#min-max" aria-label="最小值和最大值"></a></h2><p> 使用 <code>min</code> 和 <code>max</code> 属性指定滑块允许选择的最小值和最大值，未设置时默认为 <code>0</code> 和 <code>100</code>。示例将范围限制为 <code>0</code> 到 <code>5</code>，并通过 <code>&lt;output&gt;</code> 实时显示当前值；<code>&lt;output&gt;</code> 的 <code>for</code> 属性与滑块的 <code>id</code> 对应，用于建立二者的关联。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$4, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$7, { code: unref(min_max_default) }, null, _parent));
			_push(`<h2 id="step">步长<a class="anchor-link" href="#step" aria-label="步长"></a></h2><p> 使用 <code>step</code> 属性指定相邻可选值之间的间隔，未设置时默认为 <code>1</code>。示例将范围限制为 <code>0</code> 到 <code>5</code>，并将步长设为 <code>0.5</code>，因此可选值为 <code>0</code>、<code>0.5</code>、<code>1</code> …… <code>5</code>；当前值同样通过 <code>&lt;output&gt;</code> 实时展示。示例使用 <code>v-model.number</code>，保证绑定值为数字类型，便于直接参与计算或展示。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$3, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$7, { code: unref(step_default) }, null, _parent));
			_push(`<h2 id="output-value">显示当前值<a class="anchor-link" href="#output-value" aria-label="显示当前值"></a></h2><p> 使用 <code>&lt;output&gt;</code> 元素可以实时展示滑块的当前值，并通过 <code>for</code> 属性关联滑块的 <code>id</code>。示例将 <code>&lt;output&gt;</code> 放在 <code>&lt;label&gt;</code> 内，再利用 <code>.d-flex</code> 与 <code>.justify-content-between</code> 让标签文字和当前值分居左右两侧；其滑块设置了 <code>min=&quot;0&quot;</code> 和 <code>max=&quot;100&quot;</code>，适合音量等百分比场景。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$2, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$7, { code: unref(output_value_default) }, null, _parent));
			_push(`<h2 id="label-not">不带标签<a class="anchor-link" href="#label-not" aria-label="不带标签"></a></h2><p> 不需要显示可见标签时，可以直接使用 <code>.form-range</code> 并通过 <code>aria-label</code> 为辅助技术提供可读名称。示例中的 <code>aria-label=&quot;Volume&quot;</code> 用于表明这是一个音量滑块，实际使用时应替换为与滑块用途相符的文字，并同样使用 <code>v-model.number</code> 绑定数值。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$7, { code: unref(label_not_default) }, null, _parent));
			_push(ssrRenderComponent(_sfc_main$8, null, null, _parent));
			_push(`</article><nav${ssrRenderAttrs(mergeProps({
				class: "docs-toc",
				"aria-label": "本页目录"
			}, ssrGetDirectiveProps(_ctx, _directive_scrollspy)))}><ul><li><a href="#basic-usage">基础用法</a></li><li><a href="#disabled-status">禁用状态</a></li><li><a href="#min-max">最小值和最大值</a></li><li><a href="#step">步长</a></li><li><a href="#output-value">显示当前值</a></li><li><a href="#label-not">不带标签</a></li></ul></nav><!--]-->`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/range/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export { _sfc_main as default };
