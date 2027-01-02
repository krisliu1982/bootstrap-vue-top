import { mergeProps, resolveDirective, unref, useSSRContext } from "vue";
import { ssrGetDirectiveProps, ssrInterpolate, ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { c as _plugin_vue_export_helper_default, u as data_default } from "../main.mjs";
import { n as _sfc_main$6, t as _sfc_main$7 } from "./DocsPager-BIdC0rtp.js";
import { useSeoMeta } from "@unhead/vue";
// src/docs/components/badge/background-colors.vue
var _sfc_main$5 = {};
function _sfc_ssrRender$4(_ctx, _push, _parent, _attrs) {
	_push(`<div${ssrRenderAttrs(mergeProps({ class: "d-flex gap-3 flex-wrap" }, _attrs))}><span class="badge text-bg-primary">primary</span><span class="badge text-bg-secondary">secondary</span><span class="badge text-bg-success">success</span><span class="badge text-bg-danger">danger</span><span class="badge text-bg-warning">warning</span><span class="badge text-bg-info">info</span><span class="badge text-bg-light">light</span><span class="badge text-bg-dark">dark</span></div>`);
}
var _sfc_setup$5 = _sfc_main$5.setup;
_sfc_main$5.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/badge/background-colors.vue");
	return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
var background_colors_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$5, [["ssrRender", _sfc_ssrRender$4]]);
// src/docs/components/badge/buttons.vue
var _sfc_main$4 = {};
function _sfc_ssrRender$3(_ctx, _push, _parent, _attrs) {
	_push(`<button${ssrRenderAttrs(mergeProps({
		type: "button",
		class: "btn btn-primary"
	}, _attrs))}>Notifications <span class="badge text-bg-secondary">4</span></button>`);
}
var _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/badge/buttons.vue");
	return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
