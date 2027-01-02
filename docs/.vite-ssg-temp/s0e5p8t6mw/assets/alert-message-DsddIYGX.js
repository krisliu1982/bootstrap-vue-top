import { mergeProps, resolveDirective, unref, useSSRContext } from "vue";
import { ssrGetDirectiveProps, ssrInterpolate, ssrRenderAttrs, ssrRenderClass, ssrRenderComponent, ssrRenderList } from "vue/server-renderer";
import { u as data_default } from "../main.mjs";
import { n as _sfc_main$4, t as _sfc_main$5 } from "./DocsPager-BIdC0rtp.js";
import { useSeoMeta } from "@unhead/vue";
// src/docs/components/alert-message/basic-usage.vue
var _sfc_main$3 = {
	__name: "basic-usage",
	__ssrInlineRender: true,
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<button${ssrRenderAttrs(mergeProps({
				type: "button",
				class: "btn btn-primary"
			}, _attrs))}>Alert Message</button>`);
		};
	}
};
var _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/alert-message/basic-usage.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
// src/docs/components/alert-message/optional-style.vue
var _sfc_main$2 = {
	__name: "optional-style",
	__ssrInlineRender: true,
	setup(__props) {
		const messageTypes = [
			"primary",
			"secondary",
			"success",
			"danger",
			"warning",
			"info",
			"light",
			"dark"
		];
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "hstack gap-3 flex-wrap" }, _attrs))}><!--[-->`);
			ssrRenderList(messageTypes, (item) => {
				_push(`<button type="button" class="${ssrRenderClass([`btn-${item}`, "btn"])}">${ssrInterpolate(item)}</button>`);
			});
			_push(`<!--]--></div>`);
		};
	}
};
var _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/alert-message/optional-style.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
// src/docs/components/alert-message/show-time.vue
var _sfc_main$1 = {
	__name: "show-time",
	__ssrInlineRender: true,
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<button${ssrRenderAttrs(mergeProps({
				type: "button",
				class: "btn btn-primary"
			}, _attrs))}>1000 毫秒显示</button>`);
		};
	}
};
var _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/alert-message/show-time.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
// src/docs/components/alert-message/basic-usage.vue?raw
var basic_usage_default = "<template>\r\n  <button type=\"button\" class=\"btn btn-primary\" @click=\"handleClick\">Alert Message</button>\r\n</template>\r\n\r\n<script setup>\r\nimport { alertMessage } from 'bootstrap-vue-top';\r\n\r\nfunction handleClick() {\r\n  alertMessage({ message: 'This is a message.' });\r\n}\r\n<\/script>\r\n";
// src/docs/components/alert-message/optional-style.vue?raw
var optional_style_default = "<template>\r\n  <div class=\"hstack gap-3 flex-wrap\">\r\n    <button v-for=\"item in messageTypes\" type=\"button\" class=\"btn\" :class=\"`btn-${item}`\" @click=\"alertMessage({ type: item, message: `Message ${item}` })\">\r\n      {{ item }}\r\n    </button>\r\n  </div>\r\n</template>\r\n\r\n<script setup>\r\nimport { alertMessage } from 'bootstrap-vue-top';\r\n\r\nconst messageTypes = ['primary', 'secondary', 'success', 'danger', 'warning', 'info', 'light', 'dark'];\r\n<\/script>\r\n";
// src/docs/components/alert-message/show-time.vue?raw
var show_time_default = "<template>\r\n  <button type=\"button\" class=\"btn btn-primary\" @click=\"alertMessage({ type: 'info', message: 'Message info', duration: 1000 })\">1000 毫秒显示</button>\r\n</template>\r\n\r\n<script setup>\r\nimport { alertMessage } from 'bootstrap-vue-top';\r\n<\/script>\r\n";
// src/docs/components/alert-message/index.vue
var title = "警示消息";
var description = "以函数方式在页面顶部显示轻提示，用于操作后的即时反馈。";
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
			_push(`<!--[--><article class="docs-content"><h1>${ssrInterpolate(title)}</h1><p class="lead">${ssrInterpolate(description)}</p><div class="docs-callout docs-callout-info"><code>alertMessage</code> 是通过函数调用的轻提示，在页面顶部短暂显示反馈信息，不会遮挡页面操作。</div><h2 id="basic-usage">基础用法<a class="anchor-link" href="#basic-usage" aria-label="基础用法"></a></h2><p>从 <code>bootstrap-vue-top</code> 导入 <code>alertMessage</code>，传入包含 <code>message</code> 的对象即可显示消息：</p>`);
			_push(ssrRenderComponent(_sfc_main$4, {
				code: "import { alertMessage } from 'bootstrap-vue-top';\n\nalertMessage({ message: '保存成功' });",
				lang: "javascript"
			}, null, _parent));
			_push(`<p>点击下方按钮查看效果。未指定 <code>duration</code> 时，消息会在 <code>5000</code> 毫秒后自动淡出。</p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$3, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$4, { code: unref(basic_usage_default) }, null, _parent));
			_push(`<h2 id="optional-style">可选样式<a class="anchor-link" href="#optional-style" aria-label="可选样式"></a></h2><p> 通过 <code>type</code> 设置消息的样式和图标。支持 <code>primary | secondary | success | danger | warning | info | light | dark</code>，默认为 <code>info</code>。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$2, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$4, { code: unref(optional_style_default) }, null, _parent));
			_push(`<h2 id="show-time">显示时间<a class="anchor-link" href="#show-time" aria-label="显示时间"></a></h2><p> 通过 <code>duration</code> 设置消息显示时间，单位为毫秒，默认 <code>5000</code> 毫秒。鼠标移入消息会暂停关闭计时，移出后从完整时长重新计时，而不是接着之前的进度。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$4, { code: unref(show_time_default) }, null, _parent));
			_push(`<h2 id="behavior">交互说明<a class="anchor-link" href="#behavior" aria-label="交互说明"></a></h2><ul><li>消息显示在页面顶部居中位置，仅提示状态，不会阻断背景操作。</li><li>多次调用 <code>alertMessage</code> 时，上一次消息会被关闭，只保留最新的一条。</li><li>只需确认提示时请使用 <code>alertBox</code>，需要根据用户的选择执行操作时请使用 <code>alertConfirm</code>。</li></ul><h2 id="api">API<a class="anchor-link" href="#api" aria-label="API"></a></h2><div class="table-responsive"><table class="table"><thead><tr><th>参数</th><th>类型</th><th>默认值</th><th>说明</th></tr></thead><tbody><tr><td><code>data</code></td><td><code>Object</code></td><td>必填</td><td>消息配置对象。</td></tr><tr><td><code>data.message</code></td><td><code>String</code></td><td><code>&#39;Alert Message&#39;</code></td><td>显示的提示文本。</td></tr><tr><td><code>data.type</code></td><td><code>String</code></td><td><code>&#39;info&#39;</code></td><td> 消息类型，决定配色及图标；有效值为 <code>primary</code>、<code>secondary</code>、<code>success</code>、<code>danger</code>、<code>warning</code>、<code>info</code>、<code>light</code>、<code>dark</code>。 </td></tr><tr><td><code>data.duration</code></td><td><code>Number</code></td><td><code>5000</code></td><td>自动关闭前的等待时长（毫秒）。</td></tr></tbody></table></div><p>成功调用后显示消息，没有返回值，也不提供确认或取消回调。</p>`);
			_push(ssrRenderComponent(_sfc_main$5, null, null, _parent));
			_push(`</article><nav${ssrRenderAttrs(mergeProps({
				class: "docs-toc",
				"aria-label": "本页目录"
			}, ssrGetDirectiveProps(_ctx, _directive_scrollspy)))}><ul><li><a href="#basic-usage">基础用法</a></li><li><a href="#optional-style">可选样式</a></li><li><a href="#show-time">显示时间</a></li><li><a href="#behavior">交互说明</a></li><li><a href="#api">API</a></li></ul></nav><!--]-->`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/alert-message/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export { _sfc_main as default };
