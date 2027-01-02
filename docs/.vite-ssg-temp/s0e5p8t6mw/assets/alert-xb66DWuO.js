import { createElementBlock, createElementVNode, markRaw, mergeProps, openBlock, ref, resolveDirective, unref, useSSRContext } from "vue";
import { ssrGetDirectiveProps, ssrInterpolate, ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { c as _plugin_vue_export_helper_default, u as data_default } from "../main.mjs";
import { n as _sfc_main$6, t as _sfc_main$7 } from "./DocsPager-BIdC0rtp.js";
import { useSeoMeta } from "@unhead/vue";
// src/docs/components/alert/additional-content.vue
var _sfc_main$5 = {};
function _sfc_ssrRender$3(_ctx, _push, _parent, _attrs) {
	_push(`<div${ssrRenderAttrs(mergeProps({
		class: "alert alert-success mb-0",
		role: "alert"
	}, _attrs))}><h4 class="alert-heading">Well done!</h4><p> Aww yeah, you successfully read this important alert message. This example text is going to run a bit longer so that you can see how spacing within an alert works with this kind of content. </p><hr><p class="mb-0">Whenever you need to, be sure to use margin utilities to keep things nice and tidy.</p></div>`);
}
var _sfc_setup$5 = _sfc_main$5.setup;
_sfc_main$5.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/alert/additional-content.vue");
	return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
var additional_content_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$5, [["ssrRender", _sfc_ssrRender$3]]);
// src/docs/components/alert/alert-link.vue
var _sfc_main$4 = {};
function _sfc_ssrRender$2(_ctx, _push, _parent, _attrs) {
	_push(`<!--[--><div class="alert alert-primary" role="alert"> A simple primary alert with <a href="#" class="alert-link">an example link</a>. Give it a click if you like. </div><div class="alert alert-secondary" role="alert"> A simple secondary alert with <a href="#" class="alert-link">an example link</a>. Give it a click if you like. </div><div class="alert alert-success" role="alert"> A simple success alert with <a href="#" class="alert-link">an example link</a>. Give it a click if you like. </div><div class="alert alert-danger" role="alert">A simple danger alert with <a href="#" class="alert-link">an example link</a>. Give it a click if you like.</div><div class="alert alert-warning" role="alert"> A simple warning alert with <a href="#" class="alert-link">an example link</a>. Give it a click if you like. </div><div class="alert alert-info" role="alert">A simple info alert with <a href="#" class="alert-link">an example link</a>. Give it a click if you like.</div><div class="alert alert-light" role="alert">A simple light alert with <a href="#" class="alert-link">an example link</a>. Give it a click if you like.</div><div class="alert alert-dark mb-0" role="alert"> A simple dark alert with <a href="#" class="alert-link">an example link</a>. Give it a click if you like. </div><!--]-->`);
}
var _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/alert/alert-link.vue");
	return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
