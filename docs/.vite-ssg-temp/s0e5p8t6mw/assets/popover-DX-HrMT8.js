import { createTextVNode, createVNode, mergeProps, resolveComponent, resolveDirective, unref, useSSRContext, withCtx } from "vue";
import { ssrGetDirectiveProps, ssrInterpolate, ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { c as _plugin_vue_export_helper_default, u as data_default } from "../main.mjs";
import { n as _sfc_main$5, t as _sfc_main$6 } from "./DocsPager-BIdC0rtp.js";
import { useSeoMeta } from "@unhead/vue";
// src/docs/components/popover/basic-usage.vue
var _sfc_main$4 = {};
function _sfc_ssrRender$3(_ctx, _push, _parent, _attrs) {
	const _component_BvPopover = resolveComponent("BvPopover");
	_push(ssrRenderComponent(_component_BvPopover, mergeProps({
		title: "Popover title",
		content: "Floating UI positions this Bootstrap-styled popover.",
		placement: "top"
	}, _attrs), {
		default: withCtx((_, _push, _parent, _scopeId) => {
			if (_push) _push(` Vue 组件 `);
			else return [createTextVNode(" Vue 组件 ")];
		}),
		_: 1
	}, _parent));
}
var _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/popover/basic-usage.vue");
	return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
var basic_usage_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$4, [["ssrRender", _sfc_ssrRender$3]]);
// src/docs/components/popover/content.vue
var _sfc_main$3 = {};
function _sfc_ssrRender$2(_ctx, _push, _parent, _attrs) {
	const _component_BvPopover = resolveComponent("BvPopover");
	_push(`<div${ssrRenderAttrs(mergeProps({ class: "d-flex flex-wrap gap-3" }, _attrs))}>`);
	_push(ssrRenderComponent(_component_BvPopover, {
		title: "属性标题",
		content: "通过 title 和 content 属性提供弹出框文本。"
	}, {
		default: withCtx((_, _push, _parent, _scopeId) => {
			if (_push) _push(`使用属性`);
			else return [createTextVNode("使用属性")];
		}),
		_: 1
	}, _parent));
	_push(ssrRenderComponent(_component_BvPopover, null, {
		title: withCtx((_, _push, _parent, _scopeId) => {
			if (_push) _push(`<span class="text-primary"${_scopeId}>插槽标题</span>`);
			else return [createVNode("span", { class: "text-primary" }, "插槽标题")];
		}),
		content: withCtx((_, _push, _parent, _scopeId) => {
			if (_push) _push(`<p class="mb-0"${_scopeId}>插槽可以包含<strong${_scopeId}>自定义格式</strong>和多行内容。</p>`);
			else return [createVNode("p", { class: "mb-0" }, [
				createTextVNode("插槽可以包含"),
				createVNode("strong", null, "自定义格式"),
				createTextVNode("和多行内容。")
			])];
		}),
		default: withCtx((_, _push, _parent, _scopeId) => {
			if (_push) _push(` 使用插槽 `);
			else return [createTextVNode(" 使用插槽 ")];
		}),
		_: 1
	}, _parent));
	_push(`</div>`);
}
var _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/popover/content.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var content_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$3, [["ssrRender", _sfc_ssrRender$2]]);
// src/docs/components/popover/placement.vue
var _sfc_main$2 = {};
function _sfc_ssrRender$1(_ctx, _push, _parent, _attrs) {
	const _component_BvPopover = resolveComponent("BvPopover");
	_push(`<div${ssrRenderAttrs(mergeProps({ class: "d-flex flex-wrap justify-content-center gap-3 py-5" }, _attrs))}>`);
	_push(ssrRenderComponent(_component_BvPopover, {
		placement: "top",
		title: "上方",
		content: "placement 设置弹出框的期望位置。"
	}, {
		default: withCtx((_, _push, _parent, _scopeId) => {
			if (_push) _push(`上方`);
			else return [createTextVNode("上方")];
		}),
		_: 1
	}, _parent));
	_push(ssrRenderComponent(_component_BvPopover, {
		placement: "right",
		offset: 16,
		title: "右侧",
		content: "offset 设置触发器与弹出框之间的间距。"
	}, {
		default: withCtx((_, _push, _parent, _scopeId) => {
			if (_push) _push(`右侧，间距 16`);
			else return [createTextVNode("右侧，间距 16")];
		}),
		_: 1
	}, _parent));
	_push(ssrRenderComponent(_component_BvPopover, {
		placement: "bottom",
		"max-width": "12rem",
		title: "较窄内容",
		content: "max-width 限制弹出框最大宽度，内容较长时会自动换行。"
	}, {
		default: withCtx((_, _push, _parent, _scopeId) => {
			if (_push) _push(`最大宽度 12rem`);
			else return [createTextVNode("最大宽度 12rem")];
		}),
		_: 1
	}, _parent));
	_push(ssrRenderComponent(_component_BvPopover, {
		placement: "left",
		"max-width": "24rem",
		title: "较宽内容",
		content: "可以根据内容需要调整弹出框的最大宽度。"
	}, {
		default: withCtx((_, _push, _parent, _scopeId) => {
			if (_push) _push(`最大宽度 24rem`);
			else return [createTextVNode("最大宽度 24rem")];
		}),
		_: 1
	}, _parent));
	_push(`</div>`);
}
var _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/popover/placement.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var placement_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$2, [["ssrRender", _sfc_ssrRender$1]]);
// src/docs/components/popover/trigger.vue
var _sfc_main$1 = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
	const _component_BvPopover = resolveComponent("BvPopover");
	_push(`<div${ssrRenderAttrs(mergeProps({ class: "d-flex flex-wrap gap-3" }, _attrs))}>`);
	_push(ssrRenderComponent(_component_BvPopover, {
		trigger: "click",
		title: "点击触发",
		content: "单击按钮可打开或关闭弹出框。"
	}, {
		default: withCtx((_, _push, _parent, _scopeId) => {
			if (_push) _push(`点击`);
			else return [createTextVNode("点击")];
		}),
		_: 1
	}, _parent));
	_push(ssrRenderComponent(_component_BvPopover, {
		trigger: "hover",
		title: "悬停触发",
		content: "指针移入按钮时打开，移出后关闭。"
	}, {
		default: withCtx((_, _push, _parent, _scopeId) => {
			if (_push) _push(`悬停`);
			else return [createTextVNode("悬停")];
		}),
		_: 1
	}, _parent));
	_push(ssrRenderComponent(_component_BvPopover, {
		trigger: "focus",
		title: "聚焦触发",
		content: "按钮获得焦点时打开，焦点移出后关闭。"
	}, {
		default: withCtx((_, _push, _parent, _scopeId) => {
			if (_push) _push(`聚焦（Tab）`);
			else return [createTextVNode("聚焦（Tab）")];
		}),
		_: 1
	}, _parent));
	_push(ssrRenderComponent(_component_BvPopover, {
		trigger: "hover focus",
		title: "悬停或聚焦触发",
		content: "同时支持鼠标悬停和键盘聚焦。"
	}, {
		default: withCtx((_, _push, _parent, _scopeId) => {
			if (_push) _push(`悬停或聚焦`);
			else return [createTextVNode("悬停或聚焦")];
		}),
		_: 1
	}, _parent));
	_push(`</div>`);
}
var _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/popover/trigger.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var trigger_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$1, [["ssrRender", _sfc_ssrRender]]);
// src/docs/components/popover/basic-usage.vue?raw
var basic_usage_default = "<template>\r\n    <BvPopover title=\"Popover title\" content=\"Floating UI positions this Bootstrap-styled popover.\" placement=\"top\"> Vue 组件 </BvPopover>\r\n</template>\r\n";
// src/docs/components/popover/content.vue?raw
var content_default = "<template>\r\n  <div class=\"d-flex flex-wrap gap-3\">\r\n    <BvPopover title=\"属性标题\" content=\"通过 title 和 content 属性提供弹出框文本。\">使用属性</BvPopover>\r\n\r\n    <BvPopover>\r\n      <template #title><span class=\"text-primary\">插槽标题</span></template>\r\n      <template #content>\r\n        <p class=\"mb-0\">插槽可以包含<strong>自定义格式</strong>和多行内容。</p>\r\n      </template>\r\n      使用插槽\r\n    </BvPopover>\r\n  </div>\r\n</template>\r\n";
// src/docs/components/popover/placement.vue?raw
var placement_default = "<template>\r\n  <div class=\"d-flex flex-wrap justify-content-center gap-3 py-5\">\r\n    <BvPopover placement=\"top\" title=\"上方\" content=\"placement 设置弹出框的期望位置。\">上方</BvPopover>\r\n    <BvPopover placement=\"right\" :offset=\"16\" title=\"右侧\" content=\"offset 设置触发器与弹出框之间的间距。\">右侧，间距 16</BvPopover>\r\n    <BvPopover placement=\"bottom\" max-width=\"12rem\" title=\"较窄内容\" content=\"max-width 限制弹出框最大宽度，内容较长时会自动换行。\">最大宽度 12rem</BvPopover>\r\n    <BvPopover placement=\"left\" max-width=\"24rem\" title=\"较宽内容\" content=\"可以根据内容需要调整弹出框的最大宽度。\">最大宽度 24rem</BvPopover>\r\n  </div>\r\n</template>\r\n";
// src/docs/components/popover/trigger.vue?raw
var trigger_default = "<template>\r\n  <div class=\"d-flex flex-wrap gap-3\">\r\n    <BvPopover trigger=\"click\" title=\"点击触发\" content=\"单击按钮可打开或关闭弹出框。\">点击</BvPopover>\r\n    <BvPopover trigger=\"hover\" title=\"悬停触发\" content=\"指针移入按钮时打开，移出后关闭。\">悬停</BvPopover>\r\n    <BvPopover trigger=\"focus\" title=\"聚焦触发\" content=\"按钮获得焦点时打开，焦点移出后关闭。\">聚焦（Tab）</BvPopover>\r\n    <BvPopover trigger=\"hover focus\" title=\"悬停或聚焦触发\" content=\"同时支持鼠标悬停和键盘聚焦。\">悬停或聚焦</BvPopover>\r\n  </div>\r\n</template>\r\n";
// src/docs/components/popover/index.vue
var title = "弹出框";
var description = "使用基于 Bootstrap 样式、由 Floating UI 定位的 Vue 弹出框组件。";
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
			_push(`<!--[--><article class="docs-content"><h1>${ssrInterpolate(title)}</h1><p class="lead">${ssrInterpolate(description)}</p><div class="docs-callout docs-callout-info"><code>BvPopover</code> 使用 Bootstrap Popover 样式，并通过 Floating UI 计算位置，不依赖 Bootstrap JavaScript。触发器是组件内置的按钮，默认插槽用于设置按钮内容。 </div><h2 id="basic-usage">基础用法<a class="anchor-link" href="#basic-usage" aria-label="基础用法"></a></h2><p> 通过 <code>title</code> 和 <code>content</code> 属性设置标题与正文，默认触发方式为点击，默认显示在触发器上方。默认插槽设置触发按钮文本； <code>trigger-class</code> 可覆盖按钮样式类。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(basic_usage_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$5, { code: unref(basic_usage_default) }, null, _parent));
			_push(`<h2 id="content">标题与内容<a class="anchor-link" href="#content" aria-label="标题与内容"></a></h2><p><code>#title</code> 插槽可替代 <code>title</code> 属性设置标题，<code>#content</code> 插槽可替代 <code>content</code> 属性放置自定义内容。 未提供插槽时，组件使用对应属性作为内容；标题为空时不渲染标题栏。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(content_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$5, { code: unref(content_default) }, null, _parent));
			_push(`<h2 id="trigger">触发方式<a class="anchor-link" href="#trigger" aria-label="触发方式"></a></h2><p><code>trigger</code> 支持 <code>click</code>、<code>hover</code> 和 <code>focus</code>，可用空格组合，例如 <code>trigger=&quot;hover focus&quot;</code>。点击组件外部会关闭弹出框；按 <code>Esc</code> 关闭并将焦点返回触发按钮。 <code>hover</code> 模式在指针离开触发按钮后约 <code>100ms</code> 关闭；浮层本身不会因指针悬停而保持打开。 <code>disabled</code> 为 <code>true</code> 时禁用触发按钮并阻止打开。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(trigger_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$5, { code: unref(trigger_default) }, null, _parent));
			_push(`<h2 id="placement">位置与尺寸<a class="anchor-link" href="#placement" aria-label="位置与尺寸"></a></h2><p><code>placement</code> 可指定弹出框相对触发器的位置和对齐方式。Floating UI 会在空间不足时自动翻转位置，并在视口边缘调整位置； 因此最终位置可能与请求的位置不同。<code>offset</code> 设置弹出框与触发器的间距，<code>max-width</code> 设置弹出框最大宽度。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(placement_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$5, { code: unref(placement_default) }, null, _parent));
			_push(`<ul><li><code>top</code>、<code>top-start</code>、<code>top-end</code></li><li><code>right</code>、<code>right-start</code>、<code>right-end</code></li><li><code>bottom</code>、<code>bottom-start</code>、<code>bottom-end</code></li><li><code>left</code>、<code>left-start</code>、<code>left-end</code></li></ul><h2 id="accessibility">无障碍与交互<a class="anchor-link" href="#accessibility" aria-label="无障碍与交互"></a></h2><p> 触发器是原生按钮，组件会维护 <code>aria-expanded</code> 和弹出框关联属性。弹出框使用 <code>role=&quot;dialog&quot;</code>； 提供标题属性或标题插槽时通过标题建立可访问名称，否则使用 <code>aria-label</code> 属性（默认值为 <code>Popover</code>）。 使用 hover 触发时，也建议组合 <code>focus</code>，确保键盘用户可以打开内容。 </p><h2 id="api">API<a class="anchor-link" href="#api" aria-label="弹出框 API"></a></h2><h3 id="props">属性<a class="anchor-link" href="#props" aria-label="弹出框属性"></a></h3><div class="table-responsive"><table class="table"><thead><tr><th>属性</th><th>类型</th><th>默认值</th><th>说明</th></tr></thead><tbody><tr><td><code>title</code></td><td><code>String</code></td><td><code>&#39;&#39;</code></td><td>弹出框标题；为空且未提供标题插槽时，不渲染标题栏。</td></tr><tr><td><code>content</code></td><td><code>String</code></td><td><code>&#39;&#39;</code></td><td>弹出框正文；可由 <code>#content</code> 插槽替代。</td></tr><tr><td><code>aria-label</code></td><td><code>String</code></td><td><code>&#39;Popover&#39;</code></td><td>没有标题时用于设置弹出框的可访问名称；有标题时由标题提供名称。</td></tr><tr><td><code>trigger-class</code></td><td><code>String</code></td><td><code>&#39;btn btn-secondary&#39;</code></td><td>内置触发按钮的样式类。</td></tr><tr><td><code>trigger</code></td><td><code>String</code></td><td><code>&#39;click&#39;</code></td><td>触发方式，可选 <code>click</code>、<code>hover</code>、<code>focus</code>，支持以空格组合多个值。</td></tr><tr><td><code>placement</code></td><td><code>String</code></td><td><code>&#39;top&#39;</code></td><td>期望位置，可选 <code>top</code>、<code>right</code>、<code>bottom</code>、<code>left</code> 及其 <code>-start</code>/<code>-end</code> 对齐变体。</td></tr><tr><td><code>offset</code></td><td><code>Number</code></td><td><code>8</code></td><td>弹出框与触发器之间的间距。</td></tr><tr><td><code>max-width</code></td><td><code>String</code></td><td><code>&#39;&#39;</code></td><td>弹出框的最大宽度，接受 CSS 长度值。</td></tr><tr><td><code>disabled</code></td><td><code>Boolean</code></td><td><code>false</code></td><td>禁用触发按钮并阻止通过触发器或 <code>show()</code>/<code>toggle()</code> 打开弹出框。</td></tr></tbody></table></div><h3 id="slots">插槽<a class="anchor-link" href="#slots" aria-label="弹出框插槽"></a></h3><div class="table-responsive"><table class="table"><thead><tr><th>名称</th><th>说明</th><th>回退内容</th></tr></thead><tbody><tr><td>默认插槽</td><td>触发弹出框的按钮内容。</td><td><code>Show popover</code></td></tr><tr><td><code>#title</code></td><td>弹出框标题。</td><td><code>title</code> 属性</td></tr><tr><td><code>#content</code></td><td>弹出框正文，可放置自定义内容。</td><td><code>content</code> 属性</td></tr></tbody></table></div><h3 id="events">事件<a class="anchor-link" href="#events" aria-label="弹出框事件"></a></h3><p>组件没有声明自定义事件；如需通过代码控制显示状态，请使用下方的实例方法。</p><h3 id="methods">实例方法<a class="anchor-link" href="#methods" aria-label="弹出框实例方法"></a></h3><p>在父组件中通过模板引用获取实例，再调用 <code>popoverRef.value.show()</code>、<code>hide()</code> 或 <code>toggle()</code> 控制弹出框。</p><div class="table-responsive"><table class="table"><thead><tr><th>方法</th><th>说明</th></tr></thead><tbody><tr><td><code>show()</code></td><td>显示弹出框；<code>disabled</code> 为 <code>true</code> 时不执行。</td></tr><tr><td><code>hide()</code></td><td>关闭弹出框。</td></tr><tr><td><code>toggle()</code></td><td>切换弹出框显示状态；<code>disabled</code> 为 <code>true</code> 时不执行。</td></tr></tbody></table></div><p>更多样式和 Bootstrap 原生 Popover 用法请参阅 <a href="https://bootstrap-zh.cn/docs/5.3/components/popovers/">Bootstrap Popovers 文档</a>。</p>`);
			_push(ssrRenderComponent(_sfc_main$6, null, null, _parent));
			_push(`</article><nav${ssrRenderAttrs(mergeProps({
				class: "docs-toc",
				"aria-label": "本页目录"
			}, ssrGetDirectiveProps(_ctx, _directive_scrollspy)))}><ul><li><a href="#basic-usage">基础用法</a></li><li><a href="#content">标题与内容</a></li><li><a href="#trigger">触发方式</a></li><li><a href="#placement">位置与尺寸</a></li><li><a href="#accessibility">无障碍与交互</a></li><li><a href="#api">API</a><ul><li><a href="#props">属性</a></li><li><a href="#slots">插槽</a></li><li><a href="#events">事件</a></li><li><a href="#methods">实例方法</a></li></ul></li></ul></nav><!--]-->`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/popover/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export { _sfc_main as default };
