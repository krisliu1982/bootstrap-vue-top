import { createVNode, mergeProps, onBeforeUnmount, ref, resolveComponent, resolveDirective, toDisplayString, unref, useSSRContext, withCtx } from "vue";
import { ssrGetDirectiveProps, ssrIncludeBooleanAttr, ssrInterpolate, ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { l as _sfc_main$4, u as data_default } from "../main.mjs";
import { n as _sfc_main$5, t as _sfc_main$6 } from "./DocsPager-BIdC0rtp.js";
import { useSeoMeta } from "@unhead/vue";
// src/docs/components/loading/area-load.vue
var _sfc_main$3 = {
	__name: "area-load",
	__ssrInlineRender: true,
	setup(__props) {
		const loading = ref(true);
		const tableData = [
			{
				code: 1001,
				name: "Kris1",
				address: "Honghu City, Hubei Province, China"
			},
			{
				code: 1002,
				name: "Kris2",
				address: "Honghu City, Hubei Province, China"
			},
			{
				code: 1003,
				name: "Kris3",
				address: "Honghu City, Hubei Province, China"
			}
		];
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BvLoading = resolveComponent("BvLoading");
			const _component_bv_table = resolveComponent("bv-table");
			const _component_bv_table_col = resolveComponent("bv-table-col");
			_push(`<!--[-->`);
			_push(ssrRenderComponent(_component_BvLoading, { loading: loading.value }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(_component_bv_table, {
						data: tableData,
						"table-class": "table-bordered border-info"
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(ssrRenderComponent(_component_bv_table_col, {
									header: "Code",
									field: "code"
								}, null, _parent, _scopeId));
								_push(ssrRenderComponent(_component_bv_table_col, {
									header: "Name",
									field: "name"
								}, null, _parent, _scopeId));
								_push(ssrRenderComponent(_component_bv_table_col, {
									header: "Address",
									field: "address"
								}, null, _parent, _scopeId));
							} else return [
								createVNode(_component_bv_table_col, {
									header: "Code",
									field: "code"
								}),
								createVNode(_component_bv_table_col, {
									header: "Name",
									field: "name"
								}),
								createVNode(_component_bv_table_col, {
									header: "Address",
									field: "address"
								})
							];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(_component_bv_table, {
						data: tableData,
						"table-class": "table-bordered border-info"
					}, {
						default: withCtx(() => [
							createVNode(_component_bv_table_col, {
								header: "Code",
								field: "code"
							}),
							createVNode(_component_bv_table_col, {
								header: "Name",
								field: "name"
							}),
							createVNode(_component_bv_table_col, {
								header: "Address",
								field: "address"
							})
						]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(`<div class="hstack gap-3 flex-wrap"><button type="button" class="btn btn-outline-primary">Show Loading</button><button type="button" class="btn btn-outline-primary">Hide Loading</button></div><!--]-->`);
		};
	}
};
var _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/loading/area-load.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
// src/docs/components/loading/custom-area.vue
var _sfc_main$2 = {
	__name: "custom-area",
	__ssrInlineRender: true,
	setup(__props) {
		const loading = ref(false);
		let timer = null;
		function refresh() {
			if (loading.value) return;
			loading.value = true;
			timer = setTimeout(() => {
				loading.value = false;
				timer = null;
			}, 1200);
		}
		onBeforeUnmount(() => {
			if (timer !== null) clearTimeout(timer);
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "card" }, _attrs))}><div class="card-body">`);
			_push(ssrRenderComponent(unref(_sfc_main$4), { loading: loading.value }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<h5 class="card-title"${_scopeId}>账户概览</h5><p class="card-text"${_scopeId}>此区域可以在显示加载遮罩时保留现有内容。</p><p class="card-text text-body-secondary mb-2"${_scopeId}>${ssrInterpolate(loading.value ? "正在更新…" : "已是最新数据")}</p><button type="button" class="btn btn-primary"${ssrIncludeBooleanAttr(loading.value) ? " disabled" : ""}${_scopeId}>刷新数据</button>`);
					else return [
						createVNode("h5", { class: "card-title" }, "账户概览"),
						createVNode("p", { class: "card-text" }, "此区域可以在显示加载遮罩时保留现有内容。"),
						createVNode("p", { class: "card-text text-body-secondary mb-2" }, toDisplayString(loading.value ? "正在更新…" : "已是最新数据"), 1),
						createVNode("button", {
							type: "button",
							class: "btn btn-primary",
							disabled: loading.value,
							onClick: refresh
						}, "刷新数据", 8, ["disabled"])
					];
				}),
				_: 1
			}, _parent));
			_push(`</div></div>`);
		};
	}
};
var _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/loading/custom-area.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
// src/docs/components/loading/fullscreen-load.vue
var _sfc_main$1 = {
	__name: "fullscreen-load",
	__ssrInlineRender: true,
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<button${ssrRenderAttrs(mergeProps({
				type: "button",
				class: "btn btn-primary"
			}, _attrs))}>Show Loading (Fullscreen)</button>`);
		};
	}
};
var _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/loading/fullscreen-load.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
// src/docs/components/loading/area-load.vue?raw
var area_load_default = "<template>\r\n  <BvLoading :loading=\"loading\">\r\n    <bv-table :data=\"tableData\" table-class=\"table-bordered border-info\">\r\n      <bv-table-col header=\"Code\" field=\"code\" />\r\n      <bv-table-col header=\"Name\" field=\"name\" />\r\n      <bv-table-col header=\"Address\" field=\"address\" />\r\n    </bv-table>\r\n  </BvLoading>\r\n\r\n  <div class=\"hstack gap-3 flex-wrap\">\r\n    <button type=\"button\" class=\"btn btn-outline-primary\" @click=\"loading = true\">Show Loading</button>\r\n    <button type=\"button\" class=\"btn btn-outline-primary\" @click=\"loading = false\">Hide Loading</button>\r\n  </div>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst loading = ref(true);\r\nconst tableData = [\r\n  { code: 1001, name: 'Kris1', address: 'Honghu City, Hubei Province, China' },\r\n  { code: 1002, name: 'Kris2', address: 'Honghu City, Hubei Province, China' },\r\n  { code: 1003, name: 'Kris3', address: 'Honghu City, Hubei Province, China' }\r\n];\r\n<\/script>\r\n";
// src/docs/components/loading/custom-area.vue?raw
var custom_area_default = "<template>\r\n  <div class=\"card\">\r\n    <div class=\"card-body\">\r\n      <BvLoading :loading=\"loading\">\r\n        <h5 class=\"card-title\">账户概览</h5>\r\n        <p class=\"card-text\">此区域可以在显示加载遮罩时保留现有内容。</p>\r\n        <p class=\"card-text text-body-secondary mb-2\">{{ loading ? '正在更新…' : '已是最新数据' }}</p>\r\n        <button type=\"button\" class=\"btn btn-primary\" :disabled=\"loading\" @click=\"refresh\">刷新数据</button>\r\n      </BvLoading>\r\n    </div>\r\n  </div>\r\n</template>\r\n\r\n<script setup>\r\nimport { onBeforeUnmount, ref } from 'vue';\r\nimport { BvLoading } from 'bootstrap-vue-top';\r\n\r\nconst loading = ref(false);\r\nlet timer = null;\r\n\r\nfunction refresh() {\r\n  if (loading.value) return;\r\n  loading.value = true;\r\n  timer = setTimeout(() => {\r\n    loading.value = false;\r\n    timer = null;\r\n  }, 1200);\r\n}\r\n\r\nonBeforeUnmount(() => {\r\n  if (timer !== null) clearTimeout(timer);\r\n});\r\n<\/script>\r\n";
// src/docs/components/loading/fullscreen-load.vue?raw
var fullscreen_load_default = "<template>\r\n  <button type=\"button\" class=\"btn btn-primary\" @click=\"handleClick\">Show Loading (Fullscreen)</button>\r\n</template>\r\n\r\n<script setup>\r\nimport { LoadingFullscreen } from 'bootstrap-vue-top';\r\n\r\nfunction handleClick() {\r\n  const instance = LoadingFullscreen.getInstance();\r\n  instance.show();\r\n\r\n  setTimeout(() => {\r\n    instance.hide();\r\n  }, 1000);\r\n}\r\n<\/script>\r\n";
// src/docs/components/loading/index.vue
var title = "加载";
var description = "全屏或区域显示加载状态，支持函数调用、并发计数与淡入淡出遮罩。";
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
			_push(`<!--[--><article class="docs-content"><h1>${ssrInterpolate(title)}</h1><p class="lead">${ssrInterpolate(description)}</p><div class="docs-callout docs-callout-info"> 加载效果提供全屏和区域两种方式：<code>LoadingFullscreen</code> 通过函数控制全屏遮罩，<strong>内置引用计数，可安全应对并发加载</strong>；<code>BvLoading</code> 则在指定容器内按 <code>loading</code> 属性显示遮罩。 </div><h2 id="fullscreen-load">全屏加载<a class="anchor-link" href="#fullscreen-load" aria-label="全屏加载"></a></h2><p> 从 <code>bootstrap-vue-top</code> 导入 <code>LoadingFullscreen</code>，调用 <code>getInstance()</code> 获得同一份实例，再通过 <code>show()</code> 显示、<code>hide()</code> 隐藏。首次获取时才创建遮罩并挂载到 <code>document.body</code>，这是按需控制遮罩的函数对象，不是可直接放入模板的组件。 </p><div class="docs-callout docs-callout-warning"><strong class="d-block mb-1">内置计数器：通过 show() / hide() 管理并发加载</strong><p class="mb-0"> 计数器已在 <code>LoadingFullscreen</code> 单例内部维护，<strong>无需在业务代码中自行统计任务数</strong>。每次开始任务时调用 <code>show()</code> 加一，遮罩保持显示；每次任务完成时调用 <code>hide()</code> 减一，计数归零时才隐藏。某项任务先完成不会提前关闭其他任务仍在使用的遮罩，也不要用一个布尔状态替代内置计数。 </p></div><p>下例在显示遮罩后，等待 1 秒自动隐藏，并保持按钮引用以便后续调用：</p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$5, { code: unref(fullscreen_load_default) }, null, _parent));
			_push(`<h2 id="area-load">区域加载<a class="anchor-link" href="#area-load" aria-label="区域加载"></a></h2><p><code>BvLoading</code> 默认在应用插件时全局注册，也可在局部注册 <code>import { BvLoading } from &#39;bootstrap-vue-top&#39;</code>。 <code>loading</code> 为 <code>false</code> 时只显示默认插槽内容，为 <code>true</code> 时在区域上方显示半透明遮罩和加载旋转动画。此属性仅控制加载层，不会卸载插槽内容，也不会自动禁用其中的按钮。 下例在表格区域切换加载状态，期间原有数据仍然可见。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$3, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$5, { code: unref(area_load_default) }, null, _parent));
			_push(`<h2 id="custom-area">自定义加载区域<a class="anchor-link" href="#custom-area" aria-label="自定义加载区域"></a></h2><p> 将任意内容放入 <code>BvLoading</code> 的默认插槽即可，无需绑定表格。外层由组件提供相对定位，加载层绝对定位覆盖整个区域，尺寸随实际内容变化。 下例用卡片区域演示，点击按钮模拟异步更新，加载期间同步禁用按钮。区域加载不提供图标或遮罩颜色属性，也不对外发出事件。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$2, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$5, { code: unref(custom_area_default) }, null, _parent));
			_push(`<h2 id="behavior">行为与使用提示<a class="anchor-link" href="#behavior" aria-label="行为与使用提示"></a></h2><ul><li> 全屏遮罩固定在视口上，层级为 <code>1120</code>；区域加载遮罩位于当前容器内，层级为 <code>1</code>。两者均为半透明白色背景，不会自动禁用遮罩下的点击； 全屏遮罩可遮住视觉内容，但不能代替对业务按钮禁用或事件拦截。 </li><li> 显示全屏遮罩时，若 <code>body</code> 内容高度超过视口，会锁定页面滚动并补偿滚动条宽度；隐藏时恢复。首次显示还会将焦点移到遮罩容器。 加载期间按 <code>Tab</code> 会阻止默认切换并聚焦相应容器，因此可用键盘操作时仍需注意当前加载状态。 </li><li>全屏和区域加载使用内置 <code>bv-fadeIn</code> 淡入淡出过渡。全屏遮罩隐藏后保留在 DOM 中，再次调用复用；区域加载层在关闭后移除并保留内部内容。</li><li> 引用计数器仅用于管理 <code>LoadingFullscreen</code> 的遮罩显示，并未作为属性或方法公开，也不控制 <code>BvLoading</code> 的 <code>loading</code> 属性。 两种加载方式均不提供自定义文案、遮罩样式、加载结果事件或销毁方法；全屏和区域遮罩各自管理焦点，同时使用时需要分别结束加载。 </li></ul><h2 id="api">API<a class="anchor-link" href="#api" aria-label="API"></a></h2><h3 id="fullscreen-api">LoadingFullscreen 函数<a class="anchor-link" href="#fullscreen-api" aria-label="LoadingFullscreen 函数"></a></h3><div class="table-responsive"><table class="table"><thead><tr><th>成员</th><th>类型 / 参数</th><th>说明</th></tr></thead><tbody><tr><td><code>LoadingFullscreen.getInstance()</code></td><td><code>() =&gt; { show, hide }</code></td><td>获取单例。首次调用时创建全屏遮罩并挂载到 <code>document.body</code>。</td></tr><tr><td><code>show()</code></td><td>无参数，无返回值</td><td>内置计数器加一；仅在计数从零变为一时显示遮罩，并处理滚动锁定和键盘焦点。</td></tr><tr><td><code>hide()</code></td><td>无参数，无返回值</td><td>内置计数器减一；计数归零时隐藏遮罩并恢复滚动，额外调用不会降为负数或报错。</td></tr></tbody></table></div><p>调用实现依赖浏览器 DOM；应在客户端事件中按需调用，不在服务端渲染阶段创建遮罩。</p><h3 id="component-api">BvLoading 组件<a class="anchor-link" href="#component-api" aria-label="BvLoading 组件"></a></h3><div class="table-responsive"><table class="table"><thead><tr><th>属性</th><th>类型</th><th>默认值</th><th>说明</th></tr></thead><tbody><tr><td><code>loading</code></td><td><code>Boolean</code></td><td><code>false</code></td><td>是否显示区域加载遮罩。</td></tr></tbody></table></div><p><code>BvLoading</code> 只有一个默认插槽，没有额外的具名插槽、实例方法或组件事件。示例中的定时器、按钮状态仅用于模拟异步加载，与组件 API 无关。 如需可直接使用的独立旋转图标，可查阅 <a href="https://bootstrap-zh.cn/docs/5.3/components/spinners/">Bootstrap Spinners</a>。 </p>`);
			_push(ssrRenderComponent(_sfc_main$6, null, null, _parent));
			_push(`</article><nav${ssrRenderAttrs(mergeProps({
				class: "docs-toc",
				"aria-label": "本页目录"
			}, ssrGetDirectiveProps(_ctx, _directive_scrollspy)))}><ul><li><a href="#fullscreen-load">全屏加载</a></li><li><a href="#area-load">区域加载</a></li><li><a href="#custom-area">自定义加载区域</a></li><li><a href="#behavior">行为与使用提示</a></li><li><a href="#api">API</a><ul><li><a href="#fullscreen-api">LoadingFullscreen 函数</a></li><li><a href="#component-api">BvLoading 组件</a></li></ul></li></ul></nav><!--]-->`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/loading/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export { _sfc_main as default };