var alert_link_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$4, [["ssrRender", _sfc_ssrRender$2]]);
// src/docs/components/alert/basic-usage.vue
var _sfc_main$3 = {};
function _sfc_ssrRender$1(_ctx, _push, _parent, _attrs) {
	_push(`<!--[--><div class="alert alert-primary" role="alert">A simple primary alert—check it out!</div><div class="alert alert-secondary" role="alert">A simple secondary alert—check it out!</div><div class="alert alert-success" role="alert">A simple success alert—check it out!</div><div class="alert alert-danger" role="alert">A simple danger alert—check it out!</div><div class="alert alert-warning" role="alert">A simple warning alert—check it out!</div><div class="alert alert-info" role="alert">A simple info alert—check it out!</div><div class="alert alert-light" role="alert">A simple light alert—check it out!</div><div class="alert alert-dark mb-0" role="alert">A simple dark alert—check it out!</div><!--]-->`);
}
var _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/alert/basic-usage.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var basic_usage_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$3, [["ssrRender", _sfc_ssrRender$1]]);
// src/docs/components/alert/dismissible.vue
var _sfc_main$2 = {
	__name: "dismissible",
	__ssrInlineRender: true,
	setup(__props) {
		const visible = ref(true);
		return (_ctx, _push, _parent, _attrs) => {
			if (visible.value) _push(`<div${ssrRenderAttrs(mergeProps({
				class: "alert alert-warning alert-dismissible",
				role: "alert"
			}, _attrs))}><strong>Holy guacamole!</strong> You should check in on some of those fields below. <button type="button" class="btn-close" aria-label="Close"></button></div>`);
			else _push(`<!---->`);
		};
	}
};
var _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/alert/dismissible.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
// ~icons/bi/exclamation-triangle
var _hoisted_1 = {
	class: "bi",
	viewBox: "0 0 16 16",
	width: "1em",
	height: "1em"
};
function render(_ctx, _cache) {
	return openBlock(), createElementBlock("svg", _hoisted_1, [..._cache[0] || (_cache[0] = [createElementVNode("g", { fill: "currentColor" }, [createElementVNode("path", { d: "M7.938 2.016A.13.13 0 0 1 8.002 2a.13.13 0 0 1 .063.016a.15.15 0 0 1 .054.057l6.857 11.667c.036.06.035.124.002.183a.2.2 0 0 1-.054.06a.1.1 0 0 1-.066.017H1.146a.1.1 0 0 1-.066-.017a.2.2 0 0 1-.054-.06a.18.18 0 0 1 .002-.183L7.884 2.073a.15.15 0 0 1 .054-.057m1.044-.45a1.13 1.13 0 0 0-1.96 0L.165 13.233c-.457.778.091 1.767.98 1.767h13.713c.889 0 1.438-.99.98-1.767z" }), createElementVNode("path", { d: "M7.002 12a1 1 0 1 1 2 0a1 1 0 0 1-2 0M7.1 5.995a.905.905 0 1 1 1.8 0l-.35 3.507a.552.552 0 0 1-1.1 0z" })], -1)])]);
}
var exclamation_triangle_default = markRaw({
	name: "bi-exclamation-triangle",
	render
});
// src/docs/components/alert/icons.vue
var _sfc_main$1 = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
	const _component_bi_exclamation_triangle = exclamation_triangle_default;
	_push(`<div${ssrRenderAttrs(mergeProps({
		class: "alert alert-primary d-flex align-items-center mb-0",
		role: "alert"
	}, _attrs))}>`);
	_push(ssrRenderComponent(_component_bi_exclamation_triangle, { class: "flex-shrink-0 me-2" }, null, _parent));
	_push(`<div>An example alert with an icon</div></div>`);
}
var _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/alert/icons.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var icons_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$1, [["ssrRender", _sfc_ssrRender]]);
// src/docs/components/alert/additional-content.vue?raw
var additional_content_default = "<template>\r\n  <div class=\"alert alert-success mb-0\" role=\"alert\">\r\n    <h4 class=\"alert-heading\">Well done!</h4>\r\n    <p>\r\n      Aww yeah, you successfully read this important alert message. This example text is going to run a bit longer so that you can see how spacing within an\r\n      alert works with this kind of content.\r\n    </p>\r\n    <hr />\r\n    <p class=\"mb-0\">Whenever you need to, be sure to use margin utilities to keep things nice and tidy.</p>\r\n  </div>\r\n</template>\r\n";
// src/docs/components/alert/alert-link.vue?raw
var alert_link_default = "<template>\r\n  <div class=\"alert alert-primary\" role=\"alert\">\r\n    A simple primary alert with <a href=\"#\" class=\"alert-link\">an example link</a>. Give it a click if you like.\r\n  </div>\r\n  <div class=\"alert alert-secondary\" role=\"alert\">\r\n    A simple secondary alert with <a href=\"#\" class=\"alert-link\">an example link</a>. Give it a click if you like.\r\n  </div>\r\n  <div class=\"alert alert-success\" role=\"alert\">\r\n    A simple success alert with <a href=\"#\" class=\"alert-link\">an example link</a>. Give it a click if you like.\r\n  </div>\r\n  <div class=\"alert alert-danger\" role=\"alert\">A simple danger alert with <a href=\"#\" class=\"alert-link\">an example link</a>. Give it a click if you like.</div>\r\n  <div class=\"alert alert-warning\" role=\"alert\">\r\n    A simple warning alert with <a href=\"#\" class=\"alert-link\">an example link</a>. Give it a click if you like.\r\n  </div>\r\n  <div class=\"alert alert-info\" role=\"alert\">A simple info alert with <a href=\"#\" class=\"alert-link\">an example link</a>. Give it a click if you like.</div>\r\n  <div class=\"alert alert-light\" role=\"alert\">A simple light alert with <a href=\"#\" class=\"alert-link\">an example link</a>. Give it a click if you like.</div>\r\n  <div class=\"alert alert-dark mb-0\" role=\"alert\">\r\n    A simple dark alert with <a href=\"#\" class=\"alert-link\">an example link</a>. Give it a click if you like.\r\n  </div>\r\n</template>\r\n";
// src/docs/components/alert/basic-usage.vue?raw
var basic_usage_default = "<template>\r\n  <div class=\"alert alert-primary\" role=\"alert\">A simple primary alert—check it out!</div>\r\n  <div class=\"alert alert-secondary\" role=\"alert\">A simple secondary alert—check it out!</div>\r\n  <div class=\"alert alert-success\" role=\"alert\">A simple success alert—check it out!</div>\r\n  <div class=\"alert alert-danger\" role=\"alert\">A simple danger alert—check it out!</div>\r\n  <div class=\"alert alert-warning\" role=\"alert\">A simple warning alert—check it out!</div>\r\n  <div class=\"alert alert-info\" role=\"alert\">A simple info alert—check it out!</div>\r\n  <div class=\"alert alert-light\" role=\"alert\">A simple light alert—check it out!</div>\r\n  <div class=\"alert alert-dark mb-0\" role=\"alert\">A simple dark alert—check it out!</div>\r\n</template>\r\n";
// src/docs/components/alert/dismissible.vue?raw
var dismissible_default = "<template>\r\n  <Transition name=\"bv-fadeIn\">\r\n    <div v-if=\"visible\" class=\"alert alert-warning alert-dismissible\" role=\"alert\">\r\n      <strong>Holy guacamole!</strong> You should check in on some of those fields below.\r\n      <button type=\"button\" class=\"btn-close\" aria-label=\"Close\" @click=\"visible = false\"></button>\r\n    </div>\r\n  </Transition>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst visible = ref(true);\r\n<\/script>\r\n";
// src/docs/components/alert/icons.vue?raw
var icons_default = "<template>\r\n  <div class=\"alert alert-primary d-flex align-items-center mb-0\" role=\"alert\">\r\n    <bi-exclamation-triangle class=\"flex-shrink-0 me-2\" />\r\n    <div>An example alert with an icon</div>\r\n  </div>\r\n</template>\r\n";
// src/docs/components/alert/index.vue
var title = "警示框";
var description = "使用少量灵活可用的警示消息，为典型的用户操作情境提供反馈。";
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
			_push(`<!--[--><article class="docs-content"><h1>${ssrInterpolate(title)}</h1><p class="lead">${ssrInterpolate(description)}</p><div class="docs-callout docs-callout-info"> 警示框使用 <a href="https://bootstrap-zh.cn/docs/5.3/components/alerts/">Bootstrap Alert</a> 样式，本组件库未对其提供额外的 Vue 封装。 </div><h2 id="basic-usage">基础用法<a class="anchor-link" href="#basic-usage" aria-label="基础用法"></a></h2><p> 使用 <code>.alert</code> 搭配上下文样式类（如 <code>.alert-primary</code>）创建警示框。提供八种上下文样式： <code>.alert-primary</code>、<code>.alert-secondary</code>、<code>.alert-success</code>、<code>.alert-danger</code>、 <code>.alert-warning</code>、<code>.alert-info</code>、<code>.alert-light</code> 和 <code>.alert-dark</code>。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(basic_usage_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$6, { code: unref(basic_usage_default) }, null, _parent));
			_push(`<h2 id="alert-link">链接颜色<a class="anchor-link" href="#alert-link" aria-label="链接颜色"></a></h2><p>在警示框内为链接添加 <code>.alert-link</code>，使链接颜色与该警示框的上下文样式相匹配。</p><div class="docs-example">`);
			_push(ssrRenderComponent(alert_link_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$6, { code: unref(alert_link_default) }, null, _parent));
			_push(`<h2 id="additional-content">附加内容<a class="anchor-link" href="#additional-content" aria-label="附加内容"></a></h2><p>警示框内可以放置标题、段落和分隔线，使用 <code>.alert-heading</code> 设置标题样式，使用间距工具类控制内容间距。</p><div class="docs-example">`);
			_push(ssrRenderComponent(additional_content_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$6, { code: unref(additional_content_default) }, null, _parent));
			_push(`<h2 id="icons">图标<a class="anchor-link" href="#icons" aria-label="图标"></a></h2><p>警示框内可以放置图标，使用 <code>.d-flex</code> 和 <code>.align-items-center</code> 将图标与文本水平对齐。</p><div class="docs-example">`);
			_push(ssrRenderComponent(icons_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$6, { code: unref(icons_default) }, null, _parent));
			_push(`<h2 id="dismissible">关闭警示框<a class="anchor-link" href="#dismissible" aria-label="关闭警示框"></a></h2><p> 为警示框添加 <code>.alert-dismissible</code> 并放置关闭按钮，为按钮设置可访问的 <code>aria-label</code>。使用 Vue 的 <code>&lt;Transition&gt;</code> 包裹警示框，并通过 <code>v-if</code> 控制显示；点击按钮后将 <code>visible</code> 设为 <code>false</code>，关闭时会应用系统内置的 <code>bv-fadeIn</code> 淡出过渡，过渡结束后移除元素。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$2, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$6, { code: unref(dismissible_default) }, null, _parent));
			_push(`<h2 id="api">样式与属性<a class="anchor-link" href="#api" aria-label="样式与属性"></a></h2><div class="table-responsive"><table class="table"><thead><tr><th>类名或属性</th><th>类型</th><th>说明</th></tr></thead><tbody><tr><td><code>.alert</code></td><td>基础样式</td><td>提供警示框的布局、间距和基础外观。</td></tr><tr><td><code>.alert-{context}</code></td><td>上下文样式</td><td>设置警示框的颜色，支持上述八种上下文值。</td></tr><tr><td><code>.alert-heading</code></td><td>标题样式</td><td>使标题的样式与警示框上下文匹配。</td></tr><tr><td><code>.alert-link</code></td><td>链接样式</td><td>使警示框内的链接样式与警示框上下文匹配。</td></tr><tr><td><code>.alert-dismissible</code></td><td>关闭样式</td><td>为关闭按钮预留空间。</td></tr><tr><td><code>role=&quot;alert&quot;</code></td><td>属性</td><td>将警示框标记为辅助技术的警报内容。</td></tr><tr><td><code>name=&quot;bv-fadeIn&quot;</code></td><td>内置过渡</td><td>配合 Vue 的 <code>&lt;Transition&gt;</code> 使用，为警示框提供淡入、淡出过渡，无需额外定义样式。</td></tr></tbody></table></div><p> 更多用法和配置请查阅 <a href="https://bootstrap-zh.cn/docs/5.3/components/alerts/">Bootstrap Alert 官方文档</a>。 </p>`);
			_push(ssrRenderComponent(_sfc_main$7, null, null, _parent));
			_push(`</article><nav${ssrRenderAttrs(mergeProps({
				class: "docs-toc",
				"aria-label": "本页目录"
			}, ssrGetDirectiveProps(_ctx, _directive_scrollspy)))}><ul><li><a href="#basic-usage">基础用法</a></li><li><a href="#alert-link">链接颜色</a></li><li><a href="#additional-content">附加内容</a></li><li><a href="#icons">图标</a></li><li><a href="#dismissible">关闭警示框</a></li><li><a href="#api">样式与属性</a></li></ul></nav><!--]-->`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/alert/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export { _sfc_main as default };
