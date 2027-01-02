import { mergeProps, nextTick, onMounted, ref, resolveDirective, unref, useSSRContext, watch } from "vue";
import { ssrGetDirectiveProps, ssrInterpolate, ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { n as _sfc_main$11, t as _sfc_main$12 } from "./DocsPager-BIdC0rtp.js";
import { useSeoMeta } from "@unhead/vue";
import { u as data_default } from "../main.mjs";
// src/docs/forms/textarea/basic-usage.vue
var _sfc_main$10 = {
	__name: "basic-usage",
	__ssrInlineRender: true,
	setup(__props) {
		const message = ref("");
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<textarea${ssrRenderAttrs(mergeProps({
				class: "form-control",
				placeholder: "Please input",
				rows: "3"
			}, _attrs), "textarea")}>${ssrInterpolate(message.value)}</textarea>`);
		};
	}
};
var _sfc_setup$10 = _sfc_main$10.setup;
_sfc_main$10.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/textarea/basic-usage.vue");
	return _sfc_setup$10 ? _sfc_setup$10(props, ctx) : void 0;
};
// src/docs/forms/textarea/with-label.vue
var _sfc_main$9 = {
	__name: "with-label",
	__ssrInlineRender: true,
	setup(__props) {
		const message = ref("");
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[--><div class="mb-3"><label for="message" class="form-label">Message</label><textarea id="message" class="form-control" placeholder="form-label">${ssrInterpolate(message.value)}</textarea></div><div class="row mb-3"><label for="colFormLabelSm" class="col-sm-2 col-form-label col-form-label-sm">Message</label><div class="col-sm-10"><textarea id="colFormLabelSm" class="form-control form-control-sm" placeholder="col-form-label-sm">${ssrInterpolate(message.value)}</textarea></div></div><div class="row mb-3"><label for="colFormLabel" class="col-sm-2 col-form-label">Message</label><div class="col-sm-10"><textarea id="colFormLabel" class="form-control" placeholder="col-form-label">${ssrInterpolate(message.value)}</textarea></div></div><div class="row mb-3"><label for="colFormLabelLg" class="col-sm-2 col-form-label col-form-label-lg">Message</label><div class="col-sm-10"><textarea id="colFormLabelLg" class="form-control form-control-lg" placeholder="col-form-label-lg">${ssrInterpolate(message.value)}</textarea></div></div><!--]-->`);
		};
	}
};
var _sfc_setup$9 = _sfc_main$9.setup;
_sfc_main$9.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/textarea/with-label.vue");
	return _sfc_setup$9 ? _sfc_setup$9(props, ctx) : void 0;
};
// src/docs/forms/textarea/float-label.vue
var _sfc_main$8 = {
	__name: "float-label",
	__ssrInlineRender: true,
	setup(__props) {
		const message = ref("");
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "form-floating" }, _attrs))}><textarea class="form-control" id="floatingTextarea" placeholder="Please input" style="height:100px;">${ssrInterpolate(message.value)}</textarea><label for="floatingTextarea">Message</label></div>`);
		};
	}
};
var _sfc_setup$8 = _sfc_main$8.setup;
_sfc_main$8.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/textarea/float-label.vue");
	return _sfc_setup$8 ? _sfc_setup$8(props, ctx) : void 0;
};
// src/docs/forms/textarea/size.vue
var _sfc_main$7 = {
	__name: "size",
	__ssrInlineRender: true,
	setup(__props) {
		const message = ref("");
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "vstack gap-3" }, _attrs))}><textarea class="form-control form-control-lg" placeholder=".form-control-lg">${ssrInterpolate(message.value)}</textarea><textarea class="form-control" placeholder="Default input">${ssrInterpolate(message.value)}</textarea><textarea class="form-control form-control-sm" placeholder=".form-control-sm">${ssrInterpolate(message.value)}</textarea></div>`);
		};
	}
};
var _sfc_setup$7 = _sfc_main$7.setup;
_sfc_main$7.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/textarea/size.vue");
	return _sfc_setup$7 ? _sfc_setup$7(props, ctx) : void 0;
};
// src/docs/forms/textarea/text-tip.vue
var _sfc_main$6 = {
	__name: "text-tip",
	__ssrInlineRender: true,
	setup(__props) {
		const message = ref("");
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[--><label for="helpTextarea" class="form-label">Message</label><textarea type="message" id="helpTextarea" class="form-control" placeholder="Please input" aria-describedby="messageHelpBlock">${ssrInterpolate(message.value)}</textarea><div id="messageHelpBlock" class="form-text">帮助文本提示</div><!--]-->`);
		};
	}
};
var _sfc_setup$6 = _sfc_main$6.setup;
_sfc_main$6.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/textarea/text-tip.vue");
	return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
// src/docs/forms/textarea/disabled-status.vue
var _sfc_main$5 = {
	__name: "disabled-status",
	__ssrInlineRender: true,
	setup(__props) {
		const message1 = ref("Disabled textarea");
		const message2 = ref("Disabled readonly textarea");
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "vstack gap-3" }, _attrs))}><textarea class="form-control" placeholder="Please input" disabled>${ssrInterpolate(message1.value)}</textarea><textarea class="form-control" placeholder="Please input" disabled readonly>${ssrInterpolate(message2.value)}</textarea></div>`);
		};
	}
};
var _sfc_setup$5 = _sfc_main$5.setup;
_sfc_main$5.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/textarea/disabled-status.vue");
	return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
