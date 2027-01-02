import { mergeProps, resolveDirective, unref, useSSRContext } from "vue";
import { ssrGetDirectiveProps, ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { u as data_default } from "../main.mjs";
import { n as _sfc_main$5, t as _sfc_main$6 } from "./DocsPager-BIdC0rtp.js";
import { useSeoMeta } from "@unhead/vue";
// src/docs/components/toast/basic-usage.vue
var _sfc_main$4 = {
	__name: "basic-usage",
	__ssrInlineRender: true,
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "hstack gap-3 flex-wrap" }, _attrs))}><button type="button" class="btn btn-primary">Closes automatically</button><button type="button" class="btn btn-primary">Won&#39;t close automatically</button></div>`);
		};
	}
};
var _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/toast/basic-usage.vue");
	return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
// src/docs/components/toast/html-content.vue
var _sfc_main$3 = {
	__name: "html-content",
	__ssrInlineRender: true,
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<button${ssrRenderAttrs(mergeProps({
				type: "button",
				class: "btn btn-primary"
			}, _attrs))}>Html content</button>`);
		};
	}
};
var _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/toast/html-content.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
// src/docs/components/toast/optional-position.vue
var _sfc_main$2 = {
	__name: "optional-position",
	__ssrInlineRender: true,
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "hstack gap-3 flex-wrap" }, _attrs))}><button type="button" class="btn btn-primary">TopRight</button><button type="button" class="btn btn-primary">TopLeft</button><button type="button" class="btn btn-primary">TopCenter</button><button type="button" class="btn btn-primary">BottomRight</button><button type="button" class="btn btn-primary">BottomLeft</button></div>`);
		};
	}
};
var _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/toast/optional-position.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
// src/docs/components/toast/optional-type.vue
var _sfc_main$1 = {
	__name: "optional-type",
	__ssrInlineRender: true,
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "hstack gap-3 flex-wrap" }, _attrs))}><button type="button" class="btn btn-success">Success</button><button type="button" class="btn btn-danger">Danger</button><button type="button" class="btn btn-warning">Warning</button><button type="button" class="btn btn-info">Info</button></div>`);
		};
	}
};
var _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/toast/optional-type.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
// src/docs/components/toast/basic-usage.vue?raw
var basic_usage_default = "<template>\r\n  <div class=\"hstack gap-3 flex-wrap\">\r\n    <button type=\"button\" class=\"btn btn-primary\" @click=\"handleClick1\">Closes automatically</button>\r\n    <button type=\"button\" class=\"btn btn-primary\" @click=\"handleClick2\">Won't close automatically</button>\r\n  </div>\r\n</template>\r\n\r\n<script setup>\r\nimport { toast } from 'bootstrap-vue-top';\r\n\r\nfunction handleClick1() {\r\n  toast({\r\n    title: 'Closes automatically',\r\n    message: 'Hello, world! This is a toast message.'\r\n  });\r\n}\r\n\r\nfunction handleClick2() {\r\n  toast({\r\n    title: \"Won't close automatically\",\r\n    message: `<p class=\"fs-5\">Hello, world! This is a toast message.</p>`,\r\n    duration: 0\r\n  });\r\n}\r\n<\/script>\r\n";
// src/docs/components/toast/html-content.vue?raw
var html_content_default = "<template>\r\n  <button type=\"button\" class=\"btn btn-primary\" @click=\"handleClickHtml\">Html content</button>\r\n</template>\r\n\r\n<script setup>\r\nimport { toast } from 'bootstrap-vue-top';\r\n\r\nfunction handleClickHtml() {\r\n  toast({\r\n    title: 'Html content',\r\n    message: `<p class=\"text-bg-success p-2\">Hello, world! This is a toast message.</p>\r\n              <p class=\"text-bg-danger p-2 fs-5\">Hello, world! This is a toast message.</p>`\r\n  });\r\n}\r\n<\/script>\r\n";
// src/docs/components/toast/optional-position.vue?raw
var optional_position_default = "<template>\r\n  <div class=\"hstack gap-3 flex-wrap\">\r\n    <button type=\"button\" class=\"btn btn-primary\" @click=\"handleClickTopRight\">TopRight</button>\r\n    <button type=\"button\" class=\"btn btn-primary\" @click=\"handleClickTopLeft\">TopLeft</button>\r\n    <button type=\"button\" class=\"btn btn-primary\" @click=\"handleClickTopCenter\">TopCenter</button>\r\n    <button type=\"button\" class=\"btn btn-primary\" @click=\"handleClickBottomRight\">BottomRight</button>\r\n    <button type=\"button\" class=\"btn btn-primary\" @click=\"handleClickBottomLeft\">BottomLeft</button>\r\n  </div>\r\n</template>\r\n\r\n<script setup>\r\nimport { toast } from 'bootstrap-vue-top';\r\n\r\nfunction handleClickTopRight() {\r\n  toast({\r\n    position: 'top-right',\r\n    title: 'top-right',\r\n    message: 'Hello, world! This is a toast message.'\r\n  });\r\n}\r\n\r\nfunction handleClickTopLeft() {\r\n  toast({\r\n    position: 'top-left',\r\n    title: 'top-right',\r\n    message: 'Hello, world! This is a toast message.'\r\n  });\r\n}\r\n\r\nfunction handleClickTopCenter() {\r\n  toast({\r\n    position: 'top-center',\r\n    title: 'top-center',\r\n    message: 'Hello, world! This is a toast message.'\r\n  });\r\n}\r\n\r\nfunction handleClickBottomRight() {\r\n  toast({\r\n    position: 'bottom-right',\r\n    title: 'bottom-right',\r\n    message: 'Hello, world! This is a toast message.'\r\n  });\r\n}\r\n\r\nfunction handleClickBottomLeft() {\r\n  toast({\r\n    position: 'bottom-left',\r\n    title: 'bottom-left',\r\n    message: 'Hello, world! This is a toast message.'\r\n  });\r\n}\r\n<\/script>\r\n";
// src/docs/components/toast/optional-type.vue?raw
var optional_type_default = "<template>\r\n  <div class=\"hstack gap-3 flex-wrap\">\r\n    <button type=\"button\" class=\"btn btn-success\" @click=\"handleClickSuccess\">Success</button>\r\n    <button type=\"button\" class=\"btn btn-danger\" @click=\"handleClickDanger\">Danger</button>\r\n    <button type=\"button\" class=\"btn btn-warning\" @click=\"handleClickWarning\">Warning</button>\r\n    <button type=\"button\" class=\"btn btn-info\" @click=\"handleClickInfo\">Info</button>\r\n  </div>\r\n</template>\r\n\r\n<script setup>\r\nimport { toast } from 'bootstrap-vue-top';\r\n\r\nfunction handleClickSuccess() {\r\n  toast({\r\n    type: 'success',\r\n    title: 'success',\r\n    message: 'Hello, world! This is a toast message.'\r\n  });\r\n}\r\n\r\nfunction handleClickDanger() {\r\n  toast({\r\n    type: 'danger',\r\n    title: 'danger',\r\n    message: 'Hello, world! This is a toast message.'\r\n  });\r\n}\r\n\r\nfunction handleClickWarning() {\r\n  toast({\r\n    type: 'warning',\r\n    title: 'warning',\r\n    message: 'Hello, world! This is a toast message.'\r\n  });\r\n}\r\n\r\nfunction handleClickInfo() {\r\n  toast({\r\n    type: 'info',\r\n    title: 'info',\r\n    message: 'Hello, world! This is a toast message.'\r\n  });\r\n}\r\n<\/script>\r\n";
// src/docs/components/toast/index.vue
var _sfc_main = {
	__name: "index",
	__ssrInlineRender: true,
	setup(__props) {
		useSeoMeta({
			title: `消息提示 - BootstrapVueTop v${data_default.docVersion}`,
			description: "通过弹出提示的方式向您的访客发送通知，这是一种简洁且易于自定义的提醒信息。"
		});
		return (_ctx, _push, _parent, _attrs) => {
			const _directive_scrollspy = resolveDirective("scrollspy");
			_push(`<!--[--><article class="docs-content"><h1>消息提示</h1><p class="lead">通过弹出提示的方式向您的访客发送通知，这是一种简洁且易于自定义的提醒信息。</p><p class="lead"> Toast 使用 Bootstrap 样式，由 Vue 管理显示和关闭，不依赖 Bootstrap JavaScript。了解更多样式请阅读 <a href="https://bootstrap-zh.cn/docs/5.3/components/toasts">Bootstrap Toasts</a>。 </p><h2 id="basic-usage">基础用法<a class="anchor-link" href="#basic-usage" aria-label="基础用法"></a></h2><p> 使用 <code>toast</code> 方法，它接受一个 <code>Object</code> 作为其参数。 通过 <code>title</code> 和 <code>message</code> 属性来设置通知的标题和正文。 默认情况下，通知在 5000 毫秒后自动关闭，但你可以通过 <code>duration</code> 属性来自定义通知的展示时间。 如果你将它设置为 <code>0</code>，那么通知将不会自动关闭。 需要注意的是 <code>duration</code> 属性接收一个 <code>Number</code>，单位为毫秒。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$4, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$5, { code: unref(basic_usage_default) }, null, _parent));
			_push(`<h2 id="optional-type">可选类型<a class="anchor-link" href="#optional-type" aria-label="可选类型"></a></h2><p>通过 <code>type</code> 属性来设置类型，我们提供了四种不同类型: <code>success | danger | warning | info</code>，默认为 <code>info</code>。</p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$5, { code: unref(optional_type_default) }, null, _parent));
			_push(`<h2 id="optional-position">可选位置<a class="anchor-link" href="#optional-position" aria-label="可选位置"></a></h2><p> 通过 <code>position</code> 属性来设置位置，支持五个选项: <code>top-right | top-left | top-center | bottom-right | bottom-left</code>，默认为 <code>top-right</code>。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$2, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$5, { code: unref(optional_position_default) }, null, _parent));
			_push(`<h2 id="html-content">HTML 正文<a class="anchor-link" href="#html-content" aria-label="HTML 正文"></a></h2><p>设置 <code>message</code> 属性为 HTML 正文。</p><p class="text-bg-danger">在网站上动态渲染任意 HTML 是非常危险的，因为这非常容易造成 XSS 漏洞。永远不要使用用户提供的 HTML 内容。</p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$3, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$5, { code: unref(html_content_default) }, null, _parent));
			_push(ssrRenderComponent(_sfc_main$6, null, null, _parent));
			_push(`</article><nav${ssrRenderAttrs(mergeProps({
				class: "docs-toc",
				"aria-label": "本页目录"
			}, ssrGetDirectiveProps(_ctx, _directive_scrollspy)))}><ul><li><a href="#basic-usage">基础用法</a></li><li><a href="#optional-type">可选类型</a></li><li><a href="#optional-position">可选位置</a></li><li><a href="#html-content">HTML 正文</a></li></ul></nav><!--]-->`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/toast/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export { _sfc_main as default };