var buttons_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$4, [["ssrRender", _sfc_ssrRender$3]]);
// src/docs/components/badge/headings.vue
var _sfc_main$3 = {};
function _sfc_ssrRender$2(_ctx, _push, _parent, _attrs) {
	_push(`<!--[--><h1>Example heading <span class="badge text-bg-secondary">New</span></h1><h2>Example heading <span class="badge text-bg-secondary">New</span></h2><h3>Example heading <span class="badge text-bg-secondary">New</span></h3><h4>Example heading <span class="badge text-bg-secondary">New</span></h4><h5>Example heading <span class="badge text-bg-secondary">New</span></h5><h6>Example heading <span class="badge text-bg-secondary">New</span></h6><!--]-->`);
}
var _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/badge/headings.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var headings_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$3, [["ssrRender", _sfc_ssrRender$2]]);
// src/docs/components/badge/pill-badges.vue
var _sfc_main$2 = {};
function _sfc_ssrRender$1(_ctx, _push, _parent, _attrs) {
	_push(`<div${ssrRenderAttrs(mergeProps({ class: "d-flex gap-3 flex-wrap" }, _attrs))}><span class="badge rounded-pill text-bg-primary">primary</span><span class="badge rounded-pill text-bg-secondary">secondary</span><span class="badge rounded-pill text-bg-success">success</span><span class="badge rounded-pill text-bg-danger">danger</span><span class="badge rounded-pill text-bg-warning">warning</span><span class="badge rounded-pill text-bg-info">info</span><span class="badge rounded-pill text-bg-light">light</span><span class="badge rounded-pill text-bg-dark">dark</span></div>`);
}
var _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/badge/pill-badges.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var pill_badges_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$2, [["ssrRender", _sfc_ssrRender$1]]);
// src/docs/components/badge/positioned.vue
var _sfc_main$1 = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
	_push(`<div${ssrRenderAttrs(mergeProps({ class: "d-flex flex-wrap gap-5" }, _attrs))}><button type="button" class="btn btn-primary position-relative"> Inbox <span class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"> 99+ <span class="visually-hidden">unread messages</span></span></button><button type="button" class="btn btn-primary position-relative"> Profile <span class="position-absolute top-0 start-100 translate-middle p-2 bg-danger border border-light rounded-circle"><span class="visually-hidden">New alerts</span></span></button></div>`);
}
var _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/badge/positioned.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var positioned_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$1, [["ssrRender", _sfc_ssrRender]]);
// src/docs/components/badge/background-colors.vue?raw
var background_colors_default = "<template>\r\n  <div class=\"d-flex gap-3 flex-wrap\">\r\n    <span class=\"badge text-bg-primary\">primary</span>\r\n    <span class=\"badge text-bg-secondary\">secondary</span>\r\n    <span class=\"badge text-bg-success\">success</span>\r\n    <span class=\"badge text-bg-danger\">danger</span>\r\n    <span class=\"badge text-bg-warning\">warning</span>\r\n    <span class=\"badge text-bg-info\">info</span>\r\n    <span class=\"badge text-bg-light\">light</span>\r\n    <span class=\"badge text-bg-dark\">dark</span>\r\n  </div>\r\n</template>\r\n";
// src/docs/components/badge/buttons.vue?raw
var buttons_default = "<template>\r\n  <button type=\"button\" class=\"btn btn-primary\">Notifications <span class=\"badge text-bg-secondary\">4</span></button>\r\n</template>\r\n";
// src/docs/components/badge/headings.vue?raw
var headings_default = "<template>\r\n  <h1>Example heading <span class=\"badge text-bg-secondary\">New</span></h1>\r\n  <h2>Example heading <span class=\"badge text-bg-secondary\">New</span></h2>\r\n  <h3>Example heading <span class=\"badge text-bg-secondary\">New</span></h3>\r\n  <h4>Example heading <span class=\"badge text-bg-secondary\">New</span></h4>\r\n  <h5>Example heading <span class=\"badge text-bg-secondary\">New</span></h5>\r\n  <h6>Example heading <span class=\"badge text-bg-secondary\">New</span></h6>\r\n</template>\r\n";
// src/docs/components/badge/pill-badges.vue?raw
var pill_badges_default = "<template>\r\n  <div class=\"d-flex gap-3 flex-wrap\">\r\n    <span class=\"badge rounded-pill text-bg-primary\">primary</span>\r\n    <span class=\"badge rounded-pill text-bg-secondary\">secondary</span>\r\n    <span class=\"badge rounded-pill text-bg-success\">success</span>\r\n    <span class=\"badge rounded-pill text-bg-danger\">danger</span>\r\n    <span class=\"badge rounded-pill text-bg-warning\">warning</span>\r\n    <span class=\"badge rounded-pill text-bg-info\">info</span>\r\n    <span class=\"badge rounded-pill text-bg-light\">light</span>\r\n    <span class=\"badge rounded-pill text-bg-dark\">dark</span>\r\n  </div>\r\n</template>\r\n";
// src/docs/components/badge/positioned.vue?raw
var positioned_default = "<template>\r\n  <div class=\"d-flex flex-wrap gap-5\">\r\n    <button type=\"button\" class=\"btn btn-primary position-relative\">\r\n      Inbox\r\n      <span class=\"position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger\">\r\n        99+\r\n        <span class=\"visually-hidden\">unread messages</span>\r\n      </span>\r\n    </button>\r\n    <button type=\"button\" class=\"btn btn-primary position-relative\">\r\n      Profile\r\n      <span class=\"position-absolute top-0 start-100 translate-middle p-2 bg-danger border border-light rounded-circle\">\r\n        <span class=\"visually-hidden\">New alerts</span>\r\n      </span>\r\n    </button>\r\n  </div>\r\n</template>\r\n";
// src/docs/components/badge/index.vue
var title = "徽章";
var description = "将小型徽章添加到标题、按钮或其他元素中，用于计数、状态标记和界面提示。";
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
			_push(`<!--[--><article class="docs-content"><h1>${ssrInterpolate(title)}</h1><p class="lead">${ssrInterpolate(description)}</p><div class="docs-callout docs-callout-info"> 徽章使用 <a href="https://bootstrap-zh.cn/docs/5.3/components/badge/">Bootstrap Badge</a> 样式，本组件库未对其提供额外的 Vue 封装。 示例为带有 Bootstrap 样式的 HTML。 </div><h2 id="headings">标题中的徽章<a class="anchor-link" href="#headings" aria-label="标题中的徽章"></a></h2><p>将徽章放入标题中，可用于标记新内容。徽章默认与所在标题的基准字号一致，建议搭配 <code>.text-bg-*</code> 选择与标题背景有足够对比度的颜色。</p><div class="docs-example">`);
			_push(ssrRenderComponent(headings_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$6, { code: unref(headings_default) }, null, _parent));
			_push(`<h2 id="buttons">按钮中的徽章<a class="anchor-link" href="#buttons" aria-label="按钮中的徽章"></a></h2><p>将徽章放在按钮内部，可用于显示通知或计数，例如未读消息数量。</p><div class="docs-example">`);
			_push(ssrRenderComponent(buttons_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$6, { code: unref(buttons_default) }, null, _parent));
			_push(`<h2 id="positioned">定位徽章<a class="anchor-link" href="#positioned" aria-label="定位徽章"></a></h2><p> 为按钮添加 <code>.position-relative</code>，将徽章设为 <code>.position-absolute</code>，配合位置与平移工具类，即可把它放在按钮的右上角。 可使用 <code>.visually-hidden</code> 为计数或状态提供辅助技术可读的说明。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(positioned_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$6, { code: unref(positioned_default) }, null, _parent));
			_push(`<h2 id="background-colors">背景颜色<a class="anchor-link" href="#background-colors" aria-label="背景颜色"></a></h2><p> 使用 <code>.text-bg-{context}</code> 设置徽章的前景色和背景色，使文字与背景具有足够的对比度。支持 <code>primary | secondary | success | danger | warning | info | light | dark</code>。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(background_colors_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$6, { code: unref(background_colors_default) }, null, _parent));
			_push(`<h2 id="pill-badges">胶丸徽章<a class="anchor-link" href="#pill-badges" aria-label="胶丸徽章"></a></h2><p>为徽章添加 <code>.rounded-pill</code>，可获得更圆润的两端，适合显示较短的文字或数字。</p><div class="docs-example">`);
			_push(ssrRenderComponent(pill_badges_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$6, { code: unref(pill_badges_default) }, null, _parent));
			_push(`<h2 id="api">样式参考<a class="anchor-link" href="#api" aria-label="样式参考"></a></h2><div class="table-responsive"><table class="table"><thead><tr><th>类名</th><th>说明</th></tr></thead><tbody><tr><td><code>.badge</code></td><td>设置徽章的基础样式，如内边距、圆角、字号和字重。</td></tr><tr><td><code>.text-bg-{context}</code></td><td>设置徽章的文字颜色和背景色。</td></tr><tr><td><code>.rounded-pill</code></td><td>将徽章改为胶丸形状。</td></tr><tr><td><code>.position-absolute</code></td><td>配合定位工具类，将徽章放置在容器中的指定位置。</td></tr></tbody></table></div><p> 更多样式和用法请阅读 <a href="https://bootstrap-zh.cn/docs/5.3/components/badge/">Bootstrap Badge 官方文档</a>。 </p>`);
			_push(ssrRenderComponent(_sfc_main$7, null, null, _parent));
			_push(`</article><nav${ssrRenderAttrs(mergeProps({
				class: "docs-toc",
				"aria-label": "本页目录"
			}, ssrGetDirectiveProps(_ctx, _directive_scrollspy)))}><ul><li><a href="#headings">标题中的徽章</a></li><li><a href="#buttons">按钮中的徽章</a></li><li><a href="#positioned">定位徽章</a></li><li><a href="#background-colors">背景颜色</a></li><li><a href="#pill-badges">胶丸徽章</a></li><li><a href="#api">样式参考</a></li></ul></nav><!--]-->`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/badge/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export { _sfc_main as default };
