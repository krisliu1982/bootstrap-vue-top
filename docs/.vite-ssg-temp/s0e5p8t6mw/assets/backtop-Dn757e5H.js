import { mergeProps, ref, resolveComponent, resolveDirective, unref, useSSRContext } from "vue";
import { ssrGetDirectiveProps, ssrIncludeBooleanAttr, ssrInterpolate, ssrLooseEqual, ssrRenderAttr, ssrRenderAttrs, ssrRenderClass, ssrRenderComponent, ssrRenderList } from "vue/server-renderer";
import { n as _sfc_main$2, t as _sfc_main$3 } from "./DocsPager-BIdC0rtp.js";
import { useSeoMeta } from "@unhead/vue";
import { u as data_default } from "../main.mjs";
// src/docs/components/backtop/color-size.vue
var _sfc_main$1 = {
	__name: "color-size",
	__ssrInlineRender: true,
	setup(__props) {
		const colors = [
			"primary",
			"secondary",
			"success",
			"danger",
			"warning",
			"info",
			"light",
			"dark"
		];
		const color = ref("primary");
		const sizes = [
			"sm",
			"md",
			"lg"
		];
		const size = ref("md");
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BvBacktop = resolveComponent("BvBacktop");
			_push(`<!--[-->`);
			_push(ssrRenderComponent(_component_BvBacktop, {
				color: color.value,
				size: size.value
			}, null, _parent));
			_push(`<fieldset class="mb-3"><legend class="h6">颜色设置</legend><!--[-->`);
			ssrRenderList(colors, (item) => {
				_push(`<div class="form-check form-check-inline"><input class="form-check-input" type="radio"${ssrRenderAttr("id", `backtop-color-${item}`)}${ssrRenderAttr("value", item)}${ssrIncludeBooleanAttr(ssrLooseEqual(color.value, item)) ? " checked" : ""}><label class="form-check-label"${ssrRenderAttr("for", `backtop-color-${item}`)}><span class="${ssrRenderClass(`text-${item}`)}">${ssrInterpolate(item)}</span></label></div>`);
			});
			_push(`<!--]--></fieldset><fieldset><legend class="h6">尺寸设置</legend><!--[-->`);
			ssrRenderList(sizes, (item) => {
				_push(`<div class="form-check form-check-inline"><input class="form-check-input" type="radio"${ssrRenderAttr("id", `backtop-size-${item}`)}${ssrRenderAttr("value", item)}${ssrIncludeBooleanAttr(ssrLooseEqual(size.value, item)) ? " checked" : ""}><label class="form-check-label"${ssrRenderAttr("for", `backtop-size-${item}`)}>${ssrInterpolate(item)}</label></div>`);
			});
			_push(`<!--]--></fieldset><!--]-->`);
		};
	}
};
var _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/backtop/color-size.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
// src/docs/components/backtop/basic-usage.vue?raw
var basic_usage_default = "<template>\r\n  <BvBacktop :color=\"color\" :size=\"size\" />\r\n\r\n  <div>\r\n    <h5>颜色设置</h5>\r\n    <div v-for=\"item in colors\" class=\"form-check form-check-inline\">\r\n      <input class=\"form-check-input\" type=\"radio\" :id=\"`backtop-color-${item}`\" :value=\"item\" v-model=\"color\" />\r\n      <label class=\"form-check-label\" :for=\"`backtop-color-${item}`\"\r\n        ><span :class=\"`text-${item}`\">{{ item }}</span></label\r\n      >\r\n    </div>\r\n  </div>\r\n  <br />\r\n  <div>\r\n    <h5>尺寸设置</h5>\r\n    <div v-for=\"item in sizes\" class=\"form-check form-check-inline\">\r\n      <input class=\"form-check-input\" type=\"radio\" :id=\"`backtop-size-${item}`\" :value=\"item\" v-model=\"size\" />\r\n      <label class=\"form-check-label\" :for=\"`backtop-size-${item}`\">{{ item }}</label>\r\n    </div>\r\n  </div>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst colors = ['primary', 'secondary', 'success', 'danger', 'warning', 'info', 'light', 'dark'];\r\nconst color = ref('primary');\r\n\r\nconst sizes = ['sm', 'md', 'lg'];\r\nconst size = ref('md');\r\n<\/script>\r\n";
// src/docs/components/backtop/color-size.vue?raw
var color_size_default = "<template>\r\n  <BvBacktop :color=\"color\" :size=\"size\" />\r\n\r\n  <fieldset class=\"mb-3\">\r\n    <legend class=\"h6\">颜色设置</legend>\r\n    <div v-for=\"item in colors\" class=\"form-check form-check-inline\">\r\n      <input class=\"form-check-input\" type=\"radio\" :id=\"`backtop-color-${item}`\" :value=\"item\" v-model=\"color\" />\r\n      <label class=\"form-check-label\" :for=\"`backtop-color-${item}`\"\r\n        ><span :class=\"`text-${item}`\">{{ item }}</span></label\r\n      >\r\n    </div>\r\n  </fieldset>\r\n\r\n  <fieldset>\r\n    <legend class=\"h6\">尺寸设置</legend>\r\n    <div v-for=\"item in sizes\" class=\"form-check form-check-inline\">\r\n      <input class=\"form-check-input\" type=\"radio\" :id=\"`backtop-size-${item}`\" :value=\"item\" v-model=\"size\" />\r\n      <label class=\"form-check-label\" :for=\"`backtop-size-${item}`\">{{ item }}</label>\r\n    </div>\r\n  </fieldset>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst colors = ['primary', 'secondary', 'success', 'danger', 'warning', 'info', 'light', 'dark'];\r\nconst color = ref('primary');\r\n\r\nconst sizes = ['sm', 'md', 'lg'];\r\nconst size = ref('md');\r\n<\/script>\r\n";
// src/docs/components/backtop/index.vue
var title = "回到顶部";
var description = "使用固定在右下角的按钮，快速返回页面顶部。";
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
			_push(`<!--[--><article class="docs-content"><h1>${ssrInterpolate(title)}</h1><p class="lead">${ssrInterpolate(description)}</p><div class="docs-callout docs-callout-info">在页面右下角显示回到顶部按钮。页面向下滚动达到 <code>200px</code> 时按钮出现，点击图标即可返回顶部。</div><h2 id="basic-usage">基础用法<a class="anchor-link" href="#basic-usage" aria-label="基础用法"></a></h2><p> 引入并使用 <code>BvBacktop</code>，无需绑定事件。页面滚动超过 <code>200px</code> 后，按钮淡入并固定在页面右下角；点击后， 页面滚动位置会重置为顶部，按钮随即淡出。 </p><p>在当前页面继续向下滚动，查看固定于右下角的按钮，或点击下方按钮开始体验。</p><p><button type="button" class="btn btn-outline-primary mt-3">滚动到示例区域</button></p>`);
			_push(ssrRenderComponent(_sfc_main$2, { code: unref(basic_usage_default) }, null, _parent));
			_push(`<h2 id="options">颜色与尺寸<a class="anchor-link" href="#options" aria-label="颜色与尺寸"></a></h2><p> 通过 <code>color</code> 设置图标颜色，支持 <code>primary | secondary | success | danger | warning | info | light | dark</code>，默认值为 <code>primary</code>。通过 <code>size</code> 设置图标尺寸，支持 <code>sm | md | lg</code>，默认值为 <code>md</code>。 </p><div class="table-responsive"><table class="table"><thead><tr><th><code>size</code></th><th>图标大小</th><th>对应样式类</th></tr></thead><tbody><tr><td><code>md</code>（默认值）</td><td>中等</td><td><code>.display-4</code></td></tr><tr><td><code>sm</code></td><td>小</td><td><code>.display-6</code></td></tr><tr><td><code>lg</code></td><td>大</td><td><code>.display-2</code></td></tr></tbody></table></div><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$2, { code: unref(color_size_default) }, null, _parent));
			_push(`<p>可在上方的示例中切换颜色和尺寸，查看按钮图标的变化。</p><h2 id="api">API<a class="anchor-link" href="#api" aria-label="API"></a></h2><div class="table-responsive"><table class="table"><thead><tr><th>属性</th><th>类型</th><th>默认值</th><th>说明</th></tr></thead><tbody><tr><td><code>color</code></td><td><code>String</code></td><td><code>&#39;primary&#39;</code></td><td>图标颜色，使用 Bootstrap 的上下文文本颜色。</td></tr><tr><td><code>size</code></td><td><code>String</code></td><td><code>&#39;md&#39;</code></td><td>图标尺寸，可选 <code>sm</code>、<code>md</code>、<code>lg</code>。</td></tr></tbody></table></div><p><code>BvBacktop</code> 使用固定定位，组件没有提供插槽或自定义事件。</p>`);
			_push(ssrRenderComponent(_sfc_main$3, null, null, _parent));
			_push(`</article><nav${ssrRenderAttrs(mergeProps({
				class: "docs-toc",
				"aria-label": "本页目录"
			}, ssrGetDirectiveProps(_ctx, _directive_scrollspy)))}><ul><li><a href="#basic-usage">基础用法</a></li><li><a href="#options">颜色与尺寸</a></li><li><a href="#api">API</a></li></ul></nav><!--]-->`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/backtop/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export { _sfc_main as default };
