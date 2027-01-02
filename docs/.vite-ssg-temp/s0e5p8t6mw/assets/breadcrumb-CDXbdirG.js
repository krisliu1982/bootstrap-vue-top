import { mergeProps, resolveDirective, unref, useSSRContext } from "vue";
import { ssrGetDirectiveProps, ssrInterpolate, ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { c as _plugin_vue_export_helper_default, u as data_default } from "../main.mjs";
import { n as _sfc_main$3, t as _sfc_main$4 } from "./DocsPager-BIdC0rtp.js";
import { useSeoMeta } from "@unhead/vue";
// src/docs/components/breadcrumb/basic-usage.vue
var _sfc_main$2 = {};
function _sfc_ssrRender$1(_ctx, _push, _parent, _attrs) {
	_push(`<!--[--><nav aria-label="breadcrumb"><ol class="breadcrumb"><li class="breadcrumb-item active" aria-current="page">Home</li></ol></nav><nav aria-label="breadcrumb"><ol class="breadcrumb"><li class="breadcrumb-item"><a href="#">Home</a></li><li class="breadcrumb-item active" aria-current="page">Library</li></ol></nav><nav aria-label="breadcrumb" class="mb-0"><ol class="breadcrumb"><li class="breadcrumb-item"><a href="#">Home</a></li><li class="breadcrumb-item"><a href="#">Library</a></li><li class="breadcrumb-item active" aria-current="page">Data</li></ol></nav><!--]-->`);
}
var _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/breadcrumb/basic-usage.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var basic_usage_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$2, [["ssrRender", _sfc_ssrRender$1]]);
// src/docs/components/breadcrumb/dividers.vue
var _sfc_main$1 = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
	_push(`<!--[--><nav style="--bs-breadcrumb-divider:&#39;&gt;&#39;;" aria-label="breadcrumb"><ol class="breadcrumb"><li class="breadcrumb-item"><a href="#">Home</a></li><li class="breadcrumb-item active" aria-current="page">Library</li></ol></nav><nav style="--bs-breadcrumb-divider:&#39;&#39;;" aria-label="breadcrumb"><ol class="breadcrumb mb-0"><li class="breadcrumb-item"><a href="#">Home</a></li><li class="breadcrumb-item active" aria-current="page">Library</li></ol></nav><!--]-->`);
}
var _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/breadcrumb/dividers.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var dividers_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$1, [["ssrRender", _sfc_ssrRender]]);
// src/docs/components/breadcrumb/basic-usage.vue?raw
var basic_usage_default = "<template>\r\n  <nav aria-label=\"breadcrumb\">\r\n    <ol class=\"breadcrumb\">\r\n      <li class=\"breadcrumb-item active\" aria-current=\"page\">Home</li>\r\n    </ol>\r\n  </nav>\r\n  <nav aria-label=\"breadcrumb\">\r\n    <ol class=\"breadcrumb\">\r\n      <li class=\"breadcrumb-item\"><a href=\"#\">Home</a></li>\r\n      <li class=\"breadcrumb-item active\" aria-current=\"page\">Library</li>\r\n    </ol>\r\n  </nav>\r\n  <nav aria-label=\"breadcrumb\" class=\"mb-0\">\r\n    <ol class=\"breadcrumb\">\r\n      <li class=\"breadcrumb-item\"><a href=\"#\">Home</a></li>\r\n      <li class=\"breadcrumb-item\"><a href=\"#\">Library</a></li>\r\n      <li class=\"breadcrumb-item active\" aria-current=\"page\">Data</li>\r\n    </ol>\r\n  </nav>\r\n</template>\r\n";
// src/docs/components/breadcrumb/dividers.vue?raw
var dividers_default = "<template>\r\n  <nav style=\"--bs-breadcrumb-divider: '>'\" aria-label=\"breadcrumb\">\r\n    <ol class=\"breadcrumb\">\r\n      <li class=\"breadcrumb-item\"><a href=\"#\">Home</a></li>\r\n      <li class=\"breadcrumb-item active\" aria-current=\"page\">Library</li>\r\n    </ol>\r\n  </nav>\r\n  <nav style=\"--bs-breadcrumb-divider: ''\" aria-label=\"breadcrumb\">\r\n    <ol class=\"breadcrumb mb-0\">\r\n      <li class=\"breadcrumb-item\"><a href=\"#\">Home</a></li>\r\n      <li class=\"breadcrumb-item active\" aria-current=\"page\">Library</li>\r\n    </ol>\r\n  </nav>\r\n</template>\r\n";
// src/docs/components/breadcrumb/index.vue
var title = "面包屑导航";
var description = "在导航层级中指示当前页面的位置，并通过 CSS 自动添加分隔符。";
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
			_push(`<!--[--><article class="docs-content"><h1>${ssrInterpolate(title)}</h1><p class="lead">${ssrInterpolate(description)}</p><div class="docs-callout docs-callout-info"> 面包屑使用 <a href="https://bootstrap-zh.cn/docs/5.3/components/breadcrumb/">Bootstrap Breadcrumb</a> 样式，本组件库未对其提供额外的 Vue 封装。 示例使用带有 Bootstrap 类名的 HTML，可直接放入 Vue 模板中使用。 </div><h2 id="basic-usage">基本用法<a class="anchor-link" href="#basic-usage" aria-label="基本用法"></a></h2><p> 在 <code>&lt;nav&gt;</code> 中使用带 <code>.breadcrumb</code> 类名的有序列表。为当前页面的 <code>.breadcrumb-item</code> 添加 <code>.active</code> 和 <code>aria-current=&quot;page&quot;</code>，其他层级可使用链接。 面包屑项目会换行，适合放置较长的路径。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(basic_usage_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$3, { code: unref(basic_usage_default) }, null, _parent));
			_push(`<h2 id="dividers">自定义分隔符<a class="anchor-link" href="#dividers" aria-label="自定义分隔符"></a></h2><p> 默认分隔符由 CSS 生成，可通过 <code>--bs-breadcrumb-divider</code> 自定义。以下分别使用大于号和空字符串，将分隔符改为 <code>&gt;</code> 或将其隐藏。分隔符由 CSS 生成，不会被辅助技术当作导航文字读取；如需在文本中包含分隔符，可添加 <code>.visually-hidden</code> 说明。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(dividers_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$3, { code: unref(dividers_default) }, null, _parent));
			_push(`<h2 id="api">样式参考<a class="anchor-link" href="#api" aria-label="样式参考"></a></h2><div class="table-responsive"><table class="table"><thead><tr><th>类名或变量</th><th>说明</th></tr></thead><tbody><tr><td><code>.breadcrumb</code></td><td>设置面包屑列表的布局、间距和背景等基础样式。</td></tr><tr><td><code>.breadcrumb-item</code></td><td>标记单个导航项，并在相邻项之间自动添加分隔符。</td></tr><tr><td><code>.breadcrumb-item.active</code></td><td>设置当前项的强调文字颜色，通常与 <code>aria-current=&quot;page&quot;</code> 配合使用。</td></tr><tr><td><code>--bs-breadcrumb-divider</code></td><td>在面包屑容器上设置分隔符，例如 <code>--bs-breadcrumb-divider: &#39;&gt;&#39;</code>。</td></tr></tbody></table></div><p> 更多样式和用法请阅读 <a href="https://bootstrap-zh.cn/docs/5.3/components/breadcrumb/">Bootstrap Breadcrumb 官方文档</a>。 </p>`);
			_push(ssrRenderComponent(_sfc_main$4, null, null, _parent));
			_push(`</article><nav${ssrRenderAttrs(mergeProps({
				class: "docs-toc",
				"aria-label": "本页目录"
			}, ssrGetDirectiveProps(_ctx, _directive_scrollspy)))}><ul><li><a href="#basic-usage">基本用法</a></li><li><a href="#dividers">自定义分隔符</a></li><li><a href="#api">样式参考</a></li></ul></nav><!--]-->`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/breadcrumb/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export { _sfc_main as default };