// src/docs/forms/textarea/readonly-status.vue
var _sfc_main$4 = {
	__name: "readonly-status",
	__ssrInlineRender: true,
	setup(__props) {
		const inputVal = ref("Readonly input here...");
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<textarea${ssrRenderAttrs(mergeProps({
				class: "form-control",
				placeholder: "Please input",
				readonly: ""
			}, _attrs), "textarea")}>${ssrInterpolate(inputVal.value)}</textarea>`);
		};
	}
};
var _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/textarea/readonly-status.vue");
	return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
// src/docs/forms/textarea/group.vue
var _sfc_main$3 = {
	__name: "group",
	__ssrInlineRender: true,
	setup(__props) {
		const message = ref("");
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[--><div class="input-group mb-3"><span class="input-group-text" id="addon1">@</span><textarea class="form-control" placeholder="Message" aria-label="Message" aria-describedby="addon1">${ssrInterpolate(message.value)}</textarea></div><div class="input-group mb-3"><span class="input-group-text">@</span><div class="form-floating"><textarea type="text" class="form-control" id="floatingAddon" placeholder="Message">${ssrInterpolate(message.value)}</textarea><label for="floatingAddon">Message</label></div></div><!--]-->`);
		};
	}
};
var _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/textarea/group.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
// src/docs/forms/textarea/input-len-limit.vue
var _sfc_main$2 = {
	__name: "input-len-limit",
	__ssrInlineRender: true,
	setup(__props) {
		const message = ref("");
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(_attrs)}><textarea class="form-control" maxlength="200" placeholder="Please input">${ssrInterpolate(message.value)}</textarea><div class="form-text text-end text-body-secondary">${ssrInterpolate(message.value.length)}/200</div></div>`);
		};
	}
};
var _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/textarea/input-len-limit.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
// src/docs/forms/textarea/autosize.vue
var maxRows = 10;
var _sfc_main$1 = {
	__name: "autosize",
	__ssrInlineRender: true,
	setup(__props) {
		const message = ref("");
		const textareaRef = ref(null);
		function getMaxHeight(el) {
			const cs = getComputedStyle(el);
			const lineHeight = parseFloat(cs.lineHeight);
			const paddingY = parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom);
			const borderY = parseFloat(cs.borderTopWidth) + parseFloat(cs.borderBottomWidth);
			return lineHeight * maxRows + paddingY + borderY;
		}
		function resize() {
			const el = textareaRef.value;
			const maxHeight = getMaxHeight(el);
			el.style.height = "auto";
			el.style.height = Math.min(el.scrollHeight, maxHeight) + "px";
			el.style.overflowY = el.scrollHeight > maxHeight ? "auto" : "hidden";
		}
		onMounted(() => {
			nextTick(resize);
		});
		watch(message, () => nextTick(resize));
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<textarea${ssrRenderAttrs(mergeProps({
				ref_key: "textareaRef",
				ref: textareaRef,
				class: "form-control",
				style: { "resize": "none" },
				placeholder: "Please input",
				rows: "1"
			}, _attrs), "textarea")}>${ssrInterpolate(message.value)}</textarea>`);
		};
	}
};
var _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/textarea/autosize.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
// src/docs/forms/textarea/basic-usage.vue?raw
var basic_usage_default = "<template>\r\n  <textarea class=\"form-control\" placeholder=\"Please input\" rows=\"3\" v-model=\"message\"></textarea>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst message = ref('');\r\n<\/script>\r\n";
// src/docs/forms/textarea/with-label.vue?raw
var with_label_default = "<template>\r\n  <div class=\"mb-3\">\r\n    <label for=\"message\" class=\"form-label\">Message</label>\r\n    <textarea id=\"message\" class=\"form-control\" placeholder=\"form-label\" v-model=\"message\"></textarea>\r\n  </div>\r\n\r\n  <div class=\"row mb-3\">\r\n    <label for=\"colFormLabelSm\" class=\"col-sm-2 col-form-label col-form-label-sm\">Message</label>\r\n    <div class=\"col-sm-10\">\r\n      <textarea id=\"colFormLabelSm\" class=\"form-control form-control-sm\" placeholder=\"col-form-label-sm\" v-model=\"message\"></textarea>\r\n    </div>\r\n  </div>\r\n\r\n  <div class=\"row mb-3\">\r\n    <label for=\"colFormLabel\" class=\"col-sm-2 col-form-label\">Message</label>\r\n    <div class=\"col-sm-10\">\r\n      <textarea id=\"colFormLabel\" class=\"form-control\" placeholder=\"col-form-label\" v-model=\"message\"></textarea>\r\n    </div>\r\n  </div>\r\n\r\n  <div class=\"row mb-3\">\r\n    <label for=\"colFormLabelLg\" class=\"col-sm-2 col-form-label col-form-label-lg\">Message</label>\r\n    <div class=\"col-sm-10\">\r\n      <textarea id=\"colFormLabelLg\" class=\"form-control form-control-lg\" placeholder=\"col-form-label-lg\" v-model=\"message\"></textarea>\r\n    </div>\r\n  </div>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst message = ref('');\r\n<\/script>\r\n";
// src/docs/forms/textarea/float-label.vue?raw
var float_label_default = "<template>\r\n  <div class=\"form-floating\">\r\n    <textarea class=\"form-control\" id=\"floatingTextarea\" placeholder=\"Please input\" style=\"height: 100px\" v-model=\"message\"></textarea>\r\n    <label for=\"floatingTextarea\">Message</label>\r\n  </div>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst message = ref('');\r\n<\/script>\r\n";
// src/docs/forms/textarea/size.vue?raw
var size_default = "<template>\r\n  <div class=\"vstack gap-3\">\r\n    <textarea class=\"form-control form-control-lg\" placeholder=\".form-control-lg\" v-model=\"message\"></textarea>\r\n    <textarea class=\"form-control\" placeholder=\"Default input\" v-model=\"message\"></textarea>\r\n    <textarea class=\"form-control form-control-sm\" placeholder=\".form-control-sm\" v-model=\"message\"></textarea>\r\n  </div>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst message = ref('');\r\n<\/script>\r\n";
// src/docs/forms/textarea/text-tip.vue?raw
var text_tip_default = "<template>\r\n  <label for=\"helpTextarea\" class=\"form-label\">Message</label>\r\n  <textarea type=\"message\" id=\"helpTextarea\" class=\"form-control\" placeholder=\"Please input\" aria-describedby=\"messageHelpBlock\" v-model=\"message\"></textarea>\r\n  <div id=\"messageHelpBlock\" class=\"form-text\">帮助文本提示</div>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst message = ref('');\r\n<\/script>\r\n";
// src/docs/forms/textarea/disabled-status.vue?raw
var disabled_status_default = "<template>\r\n  <div class=\"vstack gap-3\">\r\n    <textarea class=\"form-control\" placeholder=\"Please input\" disabled v-model=\"message1\"></textarea>\r\n    <textarea class=\"form-control\" placeholder=\"Please input\" disabled readonly v-model=\"message2\"></textarea>\r\n  </div>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst message1 = ref('Disabled textarea');\r\nconst message2 = ref('Disabled readonly textarea');\r\n<\/script>\r\n";
// src/docs/forms/textarea/readonly-status.vue?raw
var readonly_status_default = "<template>\r\n  <textarea class=\"form-control\" placeholder=\"Please input\" readonly v-model=\"inputVal\" />\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst inputVal = ref('Readonly input here...');\r\n<\/script>\r\n";
// src/docs/forms/textarea/group.vue?raw
var group_default = "<template>\r\n  <div class=\"input-group mb-3\">\r\n    <span class=\"input-group-text\" id=\"addon1\">@</span>\r\n    <textarea class=\"form-control\" placeholder=\"Message\" aria-label=\"Message\" aria-describedby=\"addon1\" v-model=\"message\"></textarea>\r\n  </div>\r\n\r\n  <div class=\"input-group mb-3\">\r\n    <span class=\"input-group-text\">@</span>\r\n    <div class=\"form-floating\">\r\n      <textarea type=\"text\" class=\"form-control\" id=\"floatingAddon\" placeholder=\"Message\" v-model=\"message\"></textarea>\r\n      <label for=\"floatingAddon\">Message</label>\r\n    </div>\r\n  </div>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst message = ref('');\r\n<\/script>\r\n";
// src/docs/forms/textarea/input-len-limit.vue?raw
var input_len_limit_default = "<template>\r\n  <div>\r\n    <textarea class=\"form-control\" maxlength=\"200\" placeholder=\"Please input\" v-model=\"message\"></textarea>\r\n    <div class=\"form-text text-end text-body-secondary\">{{ message.length }}/200</div>\r\n  </div>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\nconst message = ref('');\r\n<\/script>\r\n";
// src/docs/forms/textarea/autosize.vue?raw
var autosize_default = "<template>\r\n  <textarea ref=\"textareaRef\" class=\"form-control\" style=\"resize: none\" placeholder=\"Please input\" rows=\"1\" v-model=\"message\" @input=\"resize\"></textarea>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref, onMounted, nextTick, watch } from 'vue';\r\n\r\nconst message = ref('');\r\nconst textareaRef = ref(null);\r\nconst maxRows = 10; //最大行数\r\n\r\nfunction getMaxHeight(el) {\r\n  const cs = getComputedStyle(el);\r\n  const lineHeight = parseFloat(cs.lineHeight);\r\n  const paddingY = parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom);\r\n  const borderY = parseFloat(cs.borderTopWidth) + parseFloat(cs.borderBottomWidth);\r\n  return lineHeight * maxRows + paddingY + borderY;\r\n}\r\n\r\nfunction resize() {\r\n  const el = textareaRef.value;\r\n\r\n  const maxHeight = getMaxHeight(el);\r\n  el.style.height = 'auto';\r\n  el.style.height = Math.min(el.scrollHeight, maxHeight) + 'px';\r\n  el.style.overflowY = el.scrollHeight > maxHeight ? 'auto' : 'hidden';\r\n}\r\n\r\nonMounted(() => {\r\n  nextTick(resize);\r\n});\r\n\r\n// v-model 外部赋值场景添加下面监听\r\nwatch(message, () => nextTick(resize));\r\n<\/script>\r\n";
// src/docs/forms/textarea/index.vue
var title = "多行输入框";
var description = "浏览器原生提供的多行文本输入控件，可用于输入大段文本，适用于留言、备注、描述等需要多行内容的场景。";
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
			_push(`<!--[--><article class="docs-content"><h1>${ssrInterpolate(title)}</h1><p class="lead">${ssrInterpolate(description)}</p><div class="docs-callout docs-callout-info"> 多行输入框基于 <a href="https://bootstrap-zh.cn/docs/5.3/forms/form-control">Bootstrap 表单控件</a>。以下示例使用原生 <code>&lt;textarea&gt;</code> 元素，配合 Bootstrap 样式类与 Vue 的 <code>v-model</code> 实现，原生属性与 Bootstrap 类名均可直接使用。 </div><h2 id="basic-usage">基础用法<a class="anchor-link" href="#basic-usage" aria-label="基础用法"></a></h2><p> 使用原生 <code>&lt;textarea&gt;</code> 元素并添加 <code>.form-control</code> 样式类，通过 <code>rows</code> 设置初始可见行数，并使用 <code>v-model</code> 双向绑定文本内容。与 <code>&lt;input&gt;</code> 不同，<code>&lt;textarea&gt;</code> 的初始值不是 <code>value</code> 属性，而是标签内部的文本；浏览器默认允许用户拖拽调整其大小。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$10, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$11, { code: unref(basic_usage_default) }, null, _parent));
			_push(`<h2 id="with-label">普通标签<a class="anchor-link" href="#with-label" aria-label="普通标签"></a></h2><p> 使用 <code>&lt;label&gt;</code> 的 <code>for</code> 属性关联多行输入框的 <code>id</code>，既能提升可访问性，也能在点击标签时聚焦输入框。示例包含基础标签、水平排列的表单标签（<code>.col-form-label</code>），以及配合 <code>.form-control-sm</code>、<code>.form-control-lg</code> 和 <code>.col-form-label-sm</code>、<code>.col-form-label-lg</code> 使用的小、大尺寸组合。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$9, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$11, { code: unref(with_label_default) }, null, _parent));
			_push(`<h2 id="float-label">浮动标签<a class="anchor-link" href="#float-label" aria-label="浮动标签"></a></h2><p> 将 <code>&lt;textarea&gt;</code> 和 <code>&lt;label&gt;</code> 放在 <code>.form-floating</code> 容器中即可启用浮动标签。多行输入框必须具有非空的 <code>placeholder</code> 属性，<strong>并且必须放在 <code>&lt;label&gt;</code> 前面</strong>。 </p><p> 要为 <code>&lt;textarea&gt;</code> 设置自定义高度，请不要使用 <code>rows</code> 属性，而应设置明确的 <code>height</code>（通过内联样式或自定义 CSS），示例使用内联样式设置了 <code>height: 100px</code>。更多示例见 <a href="https://bootstrap-zh.cn/docs/5.3/forms/floating-labels/">Bootstrap 浮动标签</a>。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$8, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$11, { code: unref(float_label_default) }, null, _parent));
			_push(`<h2 id="size">尺寸<a class="anchor-link" href="#size" aria-label="尺寸"></a></h2><p>使用 <code>.form-control-lg</code> 和 <code>.form-control-sm</code> 调整多行输入框的高度、内边距和字号；不添加尺寸类时为默认大小。</p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$7, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$11, { code: unref(size_default) }, null, _parent));
			_push(`<h2 id="text-tip">文本提示<a class="anchor-link" href="#text-tip" aria-label="文本提示"></a></h2><p> 输入框下方的文本提示可以使用 <code>.form-text</code> 设置样式。如果使用块级元素，则会添加上外边距，以便与上方的输入框之间留出间距。示例中的多行输入框通过 <code>aria-describedby</code> 关联到下方的提示文本。 </p><div class="docs-callout docs-callout-warning"><strong>无障碍提示：</strong>应使用 <code>aria-describedby</code> 属性，将文本提示的 <code>id</code> 关联到它所属的表单控件。这能确保屏幕阅读器等辅助技术在用户聚焦或进入控件时朗读该提示。 </div><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$6, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$11, { code: unref(text_tip_default) }, null, _parent));
			_push(`<h2 id="disabled-status">禁用状态<a class="anchor-link" href="#disabled-status" aria-label="禁用状态"></a></h2><p> 在输入框上添加 <code>disabled</code> 布尔属性可使其显示为灰色、移除指针事件并阻止聚焦，其值也不会随表单提交。示例包含仅设置 <code>disabled</code> 的多行输入框，以及同时设置 <code>disabled</code> 和 <code>readonly</code> 的写法。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$5, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$11, { code: unref(disabled_status_default) }, null, _parent));
			_push(`<h2 id="readonly-status">只读状态<a class="anchor-link" href="#readonly-status" aria-label="只读状态"></a></h2><p> 在输入框上添加 <code>readonly</code> 布尔属性可阻止用户修改 <code>&lt;textarea&gt;</code> 的值，但值仍会随表单提交。<code>readonly</code> 多行输入框仍然可以聚焦和选中，而 <code>disabled</code> 输入框则不能。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$4, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$11, { code: unref(readonly_status_default) }, null, _parent));
			_push(`<h2 id="group">组合型输入框<a class="anchor-link" href="#group" aria-label="组合型输入框"></a></h2><p> 通过在 <code>&lt;textarea&gt;</code> 的左侧或右侧添加文本、按钮或按钮组来扩展输入框，附加项和多行输入框需放在同一个 <code>.input-group</code> 中。示例展示了使用 <code>@</code> 文本附加项，以及将附加项与 <code>.form-floating</code> 浮动标签组合使用的写法。更多输入框组示例（按钮、下拉菜单、尺寸等）见 <a href="/docs/forms/text-input#group">组合型输入框</a>。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$3, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$11, { code: unref(group_default) }, null, _parent));
			_push(`<h2 id="input-len-limit">输入长度限制<a class="anchor-link" href="#input-len-limit" aria-label="输入长度限制"></a></h2><p> 通过 <code>maxlength</code> 属性设置最大输入长度。示例将其设为 <code>200</code>，并使用 <code>v-model</code> 绑定文本、通过字符串的 <code>length</code> 实时显示已输入字数，计数以 <code>.form-text</code> 右对齐显示在输入框下方。 </p><p class="small text-body-secondary"><code>maxlength</code> 由浏览器限制用户的输入长度，但仍应在服务端校验最终提交的数据；另外 <code>length</code> 按 UTF-16 码元计数，部分字符（如 emoji）会占用两个长度。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$2, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$11, { code: unref(input_len_limit_default) }, null, _parent));
			_push(`<h2 id="autosize">自适应高度<a class="anchor-link" href="#autosize" aria-label="自适应高度"></a></h2><p> 示例通过监听 <code>@input</code> 并根据元素的 <code>scrollHeight</code> 动态设置 <code>height</code>，让 <code>&lt;textarea&gt;</code> 随内容自动增高，最大为 10 行；超过最大高度后改为在内部滚动（<code>overflow-y: auto</code>），未超过时隐藏滚动条。输入框初始使用 <code>rows=&quot;1&quot;</code>，并通过 <code>style=&quot;resize: none&quot;</code> 禁用了浏览器默认的拖拽调整大小。 </p><p> 最大高度由 <code>getMaxHeight</code> 根据元素的计算样式（行高、上下内边距和边框）计算，以适配不同字号或尺寸；每次计算前会先将 <code>height</code> 重置为 <code>auto</code>，这样删除内容时高度也能随之回缩。除 <code>@input</code> 外，示例还在 <code>onMounted</code> 中初始化高度，并监听 <code>v-model</code> 的变化，以覆盖通过外部代码修改内容的场景。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$11, { code: unref(autosize_default) }, null, _parent));
			_push(ssrRenderComponent(_sfc_main$12, null, null, _parent));
			_push(`</article><nav${ssrRenderAttrs(mergeProps({
				class: "docs-toc",
				"aria-label": "本页目录"
			}, ssrGetDirectiveProps(_ctx, _directive_scrollspy)))}><ul><li><a href="#basic-usage">基础用法</a></li><li><a href="#with-label">普通标签</a></li><li><a href="#float-label">浮动标签</a></li><li><a href="#size">尺寸</a></li><li><a href="#text-tip">文本提示</a></li><li><a href="#disabled-status">禁用状态</a></li><li><a href="#readonly-status">只读状态</a></li><li><a href="#group">组合型输入框</a></li><li><a href="#input-len-limit">输入长度限制</a></li><li><a href="#autosize">自适应高度</a></li></ul></nav><!--]-->`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/textarea/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export { _sfc_main as default };
