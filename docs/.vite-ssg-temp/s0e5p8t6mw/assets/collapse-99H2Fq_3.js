import { mergeProps, resolveDirective, unref, useSSRContext } from "vue";
import { ssrGetDirectiveProps, ssrInterpolate, ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { c as _plugin_vue_export_helper_default, u as data_default } from "../main.mjs";
import { n as _sfc_main$4, t as _sfc_main$5 } from "./DocsPager-BIdC0rtp.js";
import { useSeoMeta } from "@unhead/vue";
// src/docs/components/collapse/basic-usage.vue
var _sfc_main$3 = {};
function _sfc_ssrRender$2(_ctx, _push, _parent, _attrs) {
	const _directive_collapse = resolveDirective("collapse");
	_push(`<!--[--><p><a${ssrRenderAttrs(mergeProps({
		class: "btn btn-primary",
		href: "#",
		role: "button",
		"aria-expanded": "false",
		"aria-controls": "collapseExample"
	}, ssrGetDirectiveProps(_ctx, _directive_collapse, "collapseExample")))}> 使用链接 </a></p><div class="collapse" id="collapseExample"><div class="card card-body">使用链接： collapse 组件的一些占位内容。此面板默认隐藏，当用户激活相关触发器时显示。</div></div><!--]-->`);
}
var _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/collapse/basic-usage.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var basic_usage_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$3, [["ssrRender", _sfc_ssrRender$2]]);
// src/docs/components/collapse/initial-state.vue
var _sfc_main$2 = {};
function _sfc_ssrRender$1(_ctx, _push, _parent, _attrs) {
	const _directive_collapse = resolveDirective("collapse");
	_push(`<div${ssrRenderAttrs(mergeProps({ class: "text-center" }, _attrs))}><div class="card"><div class="card-header"><button${ssrRenderAttrs(mergeProps({
		type: "button",
		class: "btn btn-primary",
		"aria-expanded": "true",
		"aria-controls": "collapseDefaultOpenExample"
	}, ssrGetDirectiveProps(_ctx, _directive_collapse, "collapseDefaultOpenExample")))}> 默认展开 </button></div><div id="collapseDefaultOpenExample" class="collapse show"><div class="card-body">这个面板初始带有 <code>.show</code> 类。点击上方的“默认展开”按钮可以将其收起，再次点击即可展开。</div></div></div></div>`);
}
var _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/collapse/initial-state.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var initial_state_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$2, [["ssrRender", _sfc_ssrRender$1]]);
// src/docs/components/collapse/multiple-triggers.vue
var _sfc_main$1 = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
	const _directive_collapse = resolveDirective("collapse");
	_push(`<div${ssrRenderAttrs(mergeProps({ class: "card" }, _attrs))}><div class="card-body"><h5 class="card-title">相关文档</h5><p class="card-text">两处入口都可以展开或收起同一份说明，所有触发器的状态会同步更新。</p><div class="d-flex flex-wrap gap-2"><button${ssrRenderAttrs(mergeProps({
		type: "button",
		class: "btn btn-primary collapsed",
		"aria-expanded": "false",
		"aria-controls": "collapseSharedExample"
	}, ssrGetDirectiveProps(_ctx, _directive_collapse, "collapseSharedExample")))}> 相关链接 </button><a${ssrRenderAttrs(mergeProps({
		href: "#",
		class: "btn btn-link collapsed",
		"aria-expanded": "false",
		"aria-controls": "collapseSharedExample"
	}, ssrGetDirectiveProps(_ctx, _directive_collapse, "collapseSharedExample")))}> 跳转到详情 </a></div><div id="collapseSharedExample" class="collapse"><div class="border-top mt-3 pt-3"><h6 class="fw-bold">折叠详情</h6><p class="mb-0">两个触发器共用同一个目标 ID，因此不需要为它们分别创建折叠状态。切换完成后，另一个触发器的文字颜色和展开标记也会同步变化。</p></div></div></div></div>`);
}
var _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/collapse/multiple-triggers.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var multiple_triggers_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$1, [["ssrRender", _sfc_ssrRender]]);
// src/docs/components/collapse/basic-usage.vue?raw
var basic_usage_default = "<template>\r\n  <p>\r\n    <a v-collapse=\"'collapseExample'\" class=\"btn btn-primary\" href=\"#\" role=\"button\" aria-expanded=\"false\" aria-controls=\"collapseExample\"> 使用链接 </a>\r\n  </p>\r\n  <div class=\"collapse\" id=\"collapseExample\">\r\n    <div class=\"card card-body\">使用链接： collapse 组件的一些占位内容。此面板默认隐藏，当用户激活相关触发器时显示。</div>\r\n  </div>\r\n</template>\r\n";
// src/docs/components/collapse/initial-state.vue?raw
var initial_state_default = "<template>\r\n  <div class=\"text-center\">\r\n    <div class=\"card\">\r\n      <div class=\"card-header\">\r\n        <button type=\"button\" class=\"btn btn-primary\" v-collapse=\"'collapseDefaultOpenExample'\" aria-expanded=\"true\" aria-controls=\"collapseDefaultOpenExample\">\r\n          默认展开\r\n        </button>\r\n      </div>\r\n      <div id=\"collapseDefaultOpenExample\" class=\"collapse show\">\r\n        <div class=\"card-body\">这个面板初始带有 <code>.show</code> 类。点击上方的“默认展开”按钮可以将其收起，再次点击即可展开。</div>\r\n      </div>\r\n    </div>\r\n  </div>\r\n</template>\r\n";
// src/docs/components/collapse/multiple-triggers.vue?raw
var multiple_triggers_default = "<template>\r\n  <div class=\"card\">\r\n    <div class=\"card-body\">\r\n      <h5 class=\"card-title\">相关文档</h5>\r\n      <p class=\"card-text\">两处入口都可以展开或收起同一份说明，所有触发器的状态会同步更新。</p>\r\n      <div class=\"d-flex flex-wrap gap-2\">\r\n        <button\r\n          type=\"button\"\r\n          class=\"btn btn-primary collapsed\"\r\n          v-collapse=\"'collapseSharedExample'\"\r\n          aria-expanded=\"false\"\r\n          aria-controls=\"collapseSharedExample\"\r\n        >\r\n          相关链接\r\n        </button>\r\n        <a href=\"#\" class=\"btn btn-link collapsed\" v-collapse=\"'collapseSharedExample'\" aria-expanded=\"false\" aria-controls=\"collapseSharedExample\">\r\n          跳转到详情\r\n        </a>\r\n      </div>\r\n      <div id=\"collapseSharedExample\" class=\"collapse\">\r\n        <div class=\"border-top mt-3 pt-3\">\r\n          <h6 class=\"fw-bold\">折叠详情</h6>\r\n          <p class=\"mb-0\">两个触发器共用同一个目标 ID，因此不需要为它们分别创建折叠状态。切换完成后，另一个触发器的文字颜色和展开标记也会同步变化。</p>\r\n        </div>\r\n      </div>\r\n    </div>\r\n  </div>\r\n</template>\r\n";
// src/docs/components/collapse/index.vue
var title = "折叠指令";
var description = "通过 v-collapse 指令为 Bootstrap 面板添加高度过渡，支持按钮、链接和多个触发器。";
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
			_push(`<!--[--><article class="docs-content"><h1>${ssrInterpolate(title)}</h1><p class="lead">${ssrInterpolate(description)}</p><div class="docs-callout docs-callout-info"><code>v-collapse</code> 是控制内容高度动画的 Vue 指令，通过按钮或链接点击切换目标面板。它使用 Bootstrap 的 <code>.collapse</code>、<code>.collapsing</code> 和 <code>.show</code> 样式，不依赖 Bootstrap JavaScript。 </div><h2 id="basic-usage">基础用法<a class="anchor-link" href="#basic-usage" aria-label="基础用法"></a></h2><p> 使用 <code>v-collapse</code> 传入目标面板的 <code>id</code>，<strong>不带 <code>#</code></strong>，例如 <code>v-collapse=&quot;&#39;collapseExample&#39;&quot;</code>。 目标面板需要设置相同的 <code>id</code> 和 <code>.collapse</code> 类。可在触发器上添加 <code>aria-controls</code> 指向该 ID，并使用 <code>href=&quot;#&quot;</code> 与 <code>role=&quot;button&quot;</code> 的链接，或原生 <code>type=&quot;button&quot;</code>。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(basic_usage_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$4, { code: unref(basic_usage_default) }, null, _parent));
			_push(`<h2 id="multiple-triggers">多触发器<a class="anchor-link" href="#multiple-triggers" aria-label="多触发器"></a></h2><p><code>v-collapse</code> 不支持在一个触发器中绑定多个目标，但多个触发器可以传入<strong>同一个目标 ID</strong>。</p><div class="docs-example">`);
			_push(ssrRenderComponent(multiple_triggers_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$4, { code: unref(multiple_triggers_default) }, null, _parent));
			_push(`<h2 id="initial-state">初始展开<a class="anchor-link" href="#initial-state" aria-label="初始展开"></a></h2><p> 折叠目标默认关闭，也可以在目标元素上添加 <code>.show</code>，使面板初始打开。触发器的 <code>aria-expanded</code> 会与目标的初始状态一致，点击即可收起或展开。 示例使用单个目标“默认展开”，未绑定动态 ID 更新。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(initial_state_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$4, { code: unref(initial_state_default) }, null, _parent));
			_push(`<h2 id="api">指令说明<a class="anchor-link" href="#api" aria-label="指令说明"></a></h2><div class="table-responsive"><table class="table"><thead><tr><th>项目</th><th>说明</th></tr></thead><tbody><tr><td>注册方式</td><td>使用 <code>BootstrapVueTop</code> 插件后全局可用；按需使用时导入并局部注册 <code>vCollapse</code>。</td></tr><tr><td><code>v-collapse</code></td><td>字符串形式的元素 ID，不带 <code>#</code>。一次只绑定一个目标，不支持传入数组或切换多个目标；多个触发器可分别绑定到同一个目标。</td></tr><tr><td>触发事件</td><td>点击链接或按钮时切换高度。多条触发器共用同一面板时，操作会同步到其他触发器的展开状态。</td></tr><tr><td>目标元素</td><td> 包含 <code>id</code> 与 <code>.collapse</code>，初始展开时再添加 <code>.show</code>。支持 Bootstrap 的折叠高度样式；显式固定高度，或包含内部滚动区域等特殊情况请先验证展示效果。 </td></tr><tr><td>可选属性</td><td><code>aria-controls=&quot;目标ID&quot;</code> 关联触发器与面板。<code>aria-expanded</code> 与 <code>.collapsed</code> 由指令维护。</td></tr></tbody></table></div><p> 更多折叠样式和用法请阅读 <a href="https://bootstrap-zh.cn/docs/5.3/components/collapse/">Bootstrap Collapse 官方文档</a>，相关组件请参考 <a href="/docs/components/accordion">折叠面板</a>。 </p>`);
			_push(ssrRenderComponent(_sfc_main$5, null, null, _parent));
			_push(`</article><nav${ssrRenderAttrs(mergeProps({
				class: "docs-toc",
				"aria-label": "本页目录"
			}, ssrGetDirectiveProps(_ctx, _directive_scrollspy)))}><ul><li><a href="#basic-usage">基础用法</a></li><li><a href="#multiple-triggers">多触发器</a></li><li><a href="#initial-state">初始展开</a></li><li><a href="#api">指令说明</a></li></ul></nav><!--]-->`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/collapse/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export { _sfc_main as default };
