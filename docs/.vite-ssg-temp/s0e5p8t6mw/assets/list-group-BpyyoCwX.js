import { mergeProps, ref, resolveDirective, unref, useSSRContext } from "vue";
import { ssrGetDirectiveProps, ssrInterpolate, ssrRenderAttr, ssrRenderAttrs, ssrRenderComponent, ssrRenderDynamicModel, ssrRenderList } from "vue/server-renderer";
import { c as _plugin_vue_export_helper_default, u as data_default } from "../main.mjs";
import { n as _sfc_main$9, t as _sfc_main$10 } from "./DocsPager-BIdC0rtp.js";
import { useSeoMeta } from "@unhead/vue";
// src/docs/components/list-group/basic-usage.vue
var _sfc_main$8 = {};
function _sfc_ssrRender$6(_ctx, _push, _parent, _attrs) {
	_push(`<ul${ssrRenderAttrs(mergeProps({
		class: "list-group",
		style: { "width": "18rem" }
	}, _attrs))}><li class="list-group-item">An item</li><li class="list-group-item">A second item</li><li class="list-group-item">A third item</li><li class="list-group-item">A fourth item</li><li class="list-group-item">And a fifth one</li></ul>`);
}
var _sfc_setup$8 = _sfc_main$8.setup;
_sfc_main$8.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/list-group/basic-usage.vue");
	return _sfc_setup$8 ? _sfc_setup$8(props, ctx) : void 0;
};
var basic_usage_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$8, [["ssrRender", _sfc_ssrRender$6]]);
// src/docs/components/list-group/checkboxes.vue
var _sfc_main$7 = {
	__name: "checkboxes",
	__ssrInlineRender: true,
	setup(__props) {
		const selected = ref(["library"]);
		const items = [
			{
				id: "home",
				label: "Home"
			},
			{
				id: "library",
				label: "Library"
			},
			{
				id: "notifications",
				label: "Notifications"
			}
		];
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<ul${ssrRenderAttrs(mergeProps({ class: "list-group" }, _attrs))}><!--[-->`);
			ssrRenderList(items, (item) => {
				_push(`<li class="list-group-item p-0"><label class="form-check mb-0 d-flex align-items-center gap-2 w-100 p-3"><input${ssrRenderDynamicModel("checkbox", selected.value, item.id)} class="form-check-input m-0 flex-shrink-0" type="checkbox"${ssrRenderAttr("value", item.id)}> ${ssrInterpolate(item.label)}</label></li>`);
			});
			_push(`<!--]--></ul>`);
		};
	}
};
var _sfc_setup$7 = _sfc_main$7.setup;
_sfc_main$7.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/list-group/checkboxes.vue");
	return _sfc_setup$7 ? _sfc_setup$7(props, ctx) : void 0;
};
// src/docs/components/list-group/contextual-classes.vue
var _sfc_main$6 = {};
function _sfc_ssrRender$5(_ctx, _push, _parent, _attrs) {
	_push(`<ul${ssrRenderAttrs(mergeProps({ class: "list-group" }, _attrs))}><li class="list-group-item list-group-item-action list-group-item-primary">A simple primary list group item</li><li class="list-group-item list-group-item-action list-group-item-secondary">A simple secondary list group item</li><li class="list-group-item list-group-item-action list-group-item-success">A simple success list group item</li><li class="list-group-item list-group-item-action list-group-item-danger">A simple danger list group item</li><li class="list-group-item list-group-item-action list-group-item-warning">A simple warning list group item</li><li class="list-group-item list-group-item-action list-group-item-info">A simple info list group item</li><li class="list-group-item list-group-item-action list-group-item-light">A simple light list group item</li><li class="list-group-item list-group-item-action list-group-item-dark">A simple dark list group item</li></ul>`);
}
var _sfc_setup$6 = _sfc_main$6.setup;
_sfc_main$6.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/list-group/contextual-classes.vue");
	return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
var contextual_classes_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$6, [["ssrRender", _sfc_ssrRender$5]]);
// src/docs/components/list-group/flush.vue
var _sfc_main$5 = {};
function _sfc_ssrRender$4(_ctx, _push, _parent, _attrs) {
	_push(`<div${ssrRenderAttrs(mergeProps({ class: "card" }, _attrs))}><div class="card-header">Featured</div><ul class="list-group list-group-flush"><li class="list-group-item">An item</li><li class="list-group-item">A second item</li><li class="list-group-item">A third item</li></ul></div>`);
}
var _sfc_setup$5 = _sfc_main$5.setup;
_sfc_main$5.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/list-group/flush.vue");
	return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
var flush_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$5, [["ssrRender", _sfc_ssrRender$4]]);
// src/docs/components/list-group/horizontal.vue
var _sfc_main$4 = {};
function _sfc_ssrRender$3(_ctx, _push, _parent, _attrs) {
	_push(`<ul${ssrRenderAttrs(mergeProps({ class: "list-group list-group-horizontal-md" }, _attrs))}><li class="list-group-item">An item</li><li class="list-group-item">A second item</li><li class="list-group-item">A third item</li></ul>`);
}
var _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/list-group/horizontal.vue");
	return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
var horizontal_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$4, [["ssrRender", _sfc_ssrRender$3]]);
// src/docs/components/list-group/links-and-buttons.vue
var _sfc_main$3 = {};
function _sfc_ssrRender$2(_ctx, _push, _parent, _attrs) {
	_push(`<!--[--><div class="list-group"><a href="#" class="list-group-item list-group-item-action active" aria-current="true"> The current link item </a><a href="#" class="list-group-item list-group-item-action">A second link item</a><a href="#" class="list-group-item list-group-item-action">A third link item</a><a href="#" class="list-group-item list-group-item-action">A fourth link item</a><a href="#" class="list-group-item list-group-item-action disabled" aria-disabled="true">A disabled link item</a></div><div class="list-group mt-3"><button type="button" class="list-group-item list-group-item-action active" aria-current="true">The current button</button><button type="button" class="list-group-item list-group-item-action">A second button item</button><button type="button" class="list-group-item list-group-item-action">A third button item</button><button type="button" class="list-group-item list-group-item-action">A fourth button item</button><button type="button" class="list-group-item list-group-item-action" disabled>A disabled button item</button></div><!--]-->`);
}
var _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/list-group/links-and-buttons.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var links_and_buttons_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$3, [["ssrRender", _sfc_ssrRender$2]]);
// src/docs/components/list-group/numbered.vue
var _sfc_main$2 = {};
function _sfc_ssrRender$1(_ctx, _push, _parent, _attrs) {
	_push(`<ol${ssrRenderAttrs(mergeProps({ class: "list-group list-group-numbered" }, _attrs))}><li class="list-group-item d-flex justify-content-between align-items-start"><div class="ms-2 me-auto"><div class="fw-bold">Subheading</div> Content for list item </div><span class="badge text-bg-primary rounded-pill">14</span></li><li class="list-group-item d-flex justify-content-between align-items-start"><div class="ms-2 me-auto"><div class="fw-bold">Subheading</div> Content for list item </div><span class="badge text-bg-primary rounded-pill">14</span></li><li class="list-group-item d-flex justify-content-between align-items-start"><div class="ms-2 me-auto"><div class="fw-bold">Subheading</div> Content for list item </div><span class="badge text-bg-primary rounded-pill">14</span></li></ol>`);
}
var _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/list-group/numbered.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var numbered_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$2, [["ssrRender", _sfc_ssrRender$1]]);
// src/docs/components/list-group/with-badges.vue
var _sfc_main$1 = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
	_push(`<ul${ssrRenderAttrs(mergeProps({ class: "list-group" }, _attrs))}><li class="list-group-item d-flex justify-content-between align-items-center"> Inbox <span class="badge text-bg-primary rounded-pill">14</span></li><li class="list-group-item d-flex justify-content-between align-items-center"> Saved drafts <span class="badge text-bg-secondary rounded-pill">2</span></li><li class="list-group-item d-flex justify-content-between align-items-center"> Todo <span class="badge text-bg-success rounded-pill">3</span></li><li class="list-group-item d-flex justify-content-between align-items-center"> Archived <span class="badge text-bg-light rounded-pill">9</span></li></ul>`);
}
var _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/list-group/with-badges.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var with_badges_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$1, [["ssrRender", _sfc_ssrRender]]);
// src/docs/components/list-group/basic-usage.vue?raw
var basic_usage_default = "<template>\r\n  <ul class=\"list-group\" style=\"width: 18rem\">\r\n    <li class=\"list-group-item\">An item</li>\r\n    <li class=\"list-group-item\">A second item</li>\r\n    <li class=\"list-group-item\">A third item</li>\r\n    <li class=\"list-group-item\">A fourth item</li>\r\n    <li class=\"list-group-item\">And a fifth one</li>\r\n  </ul>\r\n</template>\r\n";
// src/docs/components/list-group/checkboxes.vue?raw
var checkboxes_default = "<template>\r\n  <ul class=\"list-group\">\r\n    <li v-for=\"item in items\" :key=\"item.id\" class=\"list-group-item p-0\">\r\n      <label class=\"form-check mb-0 d-flex align-items-center gap-2 w-100 p-3\">\r\n        <input v-model=\"selected\" class=\"form-check-input m-0 flex-shrink-0\" type=\"checkbox\" :value=\"item.id\" />\r\n        {{ item.label }}\r\n      </label>\r\n    </li>\r\n  </ul>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst selected = ref(['library']);\r\n\r\nconst items = [\r\n  { id: 'home', label: 'Home' },\r\n  { id: 'library', label: 'Library' },\r\n  { id: 'notifications', label: 'Notifications' }\r\n];\r\n<\/script>\r\n";
// src/docs/components/list-group/contextual-classes.vue?raw
var contextual_classes_default = "<template>\r\n  <ul class=\"list-group\">\r\n    <li class=\"list-group-item list-group-item-action list-group-item-primary\">A simple primary list group item</li>\r\n    <li class=\"list-group-item list-group-item-action list-group-item-secondary\">A simple secondary list group item</li>\r\n    <li class=\"list-group-item list-group-item-action list-group-item-success\">A simple success list group item</li>\r\n    <li class=\"list-group-item list-group-item-action list-group-item-danger\">A simple danger list group item</li>\r\n    <li class=\"list-group-item list-group-item-action list-group-item-warning\">A simple warning list group item</li>\r\n    <li class=\"list-group-item list-group-item-action list-group-item-info\">A simple info list group item</li>\r\n    <li class=\"list-group-item list-group-item-action list-group-item-light\">A simple light list group item</li>\r\n    <li class=\"list-group-item list-group-item-action list-group-item-dark\">A simple dark list group item</li>\r\n  </ul>\r\n</template>\r\n";
// src/docs/components/list-group/flush.vue?raw
var flush_default = "<template>\r\n  <div class=\"card\">\r\n    <div class=\"card-header\">Featured</div>\r\n    <ul class=\"list-group list-group-flush\">\r\n      <li class=\"list-group-item\">An item</li>\r\n      <li class=\"list-group-item\">A second item</li>\r\n      <li class=\"list-group-item\">A third item</li>\r\n    </ul>\r\n  </div>\r\n</template>\r\n";
// src/docs/components/list-group/horizontal.vue?raw
var horizontal_default = "<template>\r\n  <ul class=\"list-group list-group-horizontal-md\">\r\n    <li class=\"list-group-item\">An item</li>\r\n    <li class=\"list-group-item\">A second item</li>\r\n    <li class=\"list-group-item\">A third item</li>\r\n  </ul>\r\n</template>\r\n";
// src/docs/components/list-group/links-and-buttons.vue?raw
var links_and_buttons_default = "<template>\r\n  <div class=\"list-group\">\r\n    <a href=\"#\" class=\"list-group-item list-group-item-action active\" aria-current=\"true\" @click.prevent> The current link item </a>\r\n    <a href=\"#\" class=\"list-group-item list-group-item-action\" @click.prevent>A second link item</a>\r\n    <a href=\"#\" class=\"list-group-item list-group-item-action\" @click.prevent>A third link item</a>\r\n    <a href=\"#\" class=\"list-group-item list-group-item-action\" @click.prevent>A fourth link item</a>\r\n    <a href=\"#\" class=\"list-group-item list-group-item-action disabled\" aria-disabled=\"true\">A disabled link item</a>\r\n  </div>\r\n  <div class=\"list-group mt-3\">\r\n    <button type=\"button\" class=\"list-group-item list-group-item-action active\" aria-current=\"true\">The current button</button>\r\n    <button type=\"button\" class=\"list-group-item list-group-item-action\">A second button item</button>\r\n    <button type=\"button\" class=\"list-group-item list-group-item-action\">A third button item</button>\r\n    <button type=\"button\" class=\"list-group-item list-group-item-action\">A fourth button item</button>\r\n    <button type=\"button\" class=\"list-group-item list-group-item-action\" disabled>A disabled button item</button>\r\n  </div>\r\n</template>\r\n";
// src/docs/components/list-group/numbered.vue?raw
var numbered_default = "<template>\r\n  <ol class=\"list-group list-group-numbered\">\r\n    <li class=\"list-group-item d-flex justify-content-between align-items-start\">\r\n      <div class=\"ms-2 me-auto\">\r\n        <div class=\"fw-bold\">Subheading</div>\r\n        Content for list item\r\n      </div>\r\n      <span class=\"badge text-bg-primary rounded-pill\">14</span>\r\n    </li>\r\n    <li class=\"list-group-item d-flex justify-content-between align-items-start\">\r\n      <div class=\"ms-2 me-auto\">\r\n        <div class=\"fw-bold\">Subheading</div>\r\n        Content for list item\r\n      </div>\r\n      <span class=\"badge text-bg-primary rounded-pill\">14</span>\r\n    </li>\r\n    <li class=\"list-group-item d-flex justify-content-between align-items-start\">\r\n      <div class=\"ms-2 me-auto\">\r\n        <div class=\"fw-bold\">Subheading</div>\r\n        Content for list item\r\n      </div>\r\n      <span class=\"badge text-bg-primary rounded-pill\">14</span>\r\n    </li>\r\n  </ol>\r\n</template>\r\n";
// src/docs/components/list-group/with-badges.vue?raw
var with_badges_default = "<template>\r\n  <ul class=\"list-group\">\r\n    <li class=\"list-group-item d-flex justify-content-between align-items-center\">\r\n      Inbox\r\n      <span class=\"badge text-bg-primary rounded-pill\">14</span>\r\n    </li>\r\n    <li class=\"list-group-item d-flex justify-content-between align-items-center\">\r\n      Saved drafts\r\n      <span class=\"badge text-bg-secondary rounded-pill\">2</span>\r\n    </li>\r\n    <li class=\"list-group-item d-flex justify-content-between align-items-center\">\r\n      Todo\r\n      <span class=\"badge text-bg-success rounded-pill\">3</span>\r\n    </li>\r\n    <li class=\"list-group-item d-flex justify-content-between align-items-center\">\r\n      Archived\r\n      <span class=\"badge text-bg-light rounded-pill\">9</span>\r\n    </li>\r\n  </ul>\r\n</template>\r\n";
// src/docs/components/list-group/index.vue
var title = "列表组";
var description = "使用灵活可扩展的 Bootstrap 列表组展示内容、链接和按钮，支持徽章、编号、横排和多选列表。";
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
			_push(`<!--[--><article class="docs-content"><h1>${ssrInterpolate(title)}</h1><p class="lead">${ssrInterpolate(description)}</p><div class="docs-callout docs-callout-info"> 列表组使用 <a href="https://bootstrap-zh.cn/docs/5.3/components/list-group/">Bootstrap List group</a> 样式，本组件库未对其提供额外的 Vue 封装。 示例使用带 Bootstrap 类名的 HTML，可直接放入 Vue 模板。 </div><h2 id="basic-usage">基础用法<a class="anchor-link" href="#basic-usage" aria-label="基础用法"></a></h2><p> 在 <code>.list-group</code> 容器中放置若干 <code>.list-group-item</code>，即可创建纵向列表，相邻项之间以边框分隔。 默认列表组会占满父容器的宽度，下例使用 <code>18rem</code> 的宽度便于展示；可按需要调整或使用工具类。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(basic_usage_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$9, { code: unref(basic_usage_default) }, null, _parent));
			_push(`<h2 id="links-and-buttons">链接与按钮<a class="anchor-link" href="#links-and-buttons" aria-label="链接与按钮"></a></h2><p> 使用 <code>&lt;a&gt;</code> 或 <code>&lt;button&gt;</code> 作为交互项，并附加 <code>.list-group-item-action</code>，使其在悬停、聚焦时显示反馈。 当前项使用 <code>.active</code> 和 <code>aria-current=&quot;true&quot;</code>。禁用链接需同时使用 <code>.disabled</code> 和 <code>aria-disabled=&quot;true&quot;</code>； 原生按钮则使用 <code>disabled</code> 属性。下例链接仅用于展示交互样式，点击时阻止默认跳转，不会真正导航。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(links_and_buttons_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$9, { code: unref(links_and_buttons_default) }, null, _parent));
			_push(`<h2 id="with-badges">配合徽章<a class="anchor-link" href="#with-badges" aria-label="配合徽章"></a></h2><p> 使用 <code>.d-flex</code> 将列表项设为弹性布局，再用 <code>.justify-content-between.align-items-center</code> 将标签和计数分列两端。 徽章使用 <code>.text-bg-*</code> 设置对比清楚的前景色和背景色，并使用圆角样式显示计数。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(with_badges_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$9, { code: unref(with_badges_default) }, null, _parent));
			_push(`<h2 id="numbered">编号列表<a class="anchor-link" href="#numbered" aria-label="编号列表"></a></h2><p> 在有序列表的 <code>.list-group</code> 上添加 <code>.list-group-numbered</code>，可通过 CSS 计数器生成编号。每个 <code>&lt;li&gt;</code> 添加 <code>.list-group-item</code>，可在内容中组合标题和说明文字。示例用 <code>.d-flex</code> 排布文本和徽章，并为文本区域添加 <code>.me-auto</code>，让它占据余下空间。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(numbered_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$9, { code: unref(numbered_default) }, null, _parent));
			_push(`<h2 id="horizontal">横排<a class="anchor-link" href="#horizontal" aria-label="横排"></a></h2><p> 使用 <code>.list-group-horizontal</code> 可将列表项横向排列，边框也相应变为项与项之间的竖线。还可根据视口调整方向，例如下例的 <code>.list-group-horizontal-md</code>：小屏纵向显示，达到 <code>md</code> 断点后横向显示。调整浏览器宽度可查看效果。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(horizontal_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$9, { code: unref(horizontal_default) }, null, _parent));
			_push(`<h2 id="contextual-classes">上下文颜色<a class="anchor-link" href="#contextual-classes" aria-label="上下文颜色"></a></h2><p> 为列表项添加 <code>.list-group-item-{context}</code>，可设置该项的背景、文字和边框颜色。支持 <code>primary | secondary | success | danger | warning | info | light | dark</code> 八种颜色。示例同时使用 <code>.list-group-item-action</code>，为项添加交互反馈；这些项只使用普通 <code>&lt;li&gt;</code> 元素，自身不执行操作。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(contextual_classes_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$9, { code: unref(contextual_classes_default) }, null, _parent));
			_push(`<h2 id="flush">无边框列表<a class="anchor-link" href="#flush" aria-label="无边框列表"></a></h2><p> 添加 <code>.list-group-flush</code> 可移除列表组外侧边框、首尾项的上下边框和圆角，仅保留各项之间的分隔线。它适用于需要与容器边缘贴合的场合，例如下方卡片内部。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(flush_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$9, { code: unref(flush_default) }, null, _parent));
			_push(`<h2 id="checkboxes">复选框列表<a class="anchor-link" href="#checkboxes" aria-label="复选框列表"></a></h2><p> 可在列表项内放入 Bootstrap 的 <code>.form-check</code> 和 <code>.form-check-input</code>。本例使用 <code>&lt;label&gt;</code> 包住整个列表项，让文字和复选框都可点击；用 <code>v-model</code> 绑定各项的选中状态。这里使用 <code>.mb-0</code> 去除复选框标签的默认下边距，选中变化由 Vue 管理。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$7, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$9, { code: unref(checkboxes_default) }, null, _parent));
			_push(`<h2 id="api">样式参考<a class="anchor-link" href="#api" aria-label="样式参考"></a></h2><div class="table-responsive"><table class="table"><thead><tr><th>类名</th><th>说明</th></tr></thead><tbody><tr><td><code>.list-group</code></td><td>创建纵向列表组容器并设置边框圆角。</td></tr><tr><td><code>.list-group-item</code></td><td>设置单个列表项的内边距、背景和边框。</td></tr><tr><td><code>.list-group-item-action</code></td><td>为可交互的链接或按钮项添加宽度、文字对齐和悬停、聚焦状态；也可搭配 <code>.active</code>。</td></tr><tr><td><code>.list-group-numbered</code></td><td>为有序列表添加自动编号。</td></tr><tr><td><code>.list-group-horizontal*</code></td><td>将列表项横向排列，可追加断点后缀，如 <code>-md</code>。</td></tr><tr><td><code>.list-group-item-{context}</code></td><td>为列表项设置相应的上下文内容颜色，配合 <code>.list-group-item-action</code> 仍保留交互状态。</td></tr><tr><td><code>.list-group-flush</code></td><td>移除列表组的外框和圆角，让列表与外部容器贴合。</td></tr><tr><td><code>--bs-list-group-*</code></td><td>通过 CSS 变量自定义列表组和列表项的间距、配色、边框等局部样式。</td></tr></tbody></table></div><p> 更多样式与用法请阅读 <a href="https://bootstrap-zh.cn/docs/5.3/components/list-group/">Bootstrap List group 官方文档</a>。 </p>`);
			_push(ssrRenderComponent(_sfc_main$10, null, null, _parent));
			_push(`</article><nav${ssrRenderAttrs(mergeProps({
				class: "docs-toc",
				"aria-label": "本页目录"
			}, ssrGetDirectiveProps(_ctx, _directive_scrollspy)))}><ul><li><a href="#basic-usage">基础用法</a></li><li><a href="#links-and-buttons">链接与按钮</a></li><li><a href="#with-badges">配合徽章</a></li><li><a href="#numbered">编号列表</a></li><li><a href="#horizontal">横排</a></li><li><a href="#contextual-classes">上下文颜色</a></li><li><a href="#flush">无边框列表</a></li><li><a href="#checkboxes">复选框列表</a></li><li><a href="#api">样式参考</a></li></ul></nav><!--]-->`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/list-group/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export { _sfc_main as default };
