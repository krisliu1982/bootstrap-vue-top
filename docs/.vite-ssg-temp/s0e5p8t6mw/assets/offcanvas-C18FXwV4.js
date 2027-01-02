import { createBlock, createCommentVNode, createTextVNode, createVNode, mergeProps, openBlock, ref, resolveComponent, resolveDirective, unref, useSSRContext, withCtx } from "vue";
import { ssrGetDirectiveProps, ssrInterpolate, ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { n as _sfc_main$6, t as _sfc_main$7 } from "./DocsPager-BIdC0rtp.js";
import { useSeoMeta } from "@unhead/vue";
import { u as data_default } from "../main.mjs";
// src/docs/components/offcanvas/basic-usage.vue
var _sfc_main$5 = {
	__name: "basic-usage",
	__ssrInlineRender: true,
	setup(__props) {
		const offcanvasExampleRef = ref(null);
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BvOffcanvas = resolveComponent("BvOffcanvas");
			_push(`<!--[--><button type="button" class="btn btn-primary">Toggle offcanvas</button>`);
			_push(ssrRenderComponent(_component_BvOffcanvas, {
				ref_key: "offcanvasExampleRef",
				ref: offcanvasExampleRef,
				title: "基础示例"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<p${_scopeId}>Some text as placeholder. In real life you can have the elements you have chosen. Like, text, images, lists, etc.</p>`);
					else return [createVNode("p", null, "Some text as placeholder. In real life you can have the elements you have chosen. Like, text, images, lists, etc.")];
				}),
				_: 1
			}, _parent));
			_push(`<!--]-->`);
		};
	}
};
var _sfc_setup$5 = _sfc_main$5.setup;
_sfc_main$5.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/offcanvas/basic-usage.vue");
	return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
// src/docs/components/offcanvas/event-listener.vue
var _sfc_main$4 = {
	__name: "event-listener",
	__ssrInlineRender: true,
	setup(__props) {
		const offcanvasEventRef = ref(null);
		const loading = ref(false);
		const data = ref(null);
		function handleShown() {
			if (data.value === null) {
				loading.value = true;
				setTimeout(() => {
					loading.value = false;
					data.value = "...";
				}, 1e3);
			}
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BvOffcanvas = resolveComponent("BvOffcanvas");
			_push(`<!--[--><button type="button" class="btn btn-primary">Offcanvas event</button>`);
			_push(ssrRenderComponent(_component_BvOffcanvas, {
				ref_key: "offcanvasEventRef",
				ref: offcanvasEventRef,
				title: "事件监听",
				onOffcanvasShown: handleShown
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						if (loading.value) _push(`<div class="d-flex justify-content-center"${_scopeId}><div class="spinner-border" role="status"${_scopeId}><span class="visually-hidden"${_scopeId}>Loading...</span></div></div>`);
						else _push(`<!---->`);
						if (data.value !== null) _push(`<div${_scopeId}><p${_scopeId}>Some text as placeholder. In real life you can have the elements you have chosen. Like, text, images, lists, etc.</p></div>`);
						else _push(`<!---->`);
					} else return [loading.value ? (openBlock(), createBlock("div", {
						key: 0,
						class: "d-flex justify-content-center"
					}, [createVNode("div", {
						class: "spinner-border",
						role: "status"
					}, [createVNode("span", { class: "visually-hidden" }, "Loading...")])])) : createCommentVNode("v-if", true), data.value !== null ? (openBlock(), createBlock("div", { key: 1 }, [createVNode("p", null, "Some text as placeholder. In real life you can have the elements you have chosen. Like, text, images, lists, etc.")])) : createCommentVNode("v-if", true)];
				}),
				_: 1
			}, _parent));
			_push(`<!--]-->`);
		};
	}
};
var _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/offcanvas/event-listener.vue");
	return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
// src/docs/components/offcanvas/placement-size.vue
var _sfc_main$3 = {
	__name: "placement-size",
	__ssrInlineRender: true,
	setup(__props) {
		const offcanvasEndRef = ref(null);
		const offcanvasTopRef = ref(null);
		const offcanvasBottomRef = ref(null);
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BvOffcanvas = resolveComponent("BvOffcanvas");
			_push(`<!--[--><div class="hstack gap-3 flex-wrap"><button type="button" class="btn btn-primary">Toggle right offcanvas</button><button type="button" class="btn btn-primary">Toggle top offcanvas</button><button type="button" class="btn btn-primary">Toggle bottom offcanvas</button></div>`);
			_push(ssrRenderComponent(_component_BvOffcanvas, {
				ref_key: "offcanvasEndRef",
				ref: offcanvasEndRef,
				title: "右边侧边栏",
				"offcanvas-class": "offcanvas offcanvas-end",
				"offcanvas-style": "--bs-offcanvas-width:75vw;"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(` ... `);
					else return [createTextVNode(" ... ")];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_BvOffcanvas, {
				ref_key: "offcanvasTopRef",
				ref: offcanvasTopRef,
				title: "顶部侧边栏",
				"offcanvas-class": "offcanvas offcanvas-top",
				"offcanvas-style": "--bs-offcanvas-height:75vh;"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(` ... `);
					else return [createTextVNode(" ... ")];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_BvOffcanvas, {
				ref_key: "offcanvasBottomRef",
				ref: offcanvasBottomRef,
				title: "底部侧边栏",
				"offcanvas-class": "offcanvas offcanvas-bottom",
				"offcanvas-style": "--bs-offcanvas-height:75vh;"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(` ... `);
					else return [createTextVNode(" ... ")];
				}),
				_: 1
			}, _parent));
			_push(`<!--]-->`);
		};
	}
};
var _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/offcanvas/placement-size.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
// src/docs/components/offcanvas/static-background.vue
var _sfc_main$2 = {
	__name: "static-background",
	__ssrInlineRender: true,
	setup(__props) {
		const offcanvasStaticRef = ref(null);
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BvOffcanvas = resolveComponent("BvOffcanvas");
			_push(`<!--[--><button type="button" class="btn btn-primary">Static backdrop offcanvas</button>`);
			_push(ssrRenderComponent(_component_BvOffcanvas, {
				ref_key: "offcanvasStaticRef",
				ref: offcanvasStaticRef,
				title: "静态背景",
				backdrop: "static"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(` ... `);
					else return [createTextVNode(" ... ")];
				}),
				_: 1
			}, _parent));
			_push(`<!--]-->`);
		};
	}
};
var _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/offcanvas/static-background.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
// src/docs/components/offcanvas/responsive.vue
var _sfc_main$1 = {
	__name: "responsive",
	__ssrInlineRender: true,
	setup(__props) {
		const offcanvasEventRef = ref(null);
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BvOffcanvas = resolveComponent("BvOffcanvas");
			_push(`<!--[--><button type="button" class="btn btn-primary d-lg-none">切换抽屉</button><div class="alert alert-info d-none d-lg-block">调整浏览器大小以显示响应式抽屉切换按钮。</div>`);
			_push(ssrRenderComponent(_component_BvOffcanvas, {
				ref_key: "offcanvasEventRef",
				ref: offcanvasEventRef,
				class: "offcanvas-lg offcanvas-end",
				title: "响应式"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<p${_scopeId}>这是 <code${_scopeId}>.offcanvas-lg</code> 中的内容。</p>`);
					else return [createVNode("p", null, [
						createTextVNode("这是 "),
						createVNode("code", null, ".offcanvas-lg"),
						createTextVNode(" 中的内容。")
					])];
				}),
				_: 1
			}, _parent));
			_push(`<!--]-->`);
		};
	}
};
var _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/offcanvas/responsive.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
// src/docs/components/offcanvas/basic-usage.vue?raw
var basic_usage_default = "<template>\r\n  <button type=\"button\" class=\"btn btn-primary\" @click=\"offcanvasExampleRef.toggle()\">Toggle offcanvas</button>\r\n  <BvOffcanvas ref=\"offcanvasExampleRef\" title=\"基础示例\">\r\n    <p>Some text as placeholder. In real life you can have the elements you have chosen. Like, text, images, lists, etc.</p>\r\n  </BvOffcanvas>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst offcanvasExampleRef = ref(null);\r\n<\/script>\r\n";
// src/docs/components/offcanvas/event-listener.vue?raw
var event_listener_default = "<template>\r\n  <button type=\"button\" class=\"btn btn-primary\" @click=\"offcanvasEventRef.toggle()\">Offcanvas event</button>\r\n  <BvOffcanvas ref=\"offcanvasEventRef\" title=\"事件监听\" @offcanvas-shown=\"handleShown\">\r\n    <div v-if=\"loading\" class=\"d-flex justify-content-center\">\r\n      <div class=\"spinner-border\" role=\"status\">\r\n        <span class=\"visually-hidden\">Loading...</span>\r\n      </div>\r\n    </div>\r\n    <div v-if=\"data !== null\">\r\n      <p>Some text as placeholder. In real life you can have the elements you have chosen. Like, text, images, lists, etc.</p>\r\n    </div>\r\n  </BvOffcanvas>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst offcanvasEventRef = ref(null);\r\nconst loading = ref(false);\r\nconst data = ref(null);\r\nfunction handleShown() {\r\n  if (data.value === null) {\r\n    loading.value = true;\r\n    setTimeout(() => {\r\n      loading.value = false;\r\n      data.value = '...';\r\n    }, 1000);\r\n  }\r\n}\r\n<\/script>\r\n";
// src/docs/components/offcanvas/placement-size.vue?raw
var placement_size_default = "<template>\r\n  <div class=\"hstack gap-3 flex-wrap\">\r\n    <button type=\"button\" class=\"btn btn-primary\" @click=\"offcanvasEndRef.toggle()\">Toggle right offcanvas</button>\r\n    <button type=\"button\" class=\"btn btn-primary\" @click=\"offcanvasTopRef.toggle()\">Toggle top offcanvas</button>\r\n    <button type=\"button\" class=\"btn btn-primary\" @click=\"offcanvasBottomRef.toggle()\">Toggle bottom offcanvas</button>\r\n  </div>\r\n  <BvOffcanvas ref=\"offcanvasEndRef\" title=\"右边侧边栏\" offcanvas-class=\"offcanvas offcanvas-end\" offcanvas-style=\"--bs-offcanvas-width:75vw;\">\r\n    ...\r\n  </BvOffcanvas>\r\n  <BvOffcanvas ref=\"offcanvasTopRef\" title=\"顶部侧边栏\" offcanvas-class=\"offcanvas offcanvas-top\" offcanvas-style=\"--bs-offcanvas-height:75vh;\">\r\n    ...\r\n  </BvOffcanvas>\r\n  <BvOffcanvas ref=\"offcanvasBottomRef\" title=\"底部侧边栏\" offcanvas-class=\"offcanvas offcanvas-bottom\" offcanvas-style=\"--bs-offcanvas-height:75vh;\">\r\n    ...\r\n  </BvOffcanvas>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst offcanvasEndRef = ref(null);\r\nconst offcanvasTopRef = ref(null);\r\nconst offcanvasBottomRef = ref(null);\r\n<\/script>\r\n";
// src/docs/components/offcanvas/static-background.vue?raw
var static_background_default = "<template>\r\n  <button type=\"button\" class=\"btn btn-primary\" @click=\"offcanvasStaticRef.toggle()\">Static backdrop offcanvas</button>\r\n  <BvOffcanvas ref=\"offcanvasStaticRef\" title=\"静态背景\" backdrop=\"static\"> ... </BvOffcanvas>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst offcanvasStaticRef = ref(null);\r\n<\/script>\r\n";
// src/docs/components/offcanvas/responsive.vue?raw
var responsive_default = "<template>\r\n  <button type=\"button\" class=\"btn btn-primary d-lg-none\" @click=\"offcanvasEventRef.toggle()\">切换抽屉</button>\r\n  <div class=\"alert alert-info d-none d-lg-block\">调整浏览器大小以显示响应式抽屉切换按钮。</div>\r\n\r\n  <BvOffcanvas ref=\"offcanvasEventRef\" class=\"offcanvas-lg offcanvas-end\" title=\"响应式\">\r\n    <p>这是 <code>.offcanvas-lg</code> 中的内容。</p>\r\n  </BvOffcanvas>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst offcanvasEventRef = ref(null);\r\n<\/script>\r\n";
// src/docs/components/offcanvas/index.vue
var title = "抽屉";
var description = "在项目中构建用于导航、购物车等的隐藏抽屉。";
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
			_push(`<!--[--><article class="docs-content"><h1>${ssrInterpolate(title)}</h1><p class="lead">${ssrInterpolate(description)}</p><div class="docs-callout docs-callout-info"><code>BvOffcanvas</code> 使用 <a href="https://bootstrap-zh.cn/docs/5.3/components/offcanvas/">Bootstrap 抽屉</a> 样式，无需加载 Bootstrap JavaScript。 </div><h2 id="basic-usage">基础用法<a class="anchor-link" href="#basic-usage" aria-label="基础用法"></a></h2><p> 调用组件实例的 <code>toggle</code> 方法打开抽屉，调用 <code>show</code> 打开，调用 <code>hide</code> 关闭。默认插槽放置抽屉正文；<code>title</code> 属性设置标题，页眉中的关闭按钮会自动关闭抽屉。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$5, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$6, { code: unref(basic_usage_default) }, null, _parent));
			_push(`<h2 id="static-background">静态背景<a class="anchor-link" href="#static-background" aria-label="静态背景"></a></h2><p> 设置 <code>backdrop</code> 属性为 <code>static</code> 时，点击抽屉外部不会关闭抽屉，但仍可通过关闭按钮或 <code>Esc</code> 关闭。默认 <code>backdrop</code> 为 <code>true</code>，点击背景会关闭抽屉；设置为 <code>false</code> 时不渲染背景遮罩。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$2, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$6, { code: unref(static_background_default) }, null, _parent));
			_push(`<h2 id="placement-size">位置和大小<a class="anchor-link" href="#placement-size" aria-label="位置和大小"></a></h2><p> 通过 <code>offcanvas-class</code> 设置抽屉的位置样式类，可使用 <code>.offcanvas-start | .offcanvas-end | .offcanvas-top | .offcanvas-bottom</code>。默认值为 <code>offcanvas offcanvas-start</code>；传入自定义值时会替换默认类，请保留 <code>offcanvas</code> 基础类。通过 <code>offcanvas-style</code> 设置 CSS 变量来调整宽度或高度，该属性接收 CSS 字符串。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$3, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$6, { code: unref(placement_size_default) }, null, _parent));
			_push(`<h2 id="responsive">响应式<a class="anchor-link" href="#responsive" aria-label="响应式"></a></h2><p> 响应式抽屉类会在指定断点及以下隐藏视口外的内容。在该断点以上，其中的内容将照常显示。例如，<code>.offcanvas-lg</code> 在 <code>lg</code> 断点以下将内容隐藏在抽屉中，而在 <code>lg</code> 断点以上则显示内容。每个断点都有对应的响应式抽屉类。 </p><ul><li><code>.offcanvas</code></li><li><code>.offcanvas-sm</code></li><li><code>.offcanvas-md</code></li><li><code>.offcanvas-lg</code></li><li><code>.offcanvas-xl</code></li><li><code>.offcanvas-xxl</code></li></ul><p>要制作响应式抽屉，请将 <code>.offcanvas</code> 基础类替换为响应式变体。</p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$6, { code: unref(responsive_default) }, null, _parent));
			_push(`<h2 id="event-listener">事件监听<a class="anchor-link" href="#event-listener" aria-label="事件监听"></a></h2><p> 监听 <code>offcanvas-shown</code> 事件，在抽屉完成打开动画后执行相关操作，例如异步获取数据。当前组件仅声明了这一个事件，不提供 <code>offcanvas-show</code>、<code>offcanvas-hide</code> 或 <code>offcanvas-hidden</code>。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$4, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$6, { code: unref(event_listener_default) }, null, _parent));
			_push(`<h2 id="behavior">交互与无障碍<a class="anchor-link" href="#behavior" aria-label="交互与无障碍"></a></h2><p> 抽屉打开时会保存触发焦点、锁定页面滚动并激活焦点陷阱（<code>focus-trap</code>），按 <code>Esc</code> 可关闭。组件设置了 <code>role=&quot;dialog&quot;</code> 和 <code>aria-modal</code>，标题通过 <code>aria-labelledby</code> 与抽屉关联。若抽屉内容需要自定义页眉、页脚或关闭按钮行为，当前版本暂不支持相应插槽，建议使用默认插槽内容配合标题属性。 </p><h2 id="api">API<a class="anchor-link" href="#api" aria-label="API"></a></h2><h3 id="props">属性<a class="anchor-link" href="#props" aria-label="BvOffcanvas 属性"></a></h3><div class="table-responsive"><table class="table"><thead><tr><th>属性</th><th>类型</th><th>默认值</th><th>说明</th></tr></thead><tbody><tr><td><code>title</code></td><td><code>String</code></td><td><code>&#39;Offcanvas&#39;</code></td><td>显示在页眉中的抽屉标题，同时用于 <code>aria-labelledby</code>。</td></tr><tr><td><code>backdrop</code></td><td><code>String | Boolean</code></td><td><code>true</code></td><td>是否显示背景遮罩。<code>true</code> 为普通遮罩，<code>&#39;static&#39;</code> 为静态遮罩，<code>false</code> 不显示遮罩。</td></tr><tr><td><code>offcanvas-class</code></td><td><code>String</code></td><td><code>&#39;offcanvas offcanvas-start&#39;</code></td><td>抽屉根元素的样式类。可传 Bootstrap 的定位类，并会替换默认值。</td></tr><tr><td><code>offcanvas-style</code></td><td><code>String</code></td><td><code>null</code></td><td>抽屉根元素的内联样式，通常用于设置 <code>--bs-offcanvas-width</code> 或 <code>--bs-offcanvas-height</code>。</td></tr></tbody></table></div><h3 id="events">事件<a class="anchor-link" href="#events" aria-label="BvOffcanvas 事件"></a></h3><div class="table-responsive"><table class="table"><thead><tr><th>事件</th><th>说明</th></tr></thead><tbody><tr><td><code>offcanvas-shown</code></td><td>抽屉完成打开过渡后触发。</td></tr></tbody></table></div><h3 id="slots">插槽<a class="anchor-link" href="#slots" aria-label="插槽"></a></h3><div class="table-responsive"><table class="table"><thead><tr><th>名称</th><th>说明</th></tr></thead><tbody><tr><td>默认插槽</td><td>放置抽屉 <code>.offcanvas-body</code> 中的正文内容。</td></tr></tbody></table></div><h3 id="methods">实例方法<a class="anchor-link" href="#methods" aria-label="实例方法"></a></h3><div class="table-responsive"><table class="table"><thead><tr><th>方法</th><th>说明</th></tr></thead><tbody><tr><td><code>show()</code></td><td>打开抽屉。已打开或正在打开时不会重复执行。</td></tr><tr><td><code>hide()</code></td><td>关闭抽屉。已关闭或正在关闭时不会重复执行。</td></tr><tr><td><code>toggle()</code></td><td>已打开时关闭，否则打开。</td></tr></tbody></table></div><p> 更多样式、尺寸变量和原生用法请阅读 <a href="https://bootstrap-zh.cn/docs/5.3/components/offcanvas">Bootstrap Offcanvas 官方文档</a>。 </p>`);
			_push(ssrRenderComponent(_sfc_main$7, null, null, _parent));
			_push(`</article><nav${ssrRenderAttrs(mergeProps({
				class: "docs-toc",
				"aria-label": "本页目录"
			}, ssrGetDirectiveProps(_ctx, _directive_scrollspy)))}><ul><li><a href="#basic-usage">基础用法</a></li><li><a href="#static-background">静态背景</a></li><li><a href="#placement-size">位置和大小</a></li><li><a href="#responsive">响应式</a></li><li><a href="#event-listener">事件监听</a></li><li><a href="#behavior">交互与无障碍</a></li><li><a href="#api">API</a><ul><li><a href="#props">属性</a></li><li><a href="#events">事件</a></li><li><a href="#slots">插槽</a></li><li><a href="#methods">实例方法</a></li></ul></li></ul></nav><!--]-->`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/offcanvas/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export { _sfc_main as default };
