import { mergeProps, resolveDirective, unref, useSSRContext } from "vue";
import { ssrGetDirectiveProps, ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { c as _plugin_vue_export_helper_default, u as data_default } from "../main.mjs";
import { n as _sfc_main$2, t as _sfc_main$3 } from "./DocsPager-BIdC0rtp.js";
import { useSeoMeta } from "@unhead/vue";
// src/docs/components/scrollspy/basic-usage.vue
var _sfc_main$1 = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
	const _directive_scrollspy = resolveDirective("scrollspy");
	_push(`<!--[--><nav${ssrRenderAttrs(mergeProps({ class: "navbar bg-body-secondary px-3 mb-3" }, ssrGetDirectiveProps(_ctx, _directive_scrollspy, "container-scroll")))}><a class="navbar-brand" href="#">Brand</a><ul class="nav nav-pills"><li class="nav-item"><a class="nav-link" href="#scrollspyHeading1">First</a></li><li class="nav-item"><a class="nav-link" href="#scrollspyHeading2">Second</a></li><li class="nav-item dropdown"><a class="nav-link dropdown-toggle" data-bs-toggle="dropdown" href="#" role="button" aria-expanded="false">Dropdown</a><ul class="dropdown-menu"><li><a class="dropdown-item" href="#scrollspyHeading3">Third</a></li><li><a class="dropdown-item" href="#scrollspyHeading4">Fourth</a></li><li><hr class="dropdown-divider"></li><li><a class="dropdown-item" href="#scrollspyHeading5">Fifth</a></li></ul></li></ul></nav><div id="container-scroll" class="overflow-y-auto bg-body-secondary p-3 rounded-2" style="height:200px;" tabindex="0"><h4 id="scrollspyHeading1">First heading</h4><p class="display-1">First Content</p><h4 id="scrollspyHeading2">Second heading</h4><p class="display-1">Second Content</p><h4 id="scrollspyHeading3">Third heading</h4><p class="display-1">Third Content</p><h4 id="scrollspyHeading4">Fourth heading</h4><p class="display-1">Fourth Content</p><h4 id="scrollspyHeading5">Fifth heading</h4><p class="display-1">Fifth Content</p></div><!--]-->`);
}
var _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/scrollspy/basic-usage.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var basic_usage_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$1, [["ssrRender", _sfc_ssrRender]]);
// src/docs/components/scrollspy/basic-usage.vue?raw
var basic_usage_default = "<template>\r\n  <nav v-scrollspy=\"'container-scroll'\" class=\"navbar bg-body-secondary px-3 mb-3\">\r\n    <a class=\"navbar-brand\" href=\"#\">Brand</a>\r\n    <ul class=\"nav nav-pills\">\r\n      <li class=\"nav-item\">\r\n        <a class=\"nav-link\" href=\"#scrollspyHeading1\">First</a>\r\n      </li>\r\n      <li class=\"nav-item\">\r\n        <a class=\"nav-link\" href=\"#scrollspyHeading2\">Second</a>\r\n      </li>\r\n      <li class=\"nav-item dropdown\">\r\n        <a class=\"nav-link dropdown-toggle\" data-bs-toggle=\"dropdown\" href=\"#\" role=\"button\" aria-expanded=\"false\">Dropdown</a>\r\n        <ul class=\"dropdown-menu\">\r\n          <li><a class=\"dropdown-item\" href=\"#scrollspyHeading3\">Third</a></li>\r\n          <li><a class=\"dropdown-item\" href=\"#scrollspyHeading4\">Fourth</a></li>\r\n          <li><hr class=\"dropdown-divider\" /></li>\r\n          <li><a class=\"dropdown-item\" href=\"#scrollspyHeading5\">Fifth</a></li>\r\n        </ul>\r\n      </li>\r\n    </ul>\r\n  </nav>\r\n  <div id=\"container-scroll\" class=\"overflow-y-auto bg-body-secondary p-3 rounded-2\" style=\"height: 200px\" tabindex=\"0\">\r\n    <h4 id=\"scrollspyHeading1\">First heading</h4>\r\n    <p class=\"display-1\">First Content</p>\r\n    <h4 id=\"scrollspyHeading2\">Second heading</h4>\r\n    <p class=\"display-1\">Second Content</p>\r\n    <h4 id=\"scrollspyHeading3\">Third heading</h4>\r\n    <p class=\"display-1\">Third Content</p>\r\n    <h4 id=\"scrollspyHeading4\">Fourth heading</h4>\r\n    <p class=\"display-1\">Fourth Content</p>\r\n    <h4 id=\"scrollspyHeading5\">Fifth heading</h4>\r\n    <p class=\"display-1\">Fifth Content</p>\r\n  </div>\r\n</template>\r\n";
// src/docs/components/scrollspy/index.vue
var title = "滚动监听";
var description = "根据滚动位置自动更新导航或列表组组件，以指示视口中当前处于活动状态的链接。";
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
			_push(`<!--[--><article class="docs-content"><h1>滚动监听</h1><p class="lead">根据滚动位置自动更新导航或列表组组件，以指示视口中当前处于活动状态的链接。</p><div class="docs-callout docs-callout-info"><code>v-scrollspy</code> 是 BootstrapVueTop 提供的 Vue 指令，使用浏览器原生 <code>IntersectionObserver</code> 观察锚点目标，不依赖 Bootstrap ScrollSpy JavaScript。 指令只切换链接的 <code>.active</code> 类，不会自动滚动页面。 </div><h2 id="basic-usage">基础用法<a class="anchor-link" href="#basic-usage" aria-label="基础用法"></a></h2><p> 将指令放在包含导航链接的父元素上。指令会查找该元素内部的 <code>&lt;a href&gt;</code>，并在对应锚点目标进入观察区域时，为指向该目标的链接添加 <code>.active</code> 类。它可用于 Bootstrap 的 <a href="https://bootstrap-zh.cn/docs/5.3/components/navs-tabs/">导航组件</a>、 <a href="https://bootstrap-zh.cn/docs/5.3/components/list-group/">列表组</a>或普通链接列表。 </p><ul><li> 链接的 <code>href</code> 必须指向当前页面中存在的元素 ID，例如 <code>&lt;a href=&quot;#section-a&quot;&gt;</code> 对应 <code>&lt;section id=&quot;section-a&quot;&gt;</code>。外部链接、不同路径或查询参数的链接、缺少目标的锚点会被忽略。 </li><li> 默认观察视口（<code>&lt;body&gt;</code>）；也可以将可滚动元素的 <code>id</code> 作为指令值。自定义容器应具有明确高度和纵向滚动能力，并在挂载指令前存在于页面中。 </li><li> 如果自定义滚动容器内没有可聚焦元素，请添加 <code>tabindex=&quot;0&quot;</code>，让键盘用户可以聚焦并滚动该区域。 </li></ul><div class="docs-example">`);
			_push(ssrRenderComponent(basic_usage_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$2, { code: unref(basic_usage_default) }, null, _parent));
			_push(`<h2 id="container">滚动容器<a class="anchor-link" href="#container" aria-label="滚动容器"></a></h2><p> 不传指令值时，指令观察整个页面视口。传入容器 ID 后，指令在该容器内观察目标；ID 必须能在指令挂载时通过 <code>document.getElementById</code> 找到，否则不会创建观察器。 </p><div class="table-responsive"><table class="table"><thead><tr><th>写法</th><th>观察范围</th></tr></thead><tbody><tr><td><code>v-scrollspy</code></td><td>页面视口（默认）。</td></tr><tr><td><code>v-scrollspy=&quot;&#39;container-id&#39;&quot;</code></td><td>ID 为 <code>container-id</code> 的元素。</td></tr></tbody></table></div><h2 id="behavior">激活状态与限制<a class="anchor-link" href="#behavior" aria-label="激活状态与限制"></a></h2><ul><li>观察区域上下各缩进 <code>50px</code>；当目标进入该区域时，对应链接添加 <code>.active</code>，其他已管理的链接移除该类。</li><li>多个链接指向同一目标时，这些链接会同时获得 <code>.active</code>。</li><li>链接和目标在指令挂载时收集；之后动态新增或替换的链接、目标不会自动加入观察。</li><li>指令只管理 <code>.active</code> 样式类，不会设置 <code>aria-current</code> 等 ARIA 状态；需要时应由应用另外维护。</li></ul><h2 id="accessibility">无障碍<a class="anchor-link" href="#accessibility" aria-label="无障碍"></a></h2><p> 确保滚动容器可通过键盘聚焦，并为导航提供有意义的可见文本。可通过 CSS 为 <code>.active</code> 链接呈现当前状态； 若该状态对辅助技术用户也很重要，请同步设置合适的 ARIA 属性。 </p>`);
			_push(ssrRenderComponent(_sfc_main$3, null, null, _parent));
			_push(`</article><nav${ssrRenderAttrs(mergeProps({
				class: "docs-toc",
				"aria-label": "本页目录"
			}, ssrGetDirectiveProps(_ctx, _directive_scrollspy)))}><ul><li><a href="#basic-usage">基础用法</a></li><li><a href="#container">滚动容器</a></li><li><a href="#behavior">激活状态与限制</a></li><li><a href="#accessibility">无障碍</a></li></ul></nav><!--]-->`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/scrollspy/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export { _sfc_main as default };
