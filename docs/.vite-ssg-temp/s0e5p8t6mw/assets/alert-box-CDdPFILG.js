import { mergeProps, resolveDirective, unref, useSSRContext } from "vue";
import { ssrGetDirectiveProps, ssrInterpolate, ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { u as data_default } from "../main.mjs";
import { n as _sfc_main$2, t as _sfc_main$3 } from "./DocsPager-BIdC0rtp.js";
import { useSeoMeta } from "@unhead/vue";
// src/docs/components/alert-box/basic-usage.vue
var _sfc_main$1 = {
	__name: "basic-usage",
	__ssrInlineRender: true,
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<button${ssrRenderAttrs(mergeProps({
				type: "button",
				class: "btn btn-primary"
			}, _attrs))}>Alert Box</button>`);
		};
	}
};
var _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/alert-box/basic-usage.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
// src/docs/components/alert-box/basic-usage.vue?raw
var basic_usage_default = "<template>\r\n  <button type=\"button\" class=\"btn btn-primary\" @click=\"handleClick\">Alert Box</button>\r\n</template>\r\n\r\n<script setup>\r\nimport { alertBox } from 'bootstrap-vue-top';\r\n\r\nfunction handleClick() {\r\n  alertBox({ message: 'This is a message.' });\r\n}\r\n<\/script>\r\n";
// src/docs/components/alert-box/index.vue
var title = "警示弹窗";
var description = "以函数方式打开警示弹窗，显示需要用户确认的重要信息。";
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
			_push(`<!--[--><article class="docs-content"><h1>${ssrInterpolate(title)}</h1><p class="lead">${ssrInterpolate(description)}</p><div class="docs-callout docs-callout-info"><code>alertBox</code> 是通过函数调用的警示弹窗。它无需绑定组件标签，适用于需要提醒用户确认的场合。</div><h2 id="basic-usage">基础用法<a class="anchor-link" href="#basic-usage" aria-label="基础用法"></a></h2><p>从 <code>bootstrap-vue-top</code> 导入 <code>alertBox</code>，传入包含 <code>message</code> 的对象即可显示警示弹窗：</p>`);
			_push(ssrRenderComponent(_sfc_main$2, {
				code: "import { alertBox } from 'bootstrap-vue-top';\n\nalertBox({ message: 'This is a message.' });",
				lang: "javascript"
			}, null, _parent));
			_push(`<p>点击下方按钮查看效果。弹窗打开后，焦点会移至“确定”按钮；点击“确定”后弹窗淡出并关闭。</p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$2, { code: unref(basic_usage_default) }, null, _parent));
			_push(`<h2 id="behavior">交互说明<a class="anchor-link" href="#behavior" aria-label="交互说明"></a></h2><ul><li>弹窗打开时会限制页面滚动，并约束焦点在弹窗内。</li><li>多次调用 <code>alertBox</code> 时，上一次弹窗会被关闭，只保留最新的一条提示。</li><li>弹窗仅提供“确定”按钮，不返回用户的选择结果；需要确认或取消回调时，请使用 <code>alertConfirm</code>。</li></ul><h2 id="api">API<a class="anchor-link" href="#api" aria-label="API"></a></h2><div class="table-responsive"><table class="table"><thead><tr><th>参数</th><th>类型</th><th>默认值</th><th>说明</th></tr></thead><tbody><tr><td><code>data</code></td><td><code>Object</code></td><td>必填</td><td>弹窗配置对象。</td></tr><tr><td><code>data.message</code></td><td><code>String</code></td><td><code>&#39;Alert Box&#39;</code></td><td>警示弹窗中显示的提示文本。</td></tr></tbody></table></div><p>成功调用后显示弹窗，没有返回值。</p>`);
			_push(ssrRenderComponent(_sfc_main$3, null, null, _parent));
			_push(`</article><nav${ssrRenderAttrs(mergeProps({
				class: "docs-toc",
				"aria-label": "本页目录"
			}, ssrGetDirectiveProps(_ctx, _directive_scrollspy)))}><ul><li><a href="#basic-usage">基础用法</a></li><li><a href="#behavior">交互说明</a></li><li><a href="#api">API</a></li></ul></nav><!--]-->`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/alert-box/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export { _sfc_main as default };
