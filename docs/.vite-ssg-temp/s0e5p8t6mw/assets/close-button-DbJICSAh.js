import { mergeProps, resolveDirective, unref, useSSRContext } from "vue";
import { ssrGetDirectiveProps, ssrInterpolate, ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { c as _plugin_vue_export_helper_default, u as data_default } from "../main.mjs";
import { n as _sfc_main$3, t as _sfc_main$4 } from "./DocsPager-BIdC0rtp.js";
import { useSeoMeta } from "@unhead/vue";
// src/docs/components/close-button/basic-usage.vue
var _sfc_main$2 = {};
function _sfc_ssrRender$1(_ctx, _push, _parent, _attrs) {
	_push(`<button${ssrRenderAttrs(mergeProps({
		type: "button",
		class: "btn-close",
		"aria-label": "Close"
	}, _attrs))}></button>`);
}
var _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/close-button/basic-usage.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var basic_usage_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$2, [["ssrRender", _sfc_ssrRender$1]]);
// src/docs/components/close-button/disabled-state.vue
var _sfc_main$1 = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
	_push(`<button${ssrRenderAttrs(mergeProps({
		type: "button",
		class: "btn-close",
		disabled: "",
		"aria-label": "Close"
	}, _attrs))}></button>`);
}
var _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/close-button/disabled-state.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var disabled_state_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$1, [["ssrRender", _sfc_ssrRender]]);
// src/docs/components/close-button/basic-usage.vue?raw
var basic_usage_default = "<template>\r\n  <button type=\"button\" class=\"btn-close\" aria-label=\"Close\"></button>\r\n</template>\r\n";
// src/docs/components/close-button/disabled-state.vue?raw
var disabled_state_default = "<template>\r\n  <button type=\"button\" class=\"btn-close\" disabled aria-label=\"Close\"></button>\r\n</template>\r\n";
// src/docs/components/close-button/index.vue
var title = "关闭按钮";
var description = "用于关闭模态框、警示框等内容的小型通用按钮，展示启用状态、禁用状态及样式自定义方式。";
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
			_push(`<!--[--><article class="docs-content"><h1>${ssrInterpolate(title)}</h1><p class="lead">${ssrInterpolate(description)}</p><div class="docs-callout docs-callout-info"> 关闭按钮使用 <a href="https://bootstrap-zh.cn/docs/5.3/components/close-button/">Bootstrap Close button</a> 样式，本组件库未对其提供额外的 Vue 封装。 示例中的 HTML 可直接放入 Vue 模板。 </div><h2 id="basic-usage">基本用法<a class="anchor-link" href="#basic-usage" aria-label="基本用法"></a></h2><p> 在 <code>&lt;button&gt;</code> 上添加 <code>.btn-close</code>，即可显示对应的关闭图标。图标本身没有文字，因此应使用 <code>aria-label</code> 为辅助技术说明用途。悬停和获得焦点时会调整图标的不透明度，焦点也会显示轮廓。 其余属性和点击事件可按普通按钮处理；在 Vue 中可监听 <code>@click</code>，自行控制模态框或警示框的显示状态。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(basic_usage_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$3, { code: unref(basic_usage_default) }, null, _parent));
			_push(`<h2 id="disabled-state">禁用状态<a class="anchor-link" href="#disabled-state" aria-label="禁用状态"></a></h2><p> 为原始 <code>&lt;button&gt;</code> 添加 <code>disabled</code> 属性，可禁用按钮并降低关闭图标的不透明度；禁用时不可点击操作。 对于链接等其他元素，可使用 <code>.disabled</code> 类。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(disabled_state_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$3, { code: unref(disabled_state_default) }, null, _parent));
			_push(`<h2 id="customization">自定义图标<a class="anchor-link" href="#customization" aria-label="自定义图标"></a></h2><p> 关闭图标由 CSS 背景图片绘制，可使用 <code>--bs-btn-close-bg</code> 替换背景图片。深色背景可添加 <code>.btn-close-white</code>，Bootstrap 的深色主题也会自动切换浅色图标。 也可以调整不透明度、焦点阴影等 <code>--bs-btn-close-*</code> 变量。 以上类名和变量属于 Bootstrap 样式，不是 Vue 组件的 props。 </p><h2 id="api">样式参考<a class="anchor-link" href="#api" aria-label="样式参考"></a></h2><div class="table-responsive"><table class="table"><thead><tr><th>类名或属性</th><th>说明</th></tr></thead><tbody><tr><td><code>.btn-close</code></td><td>设置透明背景、图标尺寸、内边距、悬停与焦点效果等基础样式。</td></tr><tr><td><code>.disabled</code></td><td>设置禁用外观并阻止指针事件；原生 <code>&lt;button&gt;</code> 优先使用 <code>disabled</code> 属性。</td></tr><tr><td><code>.btn-close-white</code></td><td>通过 CSS 过滤器将关闭图标改为浅色，适用于深色背景。</td></tr><tr><td><code>aria-label</code></td><td>为没有可见文字的图标按钮提供辅助技术可读的名称，例如 <code>aria-label=&quot;Close&quot;</code>。</td></tr></tbody></table></div><p> 更多样式和用法请阅读 <a href="https://bootstrap-zh.cn/docs/5.3/components/close-button/">Bootstrap Close button 官方文档</a>。 </p>`);
			_push(ssrRenderComponent(_sfc_main$4, null, null, _parent));
			_push(`</article><nav${ssrRenderAttrs(mergeProps({
				class: "docs-toc",
				"aria-label": "本页目录"
			}, ssrGetDirectiveProps(_ctx, _directive_scrollspy)))}><ul><li><a href="#basic-usage">基本用法</a></li><li><a href="#disabled-state">禁用状态</a></li><li><a href="#customization">自定义图标</a></li><li><a href="#api">样式参考</a></li></ul></nav><!--]-->`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/close-button/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export { _sfc_main as default };
