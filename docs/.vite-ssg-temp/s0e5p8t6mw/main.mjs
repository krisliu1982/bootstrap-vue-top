import { createHead } from "@unhead/vue/server";
import { computed, createElementBlock, createElementVNode, createSSRApp, createVNode, defineComponent, inject, markRaw, mergeModels, mergeProps, nextTick, onBeforeUnmount, onMounted, openBlock, provide, reactive, ref, render as render$26, resolveComponent, resolveDynamicComponent, shallowRef, unref, useId, useModel, useSSRContext, useSlots, watch } from "vue";
import { createMemoryHistory, createRouter } from "vue-router";
import { ssrIncludeBooleanAttr, ssrInterpolate, ssrLooseEqual, ssrRenderAttr, ssrRenderAttrs, ssrRenderClass, ssrRenderComponent, ssrRenderDynamicModel, ssrRenderList, ssrRenderSlot, ssrRenderStyle, ssrRenderTeleport, ssrRenderVNode } from "vue/server-renderer";
import { arrow, autoUpdate, computePosition, flip, offset, shift } from "@floating-ui/dom";
import { createFocusTrap } from "focus-trap";
import { get } from "es-toolkit/compat";
import { orderBy } from "es-toolkit";
// node_modules/vite-ssg/dist/shared/vite-ssg.ETIvV-80.mjs
var ClientOnly = defineComponent({ setup(props, { slots }) {
	const mounted = ref(false);
	onMounted(() => mounted.value = true);
	return () => {
		if (!mounted.value) return slots.placeholder && slots.placeholder({});
		return slots.default && slots.default({});
	};
} });
// \0@oxc-project+runtime@0.164.0/helpers/esm/typeof.js
function _typeof(o) {
	"@babel/helpers - typeof";
	return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(o) {
		return typeof o;
	} : function(o) {
		return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o;
	}, _typeof(o);
}
// \0@oxc-project+runtime@0.164.0/helpers/esm/toPrimitive.js
function toPrimitive(t, e) {
	if ("object" != _typeof(t) || !t) return t;
	var r;
	if ("undefined" != typeof Symbol && void 0 !== (r = t[Symbol.toPrimitive])) {
		var i = r.call(t, e || "default");
		if ("object" != _typeof(i)) return i;
		throw new TypeError("@@toPrimitive must return a primitive value.");
	}
	return ("string" === e ? String : Number)(t);
}
// \0@oxc-project+runtime@0.164.0/helpers/esm/toPropertyKey.js
function toPropertyKey(t) {
	var i = toPrimitive(t, "string");
	return "symbol" == _typeof(i) ? i : i + "";
}
// \0@oxc-project+runtime@0.164.0/helpers/esm/defineProperty.js
function _defineProperty(e, r, t) {
	return (r = toPropertyKey(r)) in e ? Object.defineProperty(e, r, {
		value: t,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[r] = t, e;
}
// \0@oxc-project+runtime@0.164.0/helpers/esm/objectSpread2.js
function ownKeys(e, r) {
	var t = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var o = Object.getOwnPropertySymbols(e);
		r && (o = o.filter(function(r) {
			return Object.getOwnPropertyDescriptor(e, r).enumerable;
		})), t.push.apply(t, o);
	}
	return t;
}
function _objectSpread2(e) {
	for (var r = 1; r < arguments.length; r++) {
		var t = null != arguments[r] ? arguments[r] : {};
		r % 2 ? ownKeys(Object(t), !0).forEach(function(r) {
			_defineProperty(e, r, t[r]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function(r) {
			Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r));
		});
	}
	return e;
}
// \0@oxc-project+runtime@0.164.0/helpers/esm/asyncToGenerator.js
function asyncGeneratorStep(n, t, e, r, o, a, c) {
	try {
		var i = n[a](c), u = i.value;
	} catch (n) {
		e(n);
		return;
	}
	i.done ? t(u) : Promise.resolve(u).then(r, o);
}
function _asyncToGenerator(n) {
	return function() {
		var t = this, e = arguments;
		return new Promise(function(r, o) {
			var a = n.apply(t, e);
			function _next(n) {
				asyncGeneratorStep(a, r, o, _next, _throw, "next", n);
			}
			function _throw(n) {
				asyncGeneratorStep(a, r, o, _next, _throw, "throw", n);
			}
			_next(void 0);
		});
	};
}
// node_modules/vite-ssg/dist/index.mjs
function ViteSSG(App, routerOptions, fn, options) {
	const { transformState, registerComponents = true, useHead = true, rootContainer = "#app" } = options !== null && options !== void 0 ? options : {};
	function createApp$1(_x) {
		return _createApp$.apply(this, arguments);
	}
	function _createApp$() {
		_createApp$ = _asyncToGenerator(function* (routePath) {
			const app = createSSRApp(App);
			let head;
			if (useHead) app.use(head = createHead());
			const router = createRouter(_objectSpread2({ history: createMemoryHistory(routerOptions.base) }, routerOptions));
			const { routes } = routerOptions;
			if (registerComponents) app.component("ClientOnly", ClientOnly);
			const appRenderCallbacks = [];
			const onSSRAppRendered = (0, (cb) => appRenderCallbacks.push(cb));
			const triggerOnSSRAppRendered = () => {
				return Promise.all(appRenderCallbacks.map((cb) => cb()));
			};
			const context = {
				app,
				head,
				isClient: false,
				router,
				routes,
				onSSRAppRendered,
				triggerOnSSRAppRendered,
				initialState: {},
				transformState,
				routePath
			};
			yield fn === null || fn === void 0 ? void 0 : fn(context);
			app.use(router);
			let entryRoutePath;
			let isFirstRoute = true;
			router.beforeEach((to) => {
				if (isFirstRoute || entryRoutePath && entryRoutePath === to.path) {
					isFirstRoute = false;
					entryRoutePath = to.path;
					to.meta.state = context.initialState;
				}
			});
			{
				var _context$routePath;
				const route = (_context$routePath = context.routePath) !== null && _context$routePath !== void 0 ? _context$routePath : "/";
				router.push(route);
				yield router.isReady();
				context.initialState = router.currentRoute.value.meta.state || {};
			}
			const initialState = context.initialState;
			return _objectSpread2(_objectSpread2({}, context), {}, { initialState });
		});
		return _createApp$.apply(this, arguments);
	}
	return createApp$1;
}
// ~icons/bi/moon
var _hoisted_1$25 = {
	class: "bi",
	viewBox: "0 0 16 16",
	width: "1em",
	height: "1em"
};
function render$25(_ctx, _cache) {
	return openBlock(), createElementBlock("svg", _hoisted_1$25, [..._cache[0] || (_cache[0] = [createElementVNode("path", {
		fill: "currentColor",
		d: "M6 .278a.77.77 0 0 1 .08.858a7.2 7.2 0 0 0-.878 3.46c0 4.021 3.278 7.277 7.318 7.277q.792-.001 1.533-.16a.79.79 0 0 1 .81.316a.73.73 0 0 1-.031.893A8.35 8.35 0 0 1 8.344 16C3.734 16 0 12.286 0 7.71C0 4.266 2.114 1.312 5.124.06A.75.75 0 0 1 6 .278M4.858 1.311A7.27 7.27 0 0 0 1.025 7.71c0 4.02 3.279 7.276 7.319 7.276a7.32 7.32 0 0 0 5.205-2.162q-.506.063-1.029.063c-4.61 0-8.343-3.714-8.343-8.29c0-1.167.242-2.278.681-3.286"
	}, null, -1)])]);
}
var moon_default = markRaw({
	name: "bi-moon",
	render: render$25
});
// ~icons/bi/sun
var _hoisted_1$24 = {
	class: "bi",
	viewBox: "0 0 16 16",
	width: "1em",
	height: "1em"
};
function render$24(_ctx, _cache) {
	return openBlock(), createElementBlock("svg", _hoisted_1$24, [..._cache[0] || (_cache[0] = [createElementVNode("path", {
		fill: "currentColor",
		d: "M8 11a3 3 0 1 1 0-6a3 3 0 0 1 0 6m0 1a4 4 0 1 0 0-8a4 4 0 0 0 0 8M8 0a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 0m0 13a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 13m8-5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2a.5.5 0 0 1 .5.5M3 8a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2A.5.5 0 0 1 3 8m10.657-5.657a.5.5 0 0 1 0 .707l-1.414 1.415a.5.5 0 1 1-.707-.708l1.414-1.414a.5.5 0 0 1 .707 0m-9.193 9.193a.5.5 0 0 1 0 .707L3.05 13.657a.5.5 0 0 1-.707-.707l1.414-1.414a.5.5 0 0 1 .707 0m9.193 2.121a.5.5 0 0 1-.707 0l-1.414-1.414a.5.5 0 0 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .707M4.464 4.465a.5.5 0 0 1-.707 0L2.343 3.05a.5.5 0 1 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .708"
	}, null, -1)])]);
}
var sun_default = markRaw({
	name: "bi-sun",
	render: render$24
});
// /favicon.svg
var favicon_default = "/favicon.svg";
// src/assets/data.js
var docSidebar = [
	{
		title: "Guide",
		"zh-CN": "开发指南",
		slug: "guide",
		pages: [{
			title: "Introduction",
			slug: "introduction",
			"zh-CN": "简介"
		}, {
			title: "Quick start",
			slug: "quick-start",
			"zh-CN": "快速开始"
		}]
	},
	{
		title: "Forms",
		slug: "forms",
		"zh-CN": "表单",
		pages: [
			{
				title: "TextInput",
				slug: "text-input",
				"zh-CN": "单行输入框"
			},
			{
				title: "Textarea",
				slug: "textarea",
				"zh-CN": "多行输入框"
			},
			{
				title: "ColorSelect",
				slug: "color-select",
				"zh-CN": "颜色选择器"
			},
			{
				title: "Select",
				slug: "select",
				"zh-CN": "选择框"
			},
			{
				title: "Checkbox",
				slug: "checkbox",
				"zh-CN": "复选框"
			},
			{
				title: "Radio",
				slug: "radio",
				"zh-CN": "单选框"
			},
			{
				title: "Range",
				slug: "range",
				"zh-CN": "范围滑块"
			},
			{
				title: "Uploader",
				slug: "uploader",
				"zh-CN": "上传器"
			},
			{
				title: "Layout",
				slug: "layout",
				"zh-CN": "布局"
			},
			{
				title: "Validation",
				slug: "validation",
				"zh-CN": "校验"
			}
		]
	},
	{
		title: "Components",
		slug: "components",
		"zh-CN": "组件",
		pages: [
			{
				title: "Accordion",
				slug: "accordion",
				"zh-CN": "折叠面板"
			},
			{
				title: "Alert",
				slug: "alert",
				"zh-CN": "警示框"
			},
			{
				title: "AlertBox",
				slug: "alert-box",
				"zh-CN": "警示窗"
			},
			{
				title: "AlertConfirm",
				slug: "alert-confirm",
				"zh-CN": "警示确认"
			},
			{
				title: "AlertMessage",
				slug: "alert-message",
				"zh-CN": "警示消息"
			},
			{
				title: "Backtop",
				slug: "backtop",
				"zh-CN": "回到顶部"
			},
			{
				title: "Badge",
				slug: "badge",
				"zh-CN": "徽章"
			},
			{
				title: "Breadcrumb",
				slug: "breadcrumb",
				"zh-CN": "面包屑导航"
			},
			{
				title: "Button",
				slug: "button",
				"zh-CN": "按钮"
			},
			{
				title: "ButtonGroup",
				slug: "button-group",
				"zh-CN": "按钮组"
			},
			{
				title: "Card",
				slug: "card",
				"zh-CN": "卡片"
			},
			{
				title: "Collapse",
				slug: "collapse",
				"zh-CN": "折叠指令"
			},
			{
				title: "Carousel",
				slug: "carousel",
				"zh-CN": "轮播图"
			},
			{
				title: "CloseButton",
				slug: "close-button",
				"zh-CN": "关闭按钮"
			},
			{
				title: "Dropdown",
				slug: "dropdown",
				"zh-CN": "下拉菜单"
			},
			{
				title: "Icon",
				slug: "icon",
				"zh-CN": "图标"
			},
			{
				title: "ImagePreview",
				slug: "image-preview",
				"zh-CN": "图片预览"
			},
			{
				title: "ListGroup",
				slug: "list-group",
				"zh-CN": "列表组"
			},
			{
				title: "Loading",
				slug: "loading",
				"zh-CN": "加载"
			},
			{
				title: "Modal",
				slug: "modal",
				"zh-CN": "模态框"
			},
			{
				title: "Navbar",
				slug: "navbar",
				"zh-CN": "导航栏"
			},
			{
				title: "Offcanvas",
				slug: "offcanvas",
				"zh-CN": "抽屉"
			},
			{
				title: "Pagination",
				slug: "pagination",
				"zh-CN": "分页"
			},
			{
				title: "Placeholder",
				slug: "placeholder",
				"zh-CN": "占位符"
			},
			{
				title: "Popover",
				slug: "popover",
				"zh-CN": "弹出框"
			},
			{
				title: "Progress",
				slug: "progress",
				"zh-CN": "进度条"
			},
			{
				title: "Scrollspy",
				slug: "scrollspy",
				"zh-CN": "滚动监听"
			},
			{
				title: "Spinner",
				slug: "spinner",
				"zh-CN": "加载动画"
			},
			{
				title: "Table",
				slug: "table",
				"zh-CN": "表格"
			},
			{
				title: "Tabs",
				slug: "tabs",
				"zh-CN": "标签页"
			},
			{
				title: "Toast",
				slug: "toast",
				"zh-CN": "消息提示"
			},
			{
				title: "Tooltip",
				slug: "tooltip",
				"zh-CN": "文字提示"
			},
			{
				title: "Tree",
				slug: "tree",
				"zh-CN": "树形结构"
			},
			{
				title: "TreeTable",
				slug: "tree-table",
				"zh-CN": "树形表格"
			}
		]
	}
];
var flatDocPages = docSidebar.flatMap((group) => {
	const groupTitle = group["zh-CN"] || group.title;
	if (!group.pages) return [{
		groupSlug: group.slug,
		groupTitle,
		pageSlug: null,
		title: groupTitle,
		path: `/docs/${group.slug}`
	}];
	return group.pages.map((item) => ({
		groupSlug: group.slug,
		groupTitle,
		pageSlug: item.slug,
		title: item["zh-CN"] || item.title,
		path: `/docs/${group.slug}/${item.slug}`
	}));
});
var data_default = {
	title: "BootstrapVueTop v1.2",
	version: "1.2.9",
	docVersion: "1.2",
	bsVersion: "5.3.9",
	docSidebar
};
// src/app.vue
var _sfc_main$29 = {
	__name: "app",
	__ssrInlineRender: true,
	setup(__props) {
		function getFontSize() {
			const storedFontSize = localStorage.getItem("font-size");
			if (storedFontSize === null) return "md";
			return storedFontSize;
		}
		const fontSize = ref("md");
		function handleFontSizeChange(_fontSize) {
			fontSize.value = _fontSize;
			if (_fontSize === "sm") document.documentElement.style.setProperty("font-size", "14px");
			else if (_fontSize === "md") document.documentElement.style.setProperty("font-size", "16px");
			else if (_fontSize === "lg") document.documentElement.style.setProperty("font-size", "18px");
			localStorage.setItem("font-size", _fontSize);
		}
		function getTheme() {
			const storedTheme = localStorage.getItem("theme");
			if (storedTheme === null) return "light";
			return storedTheme;
		}
		const theme = ref("light");
		function handleThemeChange(_theme) {
			theme.value = _theme;
			document.documentElement.setAttribute("data-bs-theme", _theme);
			localStorage.setItem("theme", _theme);
		}
		onMounted(() => {
			handleFontSizeChange(getFontSize());
			handleThemeChange(getTheme());
		});
		return (_ctx, _push, _parent, _attrs) => {
			const _component_bi_sun = sun_default;
			const _component_bi_moon = moon_default;
			const _component_router_view = resolveComponent("router-view");
			_push(`<!--[--><nav class="sticky-lg-top bg-primary-subtle bg-gradient"><div class="container-xxl"><div class="d-flex align-items-center" style="height:3rem;"><a href="/"><img${ssrRenderAttr("src", favicon_default)} alt="BootstrapVueTop" width="24" height="24"></a><span class="ms-2">v${ssrInterpolate(unref(data_default).docVersion)}</span><div class="d-none d-lg-block ms-auto"><div class="d-flex align-items-center gap-3"><a class="link-body-emphasis text-decoration-none" href="https://gitee.com/asdfghjkl012345/bootstrap-vue" target="_blank" rel="noopener noreferrer">Gitee</a><a class="link-body-emphasis text-decoration-none" href="https://github.com/krisliu1982/bootstrap-vue-top" target="_blank" rel="noopener noreferrer">Github</a><div class="vr"></div><div class="dropdown"><a data-bs-toggle="dropdown" class="link-body-emphasis text-decoration-none dropdown-toggle" title="布局大小" href="#" role="button" aria-expanded="false">`);
			if (fontSize.value === "sm") _push(`<!--[-->小型布局<!--]-->`);
			else if (fontSize.value === "md") _push(`<!--[-->中型布局<!--]-->`);
			else if (fontSize.value === "lg") _push(`<!--[-->大型布局<!--]-->`);
			else _push(`<!---->`);
			_push(`</a><ul class="dropdown-menu"><li><button class="dropdown-item" type="button"${ssrIncludeBooleanAttr(fontSize.value === "sm") ? " disabled" : ""}>小型布局</button></li><li><button class="dropdown-item" type="button"${ssrIncludeBooleanAttr(fontSize.value === "md") ? " disabled" : ""}>中型布局</button></li><li><button class="dropdown-item" type="button"${ssrIncludeBooleanAttr(fontSize.value === "lg") ? " disabled" : ""}>大型布局</button></li></ul></div>`);
			if (theme.value === "light") {
				_push(`<a href="#" role="button" class="link-body-emphasis text-decoration-none" title="切换到暗黑">`);
				_push(ssrRenderComponent(_component_bi_sun, null, null, _parent));
				_push(`</a>`);
			} else {
				_push(`<a href="#" role="button" class="link-body-emphasis text-decoration-none" title="切换到明亮">`);
				_push(ssrRenderComponent(_component_bi_moon, null, null, _parent));
				_push(`</a>`);
			}
			_push(`</div></div><div class="d-lg-none ms-auto"><div class="d-flex gap-3"><a class="link-body-emphasis text-decoration-none" href="https://gitee.com/asdfghjkl012345/bootstrap-vue" target="_blank" rel="noopener noreferrer">Gitee</a><a class="link-body-emphasis text-decoration-none" href="https://github.com/krisliu1982/bootstrap-vue-top" target="_blank" rel="noopener noreferrer">Github</a>`);
			if (theme.value === "light") {
				_push(`<a href="#" role="button" class="link-body-emphasis text-decoration-none" title="切换到暗黑">`);
				_push(ssrRenderComponent(_component_bi_sun, null, null, _parent));
				_push(`</a>`);
			} else {
				_push(`<a href="#" role="button" class="link-body-emphasis text-decoration-none" title="切换到明亮">`);
				_push(ssrRenderComponent(_component_bi_moon, null, null, _parent));
				_push(`</a>`);
			}
			_push(`</div></div></div></div></nav>`);
			_push(ssrRenderComponent(_component_router_view, null, null, _parent));
			_push(`<!--]-->`);
		};
	}
};
var _sfc_setup$29 = _sfc_main$29.setup;
_sfc_main$29.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/app.vue");
	return _sfc_setup$29 ? _sfc_setup$29(props, ctx) : void 0;
};
// ../src/components/collapse/collapse.js
var triggers = /* @__PURE__ */ new WeakMap();
var targets = /* @__PURE__ */ new WeakMap();
function parseTime(value) {
	const duration = parseFloat(value) || 0;
	return value.trim().endsWith("ms") ? duration : duration * 1e3;
}
function getTransitionDuration(el) {
	const style = window.getComputedStyle(el);
	const durations = style.transitionDuration.split(",").map(parseTime);
	const delays = style.transitionDelay.split(",").map(parseTime);
	return Math.max(0, ...durations.map((duration, index) => duration + delays[index % delays.length]));
}
function getTarget$1(id) {
	return typeof id === "string" ? document.getElementById(id) : null;
}
function createController(target) {
	let expanded = target.classList.contains("show");
	let timer = null;
	const elements = /* @__PURE__ */ new Set();
	const updateTriggers = () => {
		for (const el of elements) {
			el.classList.toggle("collapsed", !expanded);
			el.setAttribute("aria-expanded", String(expanded));
		}
	};
	const clearTimer = () => {
		clearTimeout(timer);
		timer = null;
	};
	const complete = (nextExpanded) => {
		clearTimer();
		expanded = nextExpanded;
		target.classList.remove("collapsing");
		target.style.height = "";
		target.classList.add("collapse");
		target.classList.toggle("show", expanded);
		updateTriggers();
	};
	const onTransitionEnd = (event) => {
		if (event.target === target && event.propertyName === "height") complete(expanded);
	};
	const toggle = () => {
		if (target.classList.contains("collapsing")) return;
		const isExpanded = target.classList.contains("show");
		const height = isExpanded ? target.getBoundingClientRect().height : 0;
		if (isExpanded) {
			target.style.height = `${height}px`;
			target.offsetHeight;
		}
		target.classList.add("collapsing");
		target.classList.remove("collapse", "show");
		target.style.height = `${height}px`;
		target.offsetHeight;
		target.style.height = isExpanded ? "0px" : `${target.scrollHeight}px`;
		expanded = !isExpanded;
		updateTriggers();
		const duration = getTransitionDuration(target);
		if (duration === 0) complete(expanded);
		else timer = setTimeout(() => complete(expanded), duration + 50);
	};
	target.addEventListener("transitionend", onTransitionEnd);
	if (!target.classList.contains("collapsing")) target.classList.add("collapse");
	const controller = {
		attach(el) {
			elements.add(el);
			el.classList.toggle("collapsed", !expanded);
			el.setAttribute("aria-expanded", String(expanded));
		},
		detach(el) {
			elements.delete(el);
			if (elements.size > 0) return;
			clearTimer();
			target.removeEventListener("transitionend", onTransitionEnd);
			if (target.classList.contains("collapsing")) complete(expanded);
			targets.delete(target);
		},
		toggle
	};
	targets.set(target, controller);
	return controller;
}
function bind(el, binding) {
	const target = getTarget$1(binding.value);
	if (!target) return;
	const controller = targets.get(target) || createController(target);
	controller.attach(el);
	const onClick = (event) => {
		if (event.target.tagName === "A") event.preventDefault();
		controller.toggle();
	};
	el.addEventListener("click", onClick);
	triggers.set(el, { destroy() {
		el.removeEventListener("click", onClick);
		controller.detach(el);
		triggers.delete(el);
	} });
}
var collapse_default = {
	mounted(el, binding) {
		bind(el, binding);
	},
	beforeUnmount(el) {
		var _triggers$get;
		(_triggers$get = triggers.get(el)) === null || _triggers$get === void 0 || _triggers$get.destroy();
	}
};
// ../src/components/scrollspy/scrollspy.js
var cleanups = /* @__PURE__ */ new WeakMap();
function getTarget(link) {
	const href = link.getAttribute("href");
	if (!href) return null;
	let url;
	try {
		url = new URL(href, window.location.href);
	} catch (_unused) {
		return null;
	}
	if (url.origin !== window.location.origin || url.pathname !== window.location.pathname || url.search !== window.location.search || !url.hash) return null;
	let id;
	try {
		id = decodeURIComponent(url.hash.slice(1));
	} catch (_unused2) {
		return null;
	}
	return document.getElementById(id);
}
var scrollspy_default = {
	mounted(el, binding) {
		const container = binding.value ? document.getElementById(binding.value) : document.body;
		if (!container) return;
		const links = Array.from(el.querySelectorAll("a[href]")).map((link) => ({
			link,
			target: getTarget(link)
		})).filter(({ target }) => target);
		if (!links.length) return;
		const isDocumentContainer = container === document.body || container === document.documentElement;
		const targets = [...new Set(links.map(({ target }) => target))];
		const setActive = (target) => {
			links.forEach(({ link }) => link.classList.remove("active"));
			if (!target) return;
			links.filter(({ target: t }) => t === target).forEach(({ link }) => link.classList.add("active"));
		};
		const observer = new IntersectionObserver((entries) => {
			let active = null;
			entries.forEach((entry) => {
				if (entry.isIntersecting) active = entry.target;
			});
			if (active) setActive(active);
		}, {
			root: isDocumentContainer ? null : container,
			rootMargin: "-50px 0px -50px",
			threshold: 0
		});
		targets.forEach((target) => observer.observe(target));
		cleanups.set(el, () => {
			observer.disconnect();
		});
	},
	beforeUnmount(el) {
		var _cleanups$get;
		(_cleanups$get = cleanups.get(el)) === null || _cleanups$get === void 0 || _cleanups$get();
		cleanups.delete(el);
	}
};
// ../src/components/accordion/accordion-keys.js
var items_injection_key = Symbol();
// ../src/components/accordion/accordion.vue
var _sfc_main$28 = {
	__name: "accordion",
	__ssrInlineRender: true,
	props: {
		accordionClass: {
			type: String,
			default: null
		},
		always: {
			type: Boolean,
			default: false
		},
		defaultActiveIndex: {
			type: Array,
			default: () => []
		}
	},
	setup(__props) {
		const props = __props;
		const items = reactive([]);
		provide(items_injection_key, items);
		const activeIndexs = reactive([...props.defaultActiveIndex]);
		const phases = reactive({});
		const heights = reactive({});
		const isActive = (index) => activeIndexs.includes(index) || phases[index] === "expanding";
		const bodyClass = (index) => {
			if (phases[index]) return "accordion-collapse collapsing";
			return isActive(index) ? "accordion-collapse collapse show" : "accordion-collapse collapse";
		};
		const bodyStyle = (index) => {
			if (phases[index]) return { height: heights[index] + "px" };
			return {};
		};
		const getDom = (index) => {
			const item = items[index];
			return item ? document.getElementById(item.keyId) : null;
		};
		(function() {
			var _ref = _asyncToGenerator(function* (index) {
				phases[index] = "expanding";
				heights[index] = 0;
				yield nextTick();
				const dom = getDom(index);
				if (!dom) return;
				dom.offsetHeight;
				const targetHeight = dom.scrollHeight;
				requestAnimationFrame(() => {
					heights[index] = targetHeight;
				});
			});
			return function show(_x) {
				return _ref.apply(this, arguments);
			};
		})();
		(function() {
			var _ref2 = _asyncToGenerator(function* (index) {
				const dom = getDom(index);
				if (!dom) return;
				const currentHeight = dom.scrollHeight;
				heights[index] = currentHeight;
				phases[index] = "collapsing";
				yield nextTick();
				dom.offsetHeight;
				requestAnimationFrame(() => {
					heights[index] = 0;
				});
			});
			return function hide(_x2) {
				return _ref2.apply(this, arguments);
			};
		})();
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: ["accordion", props.accordionClass] }, _attrs))}>`);
			ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
			_push(`<!--[-->`);
			ssrRenderList(items, (item, index) => {
				_push(`<div class="accordion-item"><h2 class="accordion-header"><button type="button" class="${ssrRenderClass([{ "collapsed": !isActive(index) }, "accordion-button"])}"${ssrRenderAttr("aria-expanded", isActive(index))}${ssrRenderAttr("aria-controls", item.keyId)}>${ssrInterpolate(item.header)}</button></h2><div${ssrRenderAttr("id", item.keyId)} class="${ssrRenderClass(bodyClass(index))}" style="${ssrRenderStyle(bodyStyle(index))}"><div class="accordion-body">`);
				ssrRenderVNode(_push, createVNode(resolveDynamicComponent(item.body), null, null), _parent);
				_push(`</div></div></div>`);
			});
			_push(`<!--]--></div>`);
		};
	}
};
var _sfc_setup$28 = _sfc_main$28.setup;
_sfc_main$28.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../src/components/accordion/accordion.vue");
	return _sfc_setup$28 ? _sfc_setup$28(props, ctx) : void 0;
};
// ../src/components/accordion/accordion-item.vue
var _sfc_main$27 = {
	__name: "accordion-item",
	__ssrInlineRender: true,
	props: { header: {
		type: String,
		default: "Header"
	} },
	setup(__props) {
		const props = __props;
		const items = inject(items_injection_key);
		const slots = useSlots();
		const keyId = useId();
		const body = slots.default ? slots.default : null;
		items.push({
			keyId,
			header: props.header,
			body
		});
		onBeforeUnmount(() => {
			const index = items.findIndex((item) => item.keyId === keyId);
			if (index !== -1) items.splice(index, 1);
		});
		return (_ctx, _push, _parent, _attrs) => {};
	}
};
var _sfc_setup$27 = _sfc_main$27.setup;
_sfc_main$27.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../src/components/accordion/accordion-item.vue");
	return _sfc_setup$27 ? _sfc_setup$27(props, ctx) : void 0;
};
// ~icons/bi/arrow-up-circle-fill
var _hoisted_1$23 = {
	class: "bi",
	viewBox: "0 0 16 16",
	width: "1em",
	height: "1em"
};
function render$23(_ctx, _cache) {
	return openBlock(), createElementBlock("svg", _hoisted_1$23, [..._cache[0] || (_cache[0] = [createElementVNode("path", {
		fill: "currentColor",
		d: "M16 8A8 8 0 1 0 0 8a8 8 0 0 0 16 0m-7.5 3.5a.5.5 0 0 1-1 0V5.707L5.354 7.854a.5.5 0 1 1-.708-.708l3-3a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1-.708.708L8.5 5.707z"
	}, null, -1)])]);
}
var arrow_up_circle_fill_default = markRaw({
	name: "bi-arrow-up-circle-fill",
	render: render$23
});
// ../src/components/backtop/backtop.vue
var _sfc_main$26 = {
	__name: "backtop",
	__ssrInlineRender: true,
	props: {
		color: {
			type: String,
			default: "primary",
			validator(value) {
				return [
					"primary",
					"secondary",
					"success",
					"danger",
					"warning",
					"info",
					"light",
					"dark"
				].includes(value);
			}
		},
		size: {
			type: String,
			default: "md",
			validator(value) {
				return [
					"sm",
					"md",
					"lg"
				].includes(value);
			}
		}
	},
	setup(__props) {
		const props = __props;
		const visible = ref(false);
		const backtopClass = computed(() => {
			const classList = [`text-${props.color}`];
			if (props.size === "md") classList.push("display-4");
			else if (props.size === "sm") classList.push("display-6");
			else if (props.size === "lg") classList.push("display-2");
			return classList;
		});
		onMounted(() => {
			handleScroll();
			window.addEventListener("scroll", handleScroll, { passive: true });
		});
		onBeforeUnmount(() => {
			window.removeEventListener("scroll", handleScroll);
			if (animationFrameId !== null) {
				cancelAnimationFrame(animationFrameId);
				animationFrameId = null;
			}
		});
		let ticking = false;
		let animationFrameId = null;
		function handleScroll() {
			if (ticking) return;
			ticking = true;
			animationFrameId = requestAnimationFrame(() => {
				visible.value = document.documentElement.scrollTop >= 200;
				ticking = false;
				animationFrameId = null;
			});
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BiArrowUpCircleFill = arrow_up_circle_fill_default;
			ssrRenderTeleport(_push, (_push) => {
				if (visible.value) {
					_push(`<a href="#" role="button" class="bv-backtop" aria-label="返回顶部">`);
					_push(ssrRenderComponent(_component_BiArrowUpCircleFill, {
						class: backtopClass.value,
						"aria-hidden": "true"
					}, null, _parent));
					_push(`</a>`);
				} else _push(`<!---->`);
			}, "body", false, _parent);
		};
	}
};
var _sfc_setup$26 = _sfc_main$26.setup;
_sfc_main$26.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../src/components/backtop/backtop.vue");
	return _sfc_setup$26 ? _sfc_setup$26(props, ctx) : void 0;
};
// ../src/components/carousel/carousel.vue
var _sfc_main$25 = {
	__name: "carousel",
	__ssrInlineRender: true,
	props: {
		items: {
			type: Array,
			required: true
		},
		carouselClass: {
			type: String,
			default: null
		},
		interval: {
			type: Number,
			default: 5e3
		},
		keyboard: {
			type: Boolean,
			default: true
		},
		pause: {
			type: [String, Boolean],
			default: "hover"
		},
		ride: {
			type: [String, Boolean],
			default: false
		},
		touch: {
			type: Boolean,
			default: true
		},
		wrap: {
			type: Boolean,
			default: true
		},
		control: {
			type: Boolean,
			default: true
		},
		indicator: {
			type: Boolean,
			default: true
		}
	},
	setup(__props) {
		const props = __props;
		const id = useId();
		const activeIndex = ref(0);
		const transition = ref(null);
		const isHovered = ref(false);
		let cycleTimer = null;
		let transitionTimer = null;
		let animationFrame = null;
		function itemClasses(index) {
			const currentTransition = transition.value;
			if (!currentTransition) return { active: index === activeIndex.value };
			if (index === currentTransition.from) return {
				active: true,
				"carousel-item-start": currentTransition.direction === "next" && currentTransition.started,
				"carousel-item-end": currentTransition.direction === "prev" && currentTransition.started
			};
			if (index === currentTransition.to) return {
				"carousel-item-next": currentTransition.direction === "next",
				"carousel-item-prev": currentTransition.direction === "prev",
				"carousel-item-start": currentTransition.direction === "next" && currentTransition.started,
				"carousel-item-end": currentTransition.direction === "prev" && currentTransition.started
			};
			return {};
		}
		function clearCycle() {
			if (cycleTimer !== null) {
				clearTimeout(cycleTimer);
				cycleTimer = null;
			}
		}
		function clearTransition() {
			if (transitionTimer !== null) {
				clearTimeout(transitionTimer);
				transitionTimer = null;
			}
			if (animationFrame !== null) {
				cancelAnimationFrame(animationFrame);
				animationFrame = null;
			}
			transition.value = null;
		}
		function scheduleCycle() {
			clearCycle();
			if (props.ride !== "carousel" || props.interval <= 0 || props.items.length < 2 || props.pause === "hover" && isHovered.value) return;
			cycleTimer = setTimeout(() => {
				cycleTimer = null;
				if (typeof document !== "undefined" && document.hidden) {
					scheduleCycle();
					return;
				}
				next();
				if (!transition.value) scheduleCycle();
			}, props.interval);
		}
		function finishTransition() {
			if (!transition.value) return;
			const nextIndex = transition.value.to;
			clearTransition();
			activeIndex.value = nextIndex;
			scheduleCycle();
		}
		function slideTo(index, direction = index > activeIndex.value ? "next" : "prev") {
			const count = props.items.length;
			if (transition.value || count < 2 || index === activeIndex.value) return;
			if (index < 0 || index >= count) return;
			transition.value = {
				from: activeIndex.value,
				to: index,
				direction,
				started: false
			};
			clearCycle();
			nextTick(() => {
				animationFrame = requestAnimationFrame(() => {
					animationFrame = null;
					if (transition.value) transition.value.started = true;
				});
			});
			transitionTimer = setTimeout(finishTransition, 700);
		}
		function next() {
			const count = props.items.length;
			if (count < 2 || transition.value) return;
			if (!props.wrap && activeIndex.value === count - 1) return;
			slideTo((activeIndex.value + 1) % count, "next");
		}
		onMounted(scheduleCycle);
		onBeforeUnmount(() => {
			clearCycle();
			clearTransition();
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({
				id: unref(id),
				class: ["carousel slide", props.carouselClass],
				tabindex: "0"
			}, _attrs))}>`);
			if (props.indicator) {
				_push(`<div class="carousel-indicators"><!--[-->`);
				ssrRenderList(props.items, (item, index) => {
					_push(`<button type="button"${ssrRenderAttr("data-bs-target", `#${unref(id)}`)} class="${ssrRenderClass({ active: index === activeIndex.value })}"${ssrRenderAttr("aria-current", index === activeIndex.value ? "true" : void 0)}${ssrRenderAttr("aria-label", item.title || `Slide ${index + 1}`)}${ssrRenderAttr("aria-controls", unref(id))}></button>`);
				});
				_push(`<!--]--></div>`);
			} else _push(`<!---->`);
			_push(`<div class="carousel-inner"><!--[-->`);
			ssrRenderList(props.items, (item, index) => {
				var _item$title;
				_push(`<div class="${ssrRenderClass([itemClasses(index), "carousel-item"])}"${ssrRenderAttr("aria-hidden", index !== activeIndex.value)}><img${ssrRenderAttr("src", item.image)} class="d-block w-100"${ssrRenderAttr("alt", (_item$title = item.title) !== null && _item$title !== void 0 ? _item$title : "")}><div class="carousel-caption"><h5>${ssrInterpolate(item.title)}</h5><p>${ssrInterpolate(item.description)}</p></div></div>`);
			});
			_push(`<!--]--></div>`);
			if (props.control) _push(`<!--[--><button class="carousel-control-prev" type="button" aria-label="Previous"><span class="carousel-control-prev-icon" aria-hidden="true"></span><span class="visually-hidden">Previous</span></button><button class="carousel-control-next" type="button" aria-label="Next"><span class="carousel-control-next-icon" aria-hidden="true"></span><span class="visually-hidden">Next</span></button><!--]-->`);
			else _push(`<!---->`);
			_push(`</div>`);
		};
	}
};
var _sfc_setup$25 = _sfc_main$25.setup;
_sfc_main$25.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../src/components/carousel/carousel.vue");
	return _sfc_setup$25 ? _sfc_setup$25(props, ctx) : void 0;
};
// ../src/components/dropdown/dropdown.vue
var _sfc_main$24 = {
	__name: "dropdown",
	__ssrInlineRender: true,
	props: {
		toggleClass: {
			type: String,
			default: "btn btn-secondary dropdown-toggle"
		},
		menuClass: {
			type: [
				String,
				Array,
				Object
			],
			default: null
		},
		placement: {
			type: String,
			default: "bottom-start",
			validator(value) {
				return [
					"top",
					"top-start",
					"top-end",
					"right",
					"right-start",
					"right-end",
					"bottom",
					"bottom-start",
					"bottom-end",
					"left",
					"left-start",
					"left-end"
				].includes(value);
			}
		},
		offset: {
			type: Number,
			default: 4
		},
		autoClose: {
			type: [Boolean, String],
			default: true,
			validator(value) {
				return [
					true,
					false,
					"inside",
					"outside"
				].includes(value);
			}
		},
		disabled: {
			type: Boolean,
			default: false
		}
	},
	setup(__props, { expose: __expose }) {
		const isOpen = ref(false);
		const props = __props;
		const referenceRef = ref(null);
		const floatingRef = ref(null);
		const toggleId = `bv-dropdown-toggle-${useId()}`;
		const menuId = `bv-dropdown-menu-${useId()}`;
		const positionStyle = ref(createPositionStyle());
		let cleanupAutoUpdate = null;
		let positionRequest = 0;
		let pendingFocus = null;
		watch(isOpen, (open) => {
			if (open) activate();
			else deactivate();
		}, { flush: "post" });
		onMounted(() => {
			if (isOpen.value) activate();
		});
		function activate() {
			return _activate.apply(this, arguments);
		}
		function _activate() {
			_activate = _asyncToGenerator(function* () {
				positionRequest += 1;
				positionStyle.value = createPositionStyle();
				addDocumentListeners();
				yield nextTick();
				if (!isOpen.value || referenceRef.value === null || floatingRef.value === null) return;
				stopAutoUpdate();
				cleanupAutoUpdate = autoUpdate(referenceRef.value, floatingRef.value, updatePosition);
			});
			return _activate.apply(this, arguments);
		}
		function deactivate() {
			positionRequest += 1;
			removeDocumentListeners();
			stopAutoUpdate();
			pendingFocus = null;
		}
		function createPositionStyle() {
			return {
				position: "fixed",
				left: "0px",
				top: "0px",
				visibility: "hidden"
			};
		}
		function hide() {
			isOpen.value = false;
		}
		function addDocumentListeners() {
			document.addEventListener("pointerdown", handleDocumentPointerDown);
			document.addEventListener("focusin", handleDocumentFocusIn);
			document.addEventListener("keydown", handleDocumentKeydown);
		}
		function removeDocumentListeners() {
			document.removeEventListener("pointerdown", handleDocumentPointerDown);
			document.removeEventListener("focusin", handleDocumentFocusIn);
			document.removeEventListener("keydown", handleDocumentKeydown);
		}
		function stopAutoUpdate() {
			if (cleanupAutoUpdate !== null) {
				cleanupAutoUpdate();
				cleanupAutoUpdate = null;
			}
		}
		function handleDocumentPointerDown(event) {
			if (shouldCloseOutside() && !isInsideDropdown(event.target)) hide();
		}
		function handleDocumentFocusIn(event) {
			if (shouldCloseOutside() && !isInsideDropdown(event.target)) hide();
		}
		function shouldCloseOutside() {
			return props.autoClose === true || props.autoClose === "outside";
		}
		function isInsideDropdown(target) {
			return referenceRef.value !== null && referenceRef.value.contains(target) || floatingRef.value !== null && floatingRef.value.contains(target);
		}
		function handleDocumentKeydown(event) {
			if (event.key === "Escape" && isOpen.value) {
				var _referenceRef$value;
				event.preventDefault();
				hide();
				(_referenceRef$value = referenceRef.value) === null || _referenceRef$value === void 0 || _referenceRef$value.focus();
			}
		}
		function getMenuItems() {
			if (floatingRef.value === null) return [];
			return Array.from(floatingRef.value.querySelectorAll(".dropdown-item:not(.disabled):not(:disabled):not([aria-disabled=\"true\"])")).filter((item) => item.getClientRects().length > 0);
		}
		function focusMenuItem(index) {
			const items = getMenuItems();
			if (items.length === 0) return;
			items[(index + items.length) % items.length].focus();
		}
		function updatePosition() {
			const reference = referenceRef.value;
			const floating = floatingRef.value;
			if (reference === null || floating === null) return;
			const request = ++positionRequest;
			computePosition(reference, floating, {
				placement: props.placement,
				strategy: "fixed",
				middleware: [
					offset(props.offset),
					flip(),
					shift({ padding: 8 })
				]
			}).then(function() {
				var _ref = _asyncToGenerator(function* ({ x, y, strategy }) {
					if (request !== positionRequest || !isOpen.value || floating !== floatingRef.value) return;
					positionStyle.value = {
						position: strategy,
						left: "0px",
						top: "0px",
						transform: `translate(${x}px, ${y}px)`,
						visibility: "visible"
					};
					if (pendingFocus !== null) {
						const edge = pendingFocus;
						pendingFocus = null;
						yield nextTick();
						if (!isOpen.value || floating !== floatingRef.value) return;
						focusMenuItem(edge === "last" ? -1 : 0);
					}
				});
				return function(_x) {
					return _ref.apply(this, arguments);
				};
			}()).catch((error) => {
				console.error("[BvDropdown] Failed to position the dropdown menu.", error);
			});
		}
		onBeforeUnmount(() => {
			removeDocumentListeners();
			stopAutoUpdate();
			pendingFocus = null;
			positionRequest += 1;
		});
		__expose();
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[--><button${ssrRenderAttr("id", toggleId)} type="button" class="${ssrRenderClass(props.toggleClass)}"${ssrIncludeBooleanAttr(props.disabled) ? " disabled" : ""}${ssrRenderAttr("aria-expanded", isOpen.value)}${ssrRenderAttr("aria-controls", menuId)}>`);
			ssrRenderSlot(_ctx.$slots, "toggle", {}, () => {
				_push(`Dropdown`);
			}, _push, _parent);
			_push(`</button>`);
			ssrRenderTeleport(_push, (_push) => {
				_push(`<div${ssrRenderAttr("id", menuId)} class="${ssrRenderClass([props.menuClass, "dropdown-menu show"])}" style="${ssrRenderStyle([positionStyle.value, isOpen.value ? null : { display: "none" }])}"${ssrRenderAttr("aria-labelledby", toggleId)}>`);
				ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
				_push(`</div>`);
			}, "body", false, _parent);
			_push(`<!--]-->`);
		};
	}
};
var _sfc_setup$24 = _sfc_main$24.setup;
_sfc_main$24.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../src/components/dropdown/dropdown.vue");
	return _sfc_setup$24 ? _sfc_setup$24(props, ctx) : void 0;
};
// ../src/components/loading/loading.vue
var _sfc_main$23 = {
	__name: "loading",
	__ssrInlineRender: true,
	props: { loading: {
		type: Boolean,
		default: false
	} },
	setup(__props) {
		const props = __props;
		const elementRef = ref(null);
		const tabHandler = (e) => {
			if (e.key === "Tab" && elementRef.value) {
				e.preventDefault();
				elementRef.value.focus();
			}
		};
		onMounted(() => {
			if (props.loading) document.addEventListener("keydown", tabHandler);
		});
		watch(() => props.loading, (newVal) => {
			if (newVal) document.addEventListener("keydown", tabHandler);
			else document.removeEventListener("keydown", tabHandler);
		});
		onBeforeUnmount(() => {
			document.removeEventListener("keydown", tabHandler);
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({
				ref_key: "elementRef",
				ref: elementRef,
				class: "position-relative",
				tabindex: "-1"
			}, _attrs))}>`);
			ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
			if (__props.loading) _push(`<div class="bv-loading-area position-absolute top-0 start-0 w-100 h-100 text-center z-1"><div class="spinner-border text-primary" role="status" style="margin-top:2rem;"><span class="visually-hidden">Loading...</span></div></div>`);
			else _push(`<!---->`);
			_push(`</div>`);
		};
	}
};
var _sfc_setup$23 = _sfc_main$23.setup;
_sfc_main$23.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../src/components/loading/loading.vue");
	return _sfc_setup$23 ? _sfc_setup$23(props, ctx) : void 0;
};
// ../src/components/modal/modal-stack.js
var stack = [];
var modal_stack_default = {
	push(id) {
		const index = stack.indexOf(id);
		if (index !== -1) stack.splice(index, 1);
		stack.push(id);
		return stack.length;
	},
	remove(id) {
		const index = stack.indexOf(id);
		if (index !== -1) stack.splice(index, 1);
		return stack.length;
	},
	isTop(id) {
		return stack.length > 0 && stack[stack.length - 1] === id;
	},
	size() {
		return stack.length;
	},
	clear() {
		stack.length = 0;
	}
};
// ../src/components/modal/modal.vue
var _sfc_main$22 = {
	__name: "modal",
	__ssrInlineRender: true,
	props: /*@__PURE__*/ mergeModels({
		title: {
			type: String,
			default: "Modal2"
		},
		backdrop: {
			type: [String, Boolean],
			default: true
		},
		dialogClass: {
			type: String,
			default: null
		},
		destroy: {
			type: Boolean,
			default: false
		},
		draggable: {
			type: Boolean,
			default: false
		}
	}, {
		"modelValue": {
			type: Boolean,
			required: true
		},
		"modelModifiers": {}
	}),
	emits: ["update:modelValue"],
	setup(__props) {
		const props = __props;
		const instanceId = useId();
		let isOpen = false;
		const elementRef = ref(null);
		const contentRef = ref(null);
		const headerRef = ref(null);
		const visible = useModel(__props, "modelValue");
		const rendered = ref(false);
		let focusTrapInstance = null;
		let savedOverflow = null;
		let savedPaddingRight = null;
		watch(visible, (val) => {
			val ? open() : close();
		});
		function open() {
			if (isOpen) return;
			isOpen = true;
			const wasEmpty = modal_stack_default.size() === 0;
			modal_stack_default.push(instanceId);
			if (wasEmpty) {
				savedOverflow = document.body.style.overflow;
				savedPaddingRight = document.body.style.paddingRight;
				if (document.body.scrollHeight > window.innerHeight) {
					const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
					document.body.style.overflow = "hidden";
					if (scrollbarWidth > 0) document.body.style.paddingRight = `${scrollbarWidth}px`;
				}
			}
			rendered.value = true;
			nextTick(() => {
				if (focusTrapInstance === null) focusTrapInstance = createFocusTrap(elementRef.value, {
					initialFocus: elementRef.value,
					fallbackFocus: elementRef.value
				});
				focusTrapInstance.activate();
				if (props.draggable) onDraggable();
			});
			document.addEventListener("keydown", handleKeyDown);
		}
		function close() {
			if (!isOpen) return;
			isOpen = false;
			modal_stack_default.remove(instanceId);
			if (modal_stack_default.size() === 0) {
				document.body.style.overflow = savedOverflow;
				document.body.style.paddingRight = savedPaddingRight;
			}
			if (props.destroy) rendered.value = false;
			if (focusTrapInstance !== null) focusTrapInstance.deactivate();
			if (props.draggable) offDraggable();
			document.removeEventListener("keydown", handleKeyDown);
			document.removeEventListener("mousemove", handleMousemove);
			document.removeEventListener("mouseup", handleMouseup);
			if (rafId !== null) {
				cancelAnimationFrame(rafId);
				rafId = null;
			}
			if (removeWillChangeTimeout !== null) {
				clearTimeout(removeWillChangeTimeout);
				removeWillChangeTimeout = null;
			}
		}
		function handleKeyDown(event) {
			if (event.key === "Escape" && modal_stack_default.isTop(instanceId)) visible.value = false;
		}
		let currentX = 0;
		let currentY = 0;
		let initialX = 0;
		let initialY = 0;
		let xOffset = 0;
		let yOffset = 0;
		let rafId = null;
		let removeWillChangeTimeout = null;
		const onDraggable = () => {
			headerRef.value.addEventListener("mousedown", handleMousedown);
			window.addEventListener("resize", resetPosition);
		};
		const offDraggable = () => {
			if (props.destroy) resetPosition();
			else if (headerRef.value) headerRef.value.removeEventListener("mousedown", handleMousedown);
			window.removeEventListener("resize", resetPosition);
		};
		function handleMousedown(e) {
			e.preventDefault();
			if (removeWillChangeTimeout !== null) {
				clearTimeout(removeWillChangeTimeout);
				removeWillChangeTimeout = null;
			}
			contentRef.value.style.willChange = "transform";
			initialX = e.clientX - xOffset;
			initialY = e.clientY - yOffset;
			document.addEventListener("mousemove", handleMousemove);
			document.addEventListener("mouseup", handleMouseup);
		}
		function handleMousemove(e) {
			e.preventDefault();
			currentX = e.clientX - initialX;
			currentY = e.clientY - initialY;
			xOffset = currentX;
			yOffset = currentY;
			if (rafId === null) rafId = requestAnimationFrame(updatePosition);
		}
		function handleMouseup() {
			removeWillChangeTimeout = setTimeout(() => {
				if (contentRef.value) contentRef.value.style.willChange = "auto";
			}, 300);
			if (rafId !== null) {
				cancelAnimationFrame(rafId);
				rafId = null;
			}
			document.removeEventListener("mousemove", handleMousemove);
			document.removeEventListener("mouseup", handleMouseup);
		}
		function updatePosition() {
			if (contentRef.value) contentRef.value.style.transform = `translate(${currentX}px, ${currentY}px)`;
			rafId = null;
		}
		function resetPosition() {
			xOffset = 0;
			yOffset = 0;
			if (contentRef.value) contentRef.value.style.transform = "none";
		}
		let pulseAnim = null;
		function pulseContent() {
			const el = contentRef.value;
			if (!el) return;
			if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
			pulseAnim === null || pulseAnim === void 0 || pulseAnim.cancel();
			pulseAnim = el.animate([
				{ transform: "scale(1)" },
				{ transform: "scale(1.01)" },
				{ transform: "scale(1)" }
			], {
				duration: 450,
				easing: "ease-out"
			});
		}
		onMounted(() => {
			if (visible.value) open();
			if (props.backdrop === true) elementRef.value.addEventListener("click", function(event) {
				if (event.target === elementRef.value) visible.value = false;
			});
			else if (props.backdrop === "static") {
				if (!props.draggable) elementRef.value.addEventListener("click", (event) => {
					if (event.target === elementRef.value) pulseContent();
				});
			}
		});
		onBeforeUnmount(() => {
			close();
			window.removeEventListener("resize", resetPosition);
		});
		return (_ctx, _push, _parent, _attrs) => {
			ssrRenderTeleport(_push, (_push) => {
				_push(`<div class="bv-modal" tabindex="-1" role="dialog" aria-modal="true" style="${ssrRenderStyle(visible.value ? null : { display: "none" })}"><div class="${ssrRenderClass([props.dialogClass, "modal-dialog"])}">`);
				if (rendered.value) {
					_push(`<div class="modal-content"><div class="modal-header" style="${ssrRenderStyle({ cursor: props.draggable ? "move" : "auto" })}"><h2 class="modal-title fs-5">${ssrInterpolate(props.title)}</h2><button type="button" class="btn-close" aria-label="Close"></button></div><div class="modal-body">`);
					ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
					_push(`</div>`);
					if (_ctx.$slots.footer) {
						_push(`<div class="modal-footer">`);
						ssrRenderSlot(_ctx.$slots, "footer", {}, null, _push, _parent);
						_push(`</div>`);
					} else _push(`<!---->`);
					_push(`</div>`);
				} else _push(`<!---->`);
				_push(`</div></div>`);
			}, "body", false, _parent);
		};
	}
};
var _sfc_setup$22 = _sfc_main$22.setup;
_sfc_main$22.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../src/components/modal/modal.vue");
	return _sfc_setup$22 ? _sfc_setup$22(props, ctx) : void 0;
};
// ../src/components/offcanvas/offcanvas.vue
var _sfc_main$21 = {
	__name: "offcanvas",
	__ssrInlineRender: true,
	props: {
		title: {
			type: String,
			default: "Offcanvas"
		},
		backdrop: {
			type: [String, Boolean],
			default: true
		},
		offcanvasClass: {
			type: String,
			default: "offcanvas offcanvas-start"
		},
		offcanvasStyle: {
			type: String,
			default: null
		}
	},
	emits: ["offcanvas-shown"],
	setup(__props, { expose: __expose, emit: __emit }) {
		const emit = __emit;
		const id = useId();
		const props = __props;
		const elementRef = ref(null);
		const backdropRef = ref(null);
		const phase = ref("closed");
		const backdropEnabled = computed(() => props.backdrop !== false);
		let focusTrapInstance = null;
		let focusTrapActive = false;
		let transitionTimeout = null;
		let previousFocus = null;
		let bodyLocked = false;
		let savedBodyOverflow = "";
		let savedBodyPaddingRight = "";
		function lockBodyScroll() {
			if (bodyLocked) return;
			savedBodyOverflow = document.body.style.overflow;
			savedBodyPaddingRight = document.body.style.paddingRight;
			const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
			document.body.style.overflow = "hidden";
			if (scrollbarWidth > 0) {
				const currentPadding = Number.parseFloat(window.getComputedStyle(document.body).paddingRight) || 0;
				document.body.style.paddingRight = `${currentPadding + scrollbarWidth}px`;
			}
			bodyLocked = true;
		}
		function unlockBodyScroll() {
			if (!bodyLocked) return;
			bodyLocked = false;
			document.body.style.overflow = savedBodyOverflow;
			document.body.style.paddingRight = savedBodyPaddingRight;
		}
		function handleDocumentKeydown(event) {
			if (event.key === "Escape") {
				event.preventDefault();
				hide();
			}
		}
		function show() {
			if (phase.value === "open" || phase.value === "opening") return;
			if (phase.value === "closed") {
				previousFocus = document.activeElement;
				lockBodyScroll();
				document.addEventListener("keydown", handleDocumentKeydown);
			}
			phase.value = "opening";
			scheduleTransitionFallback();
			nextTick(() => {
				if (phase.value !== "opening" || elementRef.value === null) return;
				if (focusTrapInstance === null) focusTrapInstance = createFocusTrap(elementRef.value, {
					initialFocus: elementRef.value,
					fallbackFocus: elementRef.value,
					allowOutsideClick: (event) => backdropRef.value !== null && backdropRef.value.contains(event.target),
					escapeDeactivates: false,
					returnFocusOnDeactivate: false
				});
				if (!focusTrapActive) {
					focusTrapInstance.activate();
					focusTrapActive = true;
				}
			});
		}
		function hide() {
			if (phase.value === "closed" || phase.value === "closing") return;
			phase.value = "closing";
			scheduleTransitionFallback();
		}
		function toggle() {
			if (phase.value === "closed" || phase.value === "closing") show();
			else hide();
		}
		function scheduleTransitionFallback() {
			if (transitionTimeout !== null) {
				clearTimeout(transitionTimeout);
				transitionTimeout = null;
			}
			nextTick(() => {
				if (elementRef.value === null || phase.value === "closed") return;
				const duration = getTransitionDuration(elementRef.value);
				transitionTimeout = setTimeout(finishTransition, duration > 0 ? duration + 50 : 0);
			});
		}
		function getTransitionDuration(element) {
			const styles = window.getComputedStyle(element);
			const durations = styles.transitionDuration.split(",").map(parseCssTime);
			const delays = styles.transitionDelay.split(",").map(parseCssTime);
			return Math.max(0, ...durations.map((duration, index) => duration + delays[index % delays.length]));
		}
		function parseCssTime(value) {
			const time = Number.parseFloat(value) || 0;
			return value.trim().endsWith("ms") ? time : time * 1e3;
		}
		function finishTransition() {
			if (transitionTimeout !== null) {
				clearTimeout(transitionTimeout);
				transitionTimeout = null;
			}
			if (phase.value === "opening") {
				phase.value = "open";
				emit("offcanvas-shown");
			} else if (phase.value === "closing") {
				phase.value = "closed";
				releaseActiveResources(true);
			}
		}
		function releaseActiveResources(restoreFocus) {
			document.removeEventListener("keydown", handleDocumentKeydown);
			unlockBodyScroll();
			if (focusTrapActive) {
				focusTrapInstance.deactivate();
				focusTrapActive = false;
			}
			const focusTarget = previousFocus;
			previousFocus = null;
			if (restoreFocus && focusTarget && focusTarget.isConnected && typeof focusTarget.focus === "function") focusTarget.focus();
		}
		onBeforeUnmount(() => {
			if (transitionTimeout !== null) {
				clearTimeout(transitionTimeout);
				transitionTimeout = null;
			}
			releaseActiveResources(false);
		});
		__expose({
			show,
			hide,
			toggle
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[-->`);
			ssrRenderTeleport(_push, (_push) => {
				if (backdropEnabled.value && phase.value !== "closed") _push(`<div class="offcanvas-backdrop show" aria-hidden="true"></div>`);
				else _push(`<!---->`);
			}, "body", false, _parent);
			_push(`<div class="${ssrRenderClass([props.offcanvasClass, {
				show: phase.value === "open",
				showing: phase.value === "opening",
				hiding: phase.value === "closing"
			}])}" style="${ssrRenderStyle(props.offcanvasStyle)}" tabindex="-1"${ssrRenderAttr("id", unref(id))} role="dialog"${ssrRenderAttr("aria-modal", phase.value !== "closed" ? "true" : void 0)}${ssrRenderAttr("aria-labelledby", `${unref(id)}Label`)}><div class="offcanvas-header"><h5 class="offcanvas-title"${ssrRenderAttr("id", `${unref(id)}Label`)}>${ssrInterpolate(props.title)}</h5><button type="button" class="btn-close" aria-label="Close"></button></div><div class="offcanvas-body">`);
			ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
			_push(`</div></div><!--]-->`);
		};
	}
};
var _sfc_setup$21 = _sfc_main$21.setup;
_sfc_main$21.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../src/components/offcanvas/offcanvas.vue");
	return _sfc_setup$21 ? _sfc_setup$21(props, ctx) : void 0;
};
// ~icons/bi/chevron-right
var _hoisted_1$22 = {
	class: "bi",
	viewBox: "0 0 16 16",
	width: "1em",
	height: "1em"
};
function render$22(_ctx, _cache) {
	return openBlock(), createElementBlock("svg", _hoisted_1$22, [..._cache[0] || (_cache[0] = [createElementVNode("path", {
		fill: "currentColor",
		"fill-rule": "evenodd",
		d: "M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8L4.646 2.354a.5.5 0 0 1 0-.708"
	}, null, -1)])]);
}
var chevron_right_default = markRaw({
	name: "bi-chevron-right",
	render: render$22
});
// ~icons/bi/three-dots
var _hoisted_1$21 = {
	class: "bi",
	viewBox: "0 0 16 16",
	width: "1em",
	height: "1em"
};
function render$21(_ctx, _cache) {
	return openBlock(), createElementBlock("svg", _hoisted_1$21, [..._cache[0] || (_cache[0] = [createElementVNode("path", {
		fill: "currentColor",
		d: "M3 9.5a1.5 1.5 0 1 1 0-3a1.5 1.5 0 0 1 0 3m5 0a1.5 1.5 0 1 1 0-3a1.5 1.5 0 0 1 0 3m5 0a1.5 1.5 0 1 1 0-3a1.5 1.5 0 0 1 0 3"
	}, null, -1)])]);
}
var three_dots_default = markRaw({
	name: "bi-three-dots",
	render: render$21
});
// ~icons/bi/chevron-left
var _hoisted_1$20 = {
	class: "bi",
	viewBox: "0 0 16 16",
	width: "1em",
	height: "1em"
};
function render$20(_ctx, _cache) {
	return openBlock(), createElementBlock("svg", _hoisted_1$20, [..._cache[0] || (_cache[0] = [createElementVNode("path", {
		fill: "currentColor",
		"fill-rule": "evenodd",
		d: "M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0"
	}, null, -1)])]);
}
var chevron_left_default = markRaw({
	name: "bi-chevron-left",
	render: render$20
});
// ../src/components/pagination/pagination.vue
var _sfc_main$20 = {
	__name: "pagination",
	__ssrInlineRender: true,
	props: {
		mode: {
			type: String,
			default: "base",
			validator(value) {
				return [
					"simple",
					"base",
					"full"
				].includes(value);
			}
		},
		total: {
			type: Number,
			default: 0
		},
		currentPage: {
			type: Number,
			default: 1
		},
		pageSize: {
			type: Number,
			default: 20,
			validator(value) {
				return [
					10,
					20,
					50,
					100
				].includes(value);
			}
		},
		pagerCount: {
			type: Number,
			default: 5,
			validator(value) {
				return [
					5,
					7,
					9,
					11,
					13,
					15,
					17,
					19,
					21
				].includes(value);
			}
		},
		size: {
			type: String,
			default: "md",
			validator(value) {
				return [
					"sm",
					"md",
					"lg"
				].includes(value);
			}
		},
		position: {
			type: String,
			default: "start",
			validator(value) {
				return [
					"start",
					"center",
					"end"
				].includes(value);
			}
		}
	},
	emits: ["currentChange", "sizeChange"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const navClass = computed(() => {
			if (props.position === "start") return null;
			return `justify-content-${props.position}`;
		});
		const paginationClass = computed(() => {
			if (props.size === "md") return null;
			return `pagination-${props.size}`;
		});
		const totalClass = computed(() => {
			if (props.size === "md") return null;
			if (props.size === "sm") return "small";
			if (props.size === "lg") return "fs-5";
			return null;
		});
		const pageSizeClass = computed(() => {
			if (props.size === "md") return null;
			return `form-select-${props.size}`;
		});
		const pageGoClass = computed(() => {
			if (props.size === "md") return null;
			return `input-group-${props.size}`;
		});
		const pages = computed(() => {
			return Math.ceil(props.total / props.pageSize);
		});
		const validatePage = computed(() => {
			if (!Number.isInteger(props.currentPage)) throw new Error(`[Pagination] currentPage 必须为整数，当前为 ${props.currentPage}`);
			if (pages.value === 0) {
				if (props.currentPage !== 1) throw new Error(`[Pagination] 无数据时 currentPage 应为 1，当前为 ${props.currentPage}`);
				return true;
			}
			if (props.currentPage < 1 || props.currentPage > pages.value) throw new Error(`[Pagination] currentPage(${props.currentPage}) 超出范围，应为 1 ~ ${pages.value}`);
			return true;
		});
		const pagerInfo = computed(() => {
			validatePage.value;
			const halfPagerCount = (props.pagerCount - 1) / 2;
			const currentPage = props.currentPage;
			const pageCount = pages.value;
			let prevMore = false;
			let nextMore = false;
			if (pageCount > props.pagerCount) {
				if (currentPage > props.pagerCount - halfPagerCount) prevMore = true;
				if (currentPage < pageCount - halfPagerCount) nextMore = true;
			}
			const array = [];
			if (prevMore && !nextMore) {
				const startPage = pageCount - (props.pagerCount - 2);
				for (let i = startPage; i < pageCount; i++) array.push(i);
			} else if (!prevMore && nextMore) for (let i = 2; i < props.pagerCount; i++) array.push(i);
			else if (prevMore && nextMore) {
				const offset = Math.floor(props.pagerCount / 2) - 1;
				for (let i = currentPage - offset; i <= currentPage + offset; i++) if (i >= 2 && i <= pageCount - 1) array.push(i);
			} else for (let i = 2; i < pageCount; i++) array.push(i);
			return {
				pagers: array,
				showPrevMore: prevMore,
				showNextMore: nextMore
			};
		});
		const jumpPage = ref("");
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BiChevronLeft = chevron_left_default;
			const _component_BiThreeDots = three_dots_default;
			const _component_BiChevronRight = chevron_right_default;
			_push(`<nav${ssrRenderAttrs(mergeProps({
				class: ["d-flex align-items-center gap-3 flex-wrap", navClass.value],
				"aria-label": "Search results pages"
			}, _attrs))}>`);
			if (props.mode === "full") _push(`<div class="${ssrRenderClass([totalClass.value, "col-auto"])}">共 ${ssrInterpolate(props.total)} 条</div>`);
			else _push(`<!---->`);
			if (pages.value > 1) {
				_push(`<ul class="${ssrRenderClass([paginationClass.value, "pagination row-gap-3 flex-wrap mb-0"])}"><li class="${ssrRenderClass([{ disabled: props.currentPage === 1 }, "page-item"])}">`);
				if (props.currentPage === 1) {
					_push(`<span class="page-link">`);
					_push(ssrRenderComponent(_component_BiChevronLeft, null, null, _parent));
					_push(`</span>`);
				} else {
					_push(`<button type="button" class="page-link">`);
					_push(ssrRenderComponent(_component_BiChevronLeft, null, null, _parent));
					_push(`</button>`);
				}
				_push(`</li>`);
				if (props.mode === "simple") _push(`<li class="page-item"><div style="padding:var(--bs-pagination-padding-y) var(--bs-pagination-padding-x)
0.75rem;">${ssrInterpolate(props.currentPage)}/${ssrInterpolate(Math.ceil(props.total / props.pageSize))}</div></li>`);
				else _push(`<!---->`);
				if (props.mode === "base" || props.mode === "full") {
					_push(`<!--[--><li class="${ssrRenderClass([{ active: props.currentPage === 1 }, "page-item"])}">`);
					if (props.currentPage === 1) _push(`<span class="page-link" aria-current="page">1</span>`);
					else _push(`<button type="button" class="page-link">1</button>`);
					_push(`</li>`);
					if (pagerInfo.value.showPrevMore) {
						_push(`<li class="page-item disabled"><span class="page-link">`);
						_push(ssrRenderComponent(_component_BiThreeDots, null, null, _parent));
						_push(`</span></li>`);
					} else _push(`<!---->`);
					_push(`<!--[-->`);
					ssrRenderList(pagerInfo.value.pagers, (p) => {
						_push(`<li class="${ssrRenderClass([{ active: props.currentPage === p }, "page-item"])}">`);
						if (props.currentPage === p) _push(`<span class="page-link" aria-current="page">${ssrInterpolate(p)}</span>`);
						else _push(`<button type="button" class="page-link">${ssrInterpolate(p)}</button>`);
						_push(`</li>`);
					});
					_push(`<!--]-->`);
					if (pagerInfo.value.showNextMore) {
						_push(`<li class="page-item disabled"><span class="page-link">`);
						_push(ssrRenderComponent(_component_BiThreeDots, null, null, _parent));
						_push(`</span></li>`);
					} else _push(`<!---->`);
					_push(`<li class="${ssrRenderClass([{ active: props.currentPage === pages.value }, "page-item"])}">`);
					if (props.currentPage === pages.value) _push(`<span class="page-link" aria-current="page">${ssrInterpolate(pages.value)}</span>`);
					else _push(`<button type="button" class="page-link">${ssrInterpolate(pages.value)}</button>`);
					_push(`</li><!--]-->`);
				} else _push(`<!---->`);
				_push(`<li class="${ssrRenderClass([{ disabled: props.currentPage === pages.value }, "page-item"])}">`);
				if (props.currentPage === pages.value) {
					_push(`<span class="page-link">`);
					_push(ssrRenderComponent(_component_BiChevronRight, null, null, _parent));
					_push(`</span>`);
				} else {
					_push(`<button type="button" class="page-link">`);
					_push(ssrRenderComponent(_component_BiChevronRight, null, null, _parent));
					_push(`</button>`);
				}
				_push(`</li></ul>`);
			} else _push(`<!---->`);
			if (props.mode === "full") {
				_push(`<select class="${ssrRenderClass([pageSizeClass.value, "form-select"])}" style="width:8rem;"${ssrRenderAttr("value", props.pageSize)}><!--[-->`);
				ssrRenderList([
					10,
					20,
					50,
					100
				], (item) => {
					_push(`<option${ssrRenderAttr("value", item)}>${ssrInterpolate(item)}条/页</option>`);
				});
				_push(`<!--]--></select>`);
			} else _push(`<!---->`);
			if (props.mode === "full" && pages.value > props.pagerCount) _push(`<div class="${ssrRenderClass([pageGoClass.value, "input-group"])}" style="width:8rem;"><span class="input-group-text">Go</span><input class="form-control" type="number"${ssrRenderAttr("min", 1)}${ssrRenderAttr("max", pages.value)}${ssrRenderAttr("value", jumpPage.value)}></div>`);
			else _push(`<!---->`);
			_push(`</nav>`);
		};
	}
};
var _sfc_setup$20 = _sfc_main$20.setup;
_sfc_main$20.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../src/components/pagination/pagination.vue");
	return _sfc_setup$20 ? _sfc_setup$20(props, ctx) : void 0;
};
// ../src/components/popover/popover.vue
var _sfc_main$19 = {
	__name: "popover",
	__ssrInlineRender: true,
	props: {
		title: {
			type: String,
			default: ""
		},
		content: {
			type: String,
			default: ""
		},
		ariaLabel: {
			type: String,
			default: "Popover"
		},
		triggerClass: {
			type: String,
			default: "btn btn-secondary"
		},
		trigger: {
			type: String,
			default: "click",
			validator(value) {
				return value.split(/\s+/).every((trigger) => [
					"click",
					"hover",
					"focus"
				].includes(trigger));
			}
		},
		placement: {
			type: String,
			default: "top",
			validator(value) {
				return [
					"top",
					"top-start",
					"top-end",
					"right",
					"right-start",
					"right-end",
					"bottom",
					"bottom-start",
					"bottom-end",
					"left",
					"left-start",
					"left-end"
				].includes(value);
			}
		},
		offset: {
			type: Number,
			default: 8
		},
		maxWidth: {
			type: String,
			default: ""
		},
		disabled: {
			type: Boolean,
			default: false
		}
	},
	setup(__props, { expose: __expose }) {
		const props = __props;
		const isOpen = ref(false);
		const rootRef = ref(null);
		const floatingRef = ref(null);
		const arrowRef = ref(null);
		const referenceId = `bv-popover-reference-${useId()}`;
		const popoverId = `bv-popover-${useId()}`;
		const titleId = `${popoverId}-title`;
		const currentPlacement = ref(props.placement);
		const positionStyle = ref({
			position: "fixed",
			left: "0px",
			top: "0px",
			visibility: "hidden"
		});
		const arrowStyle = ref({ position: "absolute" });
		let cleanupAutoUpdate = null;
		let positionRequest = 0;
		let hoverTimeout = null;
		watch(isOpen, function() {
			var _ref = _asyncToGenerator(function* (open) {
				positionRequest += 1;
				if (!open) {
					removeDocumentListeners();
					stopAutoUpdate();
					clearHoverTimeout();
					positionStyle.value = _objectSpread2(_objectSpread2({}, positionStyle.value), {}, { visibility: "hidden" });
					return;
				}
				positionStyle.value = {
					position: "fixed",
					left: "0px",
					top: "0px",
					visibility: "hidden"
				};
				addDocumentListeners();
				yield nextTick();
				if (!isOpen.value || rootRef.value === null || floatingRef.value === null || arrowRef.value === null) return;
				stopAutoUpdate();
				cleanupAutoUpdate = autoUpdate(rootRef.value, floatingRef.value, updatePosition);
			});
			return function(_x) {
				return _ref.apply(this, arguments);
			};
		}(), { flush: "post" });
		function hasTrigger(trigger) {
			return props.trigger.split(/\s+/).includes(trigger);
		}
		function show() {
			if (!props.disabled) isOpen.value = true;
		}
		function hide() {
			isOpen.value = false;
		}
		function toggle() {
			if (props.disabled) return;
			isOpen.value = !isOpen.value;
		}
		function addDocumentListeners() {
			document.addEventListener("pointerdown", handleDocumentPointerDown);
			document.addEventListener("focusin", handleDocumentFocusIn);
			document.addEventListener("keydown", handleDocumentKeydown);
		}
		function removeDocumentListeners() {
			document.removeEventListener("pointerdown", handleDocumentPointerDown);
			document.removeEventListener("focusin", handleDocumentFocusIn);
			document.removeEventListener("keydown", handleDocumentKeydown);
		}
		function handleDocumentPointerDown(event) {
			if (!isInsidePopover(event.target)) hide();
		}
		function handleDocumentFocusIn(event) {
			if (!hasTrigger("focus")) return;
			if (!isInsidePopover(event.target)) hide();
		}
		function isInsidePopover(target) {
			return rootRef.value !== null && rootRef.value.contains(target) || floatingRef.value !== null && floatingRef.value.contains(target);
		}
		function handleDocumentKeydown(event) {
			if (event.key === "Escape" && isOpen.value) {
				event.preventDefault();
				hide();
				rootRef.value.focus();
				nextTick(() => {});
			}
		}
		function clearHoverTimeout() {
			if (hoverTimeout !== null) {
				clearTimeout(hoverTimeout);
				hoverTimeout = null;
			}
		}
		function stopAutoUpdate() {
			if (cleanupAutoUpdate !== null) {
				cleanupAutoUpdate();
				cleanupAutoUpdate = null;
			}
		}
		function updatePosition() {
			const reference = rootRef.value;
			const floating = floatingRef.value;
			const arrowElement = arrowRef.value;
			if (reference === null || floating === null || arrowElement === null) return;
			const request = ++positionRequest;
			computePosition(reference, floating, {
				placement: props.placement,
				strategy: "fixed",
				middleware: [
					offset(props.offset),
					flip(),
					shift({ padding: 8 }),
					arrow({
						element: arrowElement,
						padding: 8
					})
				]
			}).then(({ x, y, strategy, placement, middlewareData }) => {
				if (request !== positionRequest || !isOpen.value || floating !== floatingRef.value) return;
				currentPlacement.value = placement;
				positionStyle.value = {
					position: strategy,
					left: "0px",
					top: "0px",
					transform: `translate(${x}px, ${y}px)`,
					visibility: "visible"
				};
				const arrowPosition = middlewareData.arrow;
				arrowStyle.value = {
					position: "absolute",
					left: arrowPosition && arrowPosition.x !== void 0 ? `${arrowPosition.x}px` : void 0,
					top: arrowPosition && arrowPosition.y !== void 0 ? `${arrowPosition.y}px` : void 0
				};
			}).catch((error) => {
				console.error("[BvPopover] Failed to position the popover.", error);
			});
		}
		onBeforeUnmount(() => {
			removeDocumentListeners();
			stopAutoUpdate();
			clearHoverTimeout();
			positionRequest += 1;
		});
		__expose({
			show,
			hide,
			toggle
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[--><button${ssrRenderAttr("id", referenceId)} class="${ssrRenderClass([props.triggerClass])}" type="button"${ssrIncludeBooleanAttr(props.disabled) ? " disabled" : ""}${ssrRenderAttr("aria-haspopup", hasTrigger("click") || hasTrigger("focus") ? "dialog" : void 0)}${ssrRenderAttr("aria-expanded", isOpen.value)}${ssrRenderAttr("aria-controls", popoverId)}${ssrRenderAttr("aria-describedby", isOpen.value ? popoverId : void 0)}>`);
			ssrRenderSlot(_ctx.$slots, "default", {}, () => {
				_push(`Show popover`);
			}, _push, _parent);
			_push(`</button>`);
			ssrRenderTeleport(_push, (_push) => {
				if (isOpen.value) {
					_push(`<div${ssrRenderAttr("id", popoverId)} class="popover bs-popover-auto"${ssrRenderAttr("data-popper-placement", currentPlacement.value)} style="${ssrRenderStyle([positionStyle.value, { maxWidth: props.maxWidth }])}" role="dialog"${ssrRenderAttr("aria-labelledby", props.title || _ctx.$slots.title ? titleId : void 0)}${ssrRenderAttr("aria-label", props.title || _ctx.$slots.title ? void 0 : props.ariaLabel)}><div class="popover-arrow" style="${ssrRenderStyle(arrowStyle.value)}"></div>`);
					if (props.title || _ctx.$slots.title) {
						_push(`<h3${ssrRenderAttr("id", titleId)} class="popover-header">`);
						ssrRenderSlot(_ctx.$slots, "title", {}, () => {
							_push(`${ssrInterpolate(props.title)}`);
						}, _push, _parent);
						_push(`</h3>`);
					} else _push(`<!---->`);
					_push(`<div class="popover-body">`);
					ssrRenderSlot(_ctx.$slots, "content", {}, () => {
						_push(`${ssrInterpolate(props.content)}`);
					}, _push, _parent);
					_push(`</div></div>`);
				} else _push(`<!---->`);
			}, "body", false, _parent);
			_push(`<!--]-->`);
		};
	}
};
var _sfc_setup$19 = _sfc_main$19.setup;
_sfc_main$19.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../src/components/popover/popover.vue");
	return _sfc_setup$19 ? _sfc_setup$19(props, ctx) : void 0;
};
// ~icons/bi/sort-down
var _hoisted_1$19 = {
	class: "bi",
	viewBox: "0 0 16 16",
	width: "1em",
	height: "1em"
};
function render$19(_ctx, _cache) {
	return openBlock(), createElementBlock("svg", _hoisted_1$19, [..._cache[0] || (_cache[0] = [createElementVNode("path", {
		fill: "currentColor",
		d: "M3.5 2.5a.5.5 0 0 0-1 0v8.793l-1.146-1.147a.5.5 0 0 0-.708.708l2 1.999l.007.007a.497.497 0 0 0 .7-.006l2-2a.5.5 0 0 0-.707-.708L3.5 11.293zm3.5 1a.5.5 0 0 1 .5-.5h7a.5.5 0 0 1 0 1h-7a.5.5 0 0 1-.5-.5M7.5 6a.5.5 0 0 0 0 1h5a.5.5 0 0 0 0-1zm0 3a.5.5 0 0 0 0 1h3a.5.5 0 0 0 0-1zm0 3a.5.5 0 0 0 0 1h1a.5.5 0 0 0 0-1z"
	}, null, -1)])]);
}
var sort_down_default = markRaw({
	name: "bi-sort-down",
	render: render$19
});
// ~icons/bi/sort-up-alt
var _hoisted_1$18 = {
	class: "bi",
	viewBox: "0 0 16 16",
	width: "1em",
	height: "1em"
};
function render$18(_ctx, _cache) {
	return openBlock(), createElementBlock("svg", _hoisted_1$18, [..._cache[0] || (_cache[0] = [createElementVNode("path", {
		fill: "currentColor",
		d: "M3.5 13.5a.5.5 0 0 1-1 0V4.707L1.354 5.854a.5.5 0 1 1-.708-.708l2-1.999l.007-.007a.5.5 0 0 1 .7.006l2 2a.5.5 0 1 1-.707.708L3.5 4.707zm4-9.5a.5.5 0 0 1 0-1h1a.5.5 0 0 1 0 1zm0 3a.5.5 0 0 1 0-1h3a.5.5 0 0 1 0 1zm0 3a.5.5 0 0 1 0-1h5a.5.5 0 0 1 0 1zM7 12.5a.5.5 0 0 0 .5.5h7a.5.5 0 0 0 0-1h-7a.5.5 0 0 0-.5.5"
	}, null, -1)])]);
}
var sort_up_alt_default = markRaw({
	name: "bi-sort-up-alt",
	render: render$18
});
// ~icons/bi/arrow-down-up
var _hoisted_1$17 = {
	class: "bi",
	viewBox: "0 0 16 16",
	width: "1em",
	height: "1em"
};
function render$17(_ctx, _cache) {
	return openBlock(), createElementBlock("svg", _hoisted_1$17, [..._cache[0] || (_cache[0] = [createElementVNode("path", {
		fill: "currentColor",
		"fill-rule": "evenodd",
		d: "M11.5 15a.5.5 0 0 0 .5-.5V2.707l3.146 3.147a.5.5 0 0 0 .708-.708l-4-4a.5.5 0 0 0-.708 0l-4 4a.5.5 0 1 0 .708.708L11 2.707V14.5a.5.5 0 0 0 .5.5m-7-14a.5.5 0 0 1 .5.5v11.793l3.146-3.147a.5.5 0 0 1 .708.708l-4 4a.5.5 0 0 1-.708 0l-4-4a.5.5 0 0 1 .708-.708L4 13.293V1.5a.5.5 0 0 1 .5-.5"
	}, null, -1)])]);
}
var arrow_down_up_default = markRaw({
	name: "bi-arrow-down-up",
	render: render$17
});
// ../src/components/table/table-keys.js
var cols_injection_key = Symbol();
// ../src/components/table/table.vue
var _sfc_main$18 = {
	__name: "table",
	__ssrInlineRender: true,
	props: {
		data: {
			type: Array,
			default: () => []
		},
		tableClass: {
			type: String,
			default: null
		},
		theadClass: {
			type: String,
			default: null
		},
		tbodyClass: {
			type: String,
			default: null
		},
		tbodyTrClass: {
			type: Function,
			default: null
		},
		tfootClass: {
			type: String,
			default: null
		},
		tfootData: {
			type: Array,
			default: null
		},
		caption: {
			type: String,
			default: null
		}
	},
	emits: ["sort-change", "expand-change"],
	setup(__props, { expose: __expose, emit: __emit }) {
		const props = __props;
		const sortInfo = reactive({
			type: null,
			field: null,
			order: null
		});
		const items = computed(() => {
			if (sortInfo.type === null || sortInfo.type === "remote" || sortInfo.order === null) return props.data;
			else if (sortInfo.type === "local") return orderBy(props.data, [sortInfo.field], [sortInfo.order]);
			return props.data;
		});
		const cols = reactive([]);
		provide(cols_injection_key, cols);
		const checkboxField = computed(() => {
			const col = cols.find((c) => c.type === "checkbox");
			return col ? col.field : null;
		});
		const radioField = computed(() => {
			const col = cols.find((c) => c.type === "radio");
			return col ? col.field : null;
		});
		const expandField = computed(() => {
			const col = cols.find((c) => c.type === "expand");
			return col ? col.field : null;
		});
		const expandBody = computed(() => {
			const col = cols.find((c) => c.type === "expand");
			return col ? col.body : null;
		});
		const id = useId();
		const checkboxSelectedKeys = ref([]);
		const radioSelectedKey = ref(null);
		const expandKeys = ref([]);
		watch(checkboxSelectedKeys, (val) => {
			const allcheckboxEl = document.getElementById(`allcheckbox-${id}`);
			if (!allcheckboxEl) return;
			if (val.length === 0) {
				allcheckboxEl.checked = false;
				allcheckboxEl.indeterminate = false;
			} else if (val.length < props.data.length) {
				allcheckboxEl.checked = false;
				allcheckboxEl.indeterminate = true;
			} else {
				allcheckboxEl.checked = true;
				allcheckboxEl.indeterminate = false;
			}
		});
		function _tbodyTrClass(_item) {
			if (checkboxField.value !== null) {
				if (checkboxSelectedKeys.value.includes(get(_item, checkboxField.value))) return "table-active";
			}
			if (radioField.value !== null) {
				if (radioSelectedKey.value === get(_item, radioField.value)) return "table-active";
			}
			if (props.tbodyTrClass !== null) return props.tbodyTrClass(_item);
			else return null;
		}
		__expose({
			getCheckboxSelectedKeys: function() {
				return checkboxSelectedKeys.value;
			},
			setCheckboxSelectedKeys: function(val) {
				checkboxSelectedKeys.value = val;
			},
			getRadioSelectedKey: function() {
				return radioSelectedKey.value;
			},
			setRadioSelectedKey: function(val) {
				radioSelectedKey.value = val;
			}
		});
		return (_ctx, _push, _parent, _attrs) => {
			const _component_bi_arrow_down_up = arrow_down_up_default;
			const _component_bi_sort_up_alt = sort_up_alt_default;
			const _component_bi_sort_down = sort_down_default;
			const _component_BiChevronRight = chevron_right_default;
			_push(`<table${ssrRenderAttrs(mergeProps({ class: ["table", props.tableClass] }, _attrs))}>`);
			ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
			if (__props.caption) _push(`<caption>${ssrInterpolate(props.caption)}</caption>`);
			else _push(`<!---->`);
			_push(`<colgroup><!--[-->`);
			ssrRenderList(cols, (col) => {
				_push(`<col style="${ssrRenderStyle({ width: col.width })}">`);
			});
			_push(`<!--]--></colgroup><thead class="${ssrRenderClass(props.theadClass)}"><tr><!--[-->`);
			ssrRenderList(cols, (col) => {
				_push(`<th scope="col">`);
				if (col.type === null) {
					_push(`<!--[-->`);
					if (col.sortable === null) _push(`<!--[-->${ssrInterpolate(col.header)}<!--]-->`);
					else {
						_push(`<button class="p-0 border-0 bg-transparent text-nowrap" style="font-weight:inherit;">${ssrInterpolate(col.header)} `);
						if (sortInfo.field !== col.field || sortInfo.order === null) _push(ssrRenderComponent(_component_bi_arrow_down_up, null, null, _parent));
						else if (sortInfo.order === "asc") _push(ssrRenderComponent(_component_bi_sort_up_alt, { class: "text-primary" }, null, _parent));
						else if (sortInfo.order === "desc") _push(ssrRenderComponent(_component_bi_sort_down, { class: "text-primary" }, null, _parent));
						else _push(`<!---->`);
						_push(`</button>`);
					}
					_push(`<!--]-->`);
				} else if (col.type === "index" || col.type === "radio") _push(`<!--[-->${ssrInterpolate(col.header)}<!--]-->`);
				else if (col.type === "checkbox") _push(`<input${ssrRenderAttr("id", `allcheckbox-${unref(id)}`)} class="form-check-input" type="checkbox">`);
				else if (col.type === "expand") _push(`<!--[--><!--]-->`);
				else _push(`<!---->`);
				_push(`</th>`);
			});
			_push(`<!--]--></tr></thead><tbody class="${ssrRenderClass(props.tbodyClass)}"><!--[-->`);
			ssrRenderList(items.value, (item, index) => {
				_push(`<!--[--><tr class="${ssrRenderClass(_tbodyTrClass(item))}"><!--[-->`);
				ssrRenderList(cols, (col) => {
					_push(`<td>`);
					if (col.type === null && col.body === null) _push(`<!--[-->${ssrInterpolate(unref(get)(item, col.field))}<!--]-->`);
					else if (col.type === "index") _push(`<!--[-->${ssrInterpolate(index + 1)}<!--]-->`);
					else if (col.type === "checkbox") _push(`<input class="form-check-input" type="checkbox"${ssrRenderAttr("value", unref(get)(item, col.field))}${ssrRenderDynamicModel("checkbox", checkboxSelectedKeys.value, unref(get)(item, col.field))}>`);
					else if (col.type === "radio") _push(`<input class="form-check-input" type="radio"${ssrRenderAttr("value", unref(get)(item, col.field))}${ssrIncludeBooleanAttr(ssrLooseEqual(radioSelectedKey.value, unref(get)(item, col.field))) ? " checked" : ""}>`);
					else if (col.type === "expand") {
						_push(`<button type="button" class="p-0 border-0 bg-transparent">`);
						_push(ssrRenderComponent(_component_BiChevronRight, { class: ["bv-expand-icon", { "rotate-90": expandKeys.value.includes(unref(get)(item, col.field)) }] }, null, _parent));
						_push(`</button>`);
					} else ssrRenderVNode(_push, createVNode(resolveDynamicComponent(col.body), {
						item,
						index
					}, null), _parent);
					_push(`</td>`);
				});
				_push(`<!--]--></tr>`);
				if (expandField.value !== null && expandKeys.value.includes(unref(get)(item, expandField.value))) {
					_push(`<tr><td${ssrRenderAttr("colspan", cols.length)}>`);
					ssrRenderVNode(_push, createVNode(resolveDynamicComponent(expandBody.value), {
						item,
						index
					}, null), _parent);
					_push(`</td></tr>`);
				} else _push(`<!---->`);
				_push(`<!--]-->`);
			});
			_push(`<!--]--></tbody>`);
			if (props.tfootData !== null) {
				_push(`<tfoot class="${ssrRenderClass(props.tfootClass)}"><tr><!--[-->`);
				ssrRenderList(props.tfootData, (item) => {
					_push(`<td>${ssrInterpolate(item)}</td>`);
				});
				_push(`<!--]--></tr></tfoot>`);
			} else _push(`<!---->`);
			_push(`</table>`);
		};
	}
};
var _sfc_setup$18 = _sfc_main$18.setup;
_sfc_main$18.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../src/components/table/table.vue");
	return _sfc_setup$18 ? _sfc_setup$18(props, ctx) : void 0;
};
// ../src/components/table/table-col.vue
var _sfc_main$17 = {
	__name: "table-col",
	__ssrInlineRender: true,
	props: {
		header: {
			type: String,
			default: null
		},
		field: {
			type: String,
			default: null
		},
		type: {
			type: String,
			default: null,
			validator(value) {
				if (value === null) return true;
				return [
					"index",
					"checkbox",
					"radio",
					"expand"
				].includes(value);
			}
		},
		width: {
			type: String,
			default: "auto"
		},
		sortable: {
			type: String,
			default: null,
			validator(value) {
				if (value === null) return true;
				return ["local", "remote"].includes(value);
			}
		}
	},
	setup(__props) {
		const props = __props;
		const cols = inject(cols_injection_key);
		if ([
			"checkbox",
			"radio",
			"expand"
		].includes(props.type)) {
			if (!props.field) throw new Error(`[TableCol] type 为 ${props.type} 时必须提供 field`);
			if (cols.some((c) => c.type === props.type)) throw new Error(`[TableCol] 只允许一个 type 为 ${props.type} 的列`);
		}
		const slots = useSlots();
		const keyId = useId();
		const body = slots.body ? slots.body : null;
		cols.push({
			keyId,
			header: props.header,
			field: props.field,
			type: props.type,
			width: props.width,
			sortable: props.sortable,
			body
		});
		onBeforeUnmount(() => {
			const index = cols.findIndex((item) => item.keyId === keyId);
			if (index !== -1) cols.splice(index, 1);
		});
		return (_ctx, _push, _parent, _attrs) => {};
	}
};
var _sfc_setup$17 = _sfc_main$17.setup;
_sfc_main$17.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../src/components/table/table-col.vue");
	return _sfc_setup$17 ? _sfc_setup$17(props, ctx) : void 0;
};
// ../src/components/tabs/tabs-keys.js
var panes_injection_key = Symbol();
// ../src/components/tabs/tabs.vue
var _sfc_main$16 = {
	__name: "tabs",
	__ssrInlineRender: true,
	props: {
		tabsClass: {
			type: String,
			default: null
		},
		tabsStyle: {
			type: String,
			default: null
		},
		defaultActiveIndex: {
			type: Number,
			default: 0
		},
		position: {
			type: String,
			default: "top",
			validator(value) {
				return [
					"start",
					"end",
					"top",
					"bottom"
				].includes(value);
			}
		}
	},
	setup(__props) {
		const props = __props;
		const positionClass = computed(() => {
			if (props.position === "top") return "flex-column";
			else if (props.position === "bottom") return "flex-column-reverse";
			else if (props.position === "start") return "flex-row";
			else if (props.position === "end") return "flex-row-reverse";
		});
		const panes = reactive([]);
		provide(panes_injection_key, panes);
		const activeIndex = ref(props.defaultActiveIndex);
		onMounted(() => {
			const activePane = panes[activeIndex.value];
			if (activePane) activePane.lazy = false;
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: ["d-flex", positionClass.value] }, _attrs))}>`);
			ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
			_push(`<nav class="${ssrRenderClass([[props.tabsClass, { "flex-column": props.position === "start" || props.position === "end" }], "nav"])}" style="${ssrRenderStyle(props.tabsStyle)}" role="tablist"><!--[-->`);
			ssrRenderList(panes, (pane, index) => {
				_push(`<button type="button" class="${ssrRenderClass([{ active: index === activeIndex.value }, "nav-link"])}"${ssrRenderAttr("id", `${pane.keyId}-tab`)} role="tab"${ssrRenderAttr("aria-controls", pane.keyId)}${ssrRenderAttr("aria-selected", index === activeIndex.value ? "true" : "false")}${ssrIncludeBooleanAttr(pane.disabled) ? " disabled" : ""}>${ssrInterpolate(pane.label)}</button>`);
			});
			_push(`<!--]--></nav><div class="tab-content"><!--[-->`);
			ssrRenderList(panes, (pane, index) => {
				_push(`<div class="${ssrRenderClass([{ "active": index === activeIndex.value }, "tab-pane"])}"${ssrRenderAttr("id", pane.keyId)} role="tabpanel"${ssrRenderAttr("aria-labelledby", `${pane.keyId}-tab`)} tabindex="0">`);
				if (!pane.lazy) ssrRenderVNode(_push, createVNode(resolveDynamicComponent(pane.body), null, null), _parent);
				else _push(`<!---->`);
				_push(`</div>`);
			});
			_push(`<!--]--></div></div>`);
		};
	}
};
var _sfc_setup$16 = _sfc_main$16.setup;
_sfc_main$16.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../src/components/tabs/tabs.vue");
	return _sfc_setup$16 ? _sfc_setup$16(props, ctx) : void 0;
};
// ../src/components/tabs/tab-pane.vue
var _sfc_main$15 = {
	__name: "tab-pane",
	__ssrInlineRender: true,
	props: {
		label: {
			type: String,
			default: "Label"
		},
		lazy: {
			type: Boolean,
			default: false
		},
		disabled: {
			type: Boolean,
			default: false
		}
	},
	setup(__props) {
		const props = __props;
		const panes = inject(panes_injection_key);
		const slots = useSlots();
		const keyId = useId();
		const body = slots.default ? slots.default : null;
		panes.push({
			keyId,
			label: props.label,
			lazy: props.lazy,
			disabled: props.disabled,
			body
		});
		onBeforeUnmount(() => {
			const index = panes.findIndex((item) => item.keyId === keyId);
			if (index !== -1) panes.splice(index, 1);
		});
		return (_ctx, _push, _parent, _attrs) => {};
	}
};
var _sfc_setup$15 = _sfc_main$15.setup;
_sfc_main$15.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../src/components/tabs/tab-pane.vue");
	return _sfc_setup$15 ? _sfc_setup$15(props, ctx) : void 0;
};
// ~icons/bi/caret-right
var _hoisted_1$16 = {
	class: "bi",
	viewBox: "0 0 16 16",
	width: "1em",
	height: "1em"
};
function render$16(_ctx, _cache) {
	return openBlock(), createElementBlock("svg", _hoisted_1$16, [..._cache[0] || (_cache[0] = [createElementVNode("path", {
		fill: "currentColor",
		d: "M6 12.796V3.204L11.481 8zm.659.753l5.48-4.796a1 1 0 0 0 0-1.506L6.66 2.451C6.011 1.885 5 2.345 5 3.204v9.592a1 1 0 0 0 1.659.753"
	}, null, -1)])]);
}
var caret_right_default = markRaw({
	name: "bi-caret-right",
	render: render$16
});
// ../src/components/tree/tree-keys.js
var mode_key = Symbol();
var attrs_key$1 = Symbol();
var expand_level_key = Symbol();
var radio_selected_Key = Symbol();
var checkbox_selected_keys = Symbol();
var node_click_key = Symbol();
// \0plugin-vue:export-helper
var _plugin_vue_export_helper_default = (sfc, props) => {
	const target = sfc.__vccOpts || sfc;
	for (const [key, val] of props) target[key] = val;
	return target;
};
// ../src/components/tree/tree-node.vue
var _sfc_main$14 = {
	__name: "tree-node",
	__ssrInlineRender: true,
	props: {
		data: {
			type: Object,
			required: true
		},
		level: {
			type: Number,
			default: 0
		}
	},
	setup(__props) {
		const props = __props;
		const mode = inject(mode_key);
		const expandLevel = inject(expand_level_key);
		const radioSelectedKey = inject(radio_selected_Key);
		const checkboxSelectedKeys = inject(checkbox_selected_keys);
		const attrs = inject(attrs_key$1);
		inject(node_click_key);
		const isExpand = ref(props.level < expandLevel + 1);
		const isFolder = computed(() => {
			return props.data[attrs.children] && props.data[attrs.children].length;
		});
		const boxId = useId();
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BiCaretRight = caret_right_default;
			const _component_TreeNode = resolveComponent("TreeNode", true);
			_push(`<li${ssrRenderAttrs(_attrs)} data-v-4b35c204><div class="node" style="${ssrRenderStyle({ "padding-left": __props.level + "rem" })}" data-v-4b35c204>`);
			if (isFolder.value) {
				_push(`<button class="node-switcher" data-v-4b35c204>`);
				_push(ssrRenderComponent(_component_BiCaretRight, { class: ["node-switcher-icon", { "rotate-90": isExpand.value }] }, null, _parent));
				_push(`</button>`);
			} else _push(`<div class="node-placeholder" data-v-4b35c204></div>`);
			_push(`<div class="node-content" data-v-4b35c204>`);
			if (unref(mode) === "base") _push(`<button type="button" class="node-content_link focus-ring" data-v-4b35c204>${ssrInterpolate(props.data[unref(attrs).label])}</button>`);
			else if (unref(mode) === "checkbox") _push(`<div class="p-1" data-v-4b35c204><input class="form-check-input" type="checkbox"${ssrRenderAttr("value", __props.data[unref(attrs).key])}${ssrRenderAttr("id", unref(boxId))}${ssrRenderDynamicModel("checkbox", unref(checkboxSelectedKeys), __props.data[unref(attrs).key])} data-v-4b35c204><label class="form-check-label px-2"${ssrRenderAttr("for", unref(boxId))} data-v-4b35c204>${ssrInterpolate(props.data[unref(attrs).label])}</label></div>`);
			else if (unref(mode) === "radio") _push(`<div class="p-1" data-v-4b35c204><input class="form-check-input" type="radio"${ssrRenderAttr("value", props.data[unref(attrs).key])}${ssrRenderAttr("id", unref(boxId))}${ssrIncludeBooleanAttr(ssrLooseEqual(unref(radioSelectedKey), props.data[unref(attrs).key])) ? " checked" : ""} data-v-4b35c204><label class="form-check-label px-2"${ssrRenderAttr("for", unref(boxId))} data-v-4b35c204>${ssrInterpolate(props.data[unref(attrs).label])}</label></div>`);
			else _push(`<!---->`);
			_push(`</div></div>`);
			if (isFolder.value) {
				_push(`<ul class="list-unstyled" style="${ssrRenderStyle(isExpand.value ? null : { display: "none" })}" data-v-4b35c204><!--[-->`);
				ssrRenderList(__props.data[unref(attrs).children], (data1) => {
					_push(ssrRenderComponent(_component_TreeNode, {
						data: data1,
						level: props.level + 1,
						key: data1[unref(attrs).key]
					}, null, _parent));
				});
				_push(`<!--]--></ul>`);
			} else _push(`<!---->`);
			_push(`</li>`);
		};
	}
};
var _sfc_setup$14 = _sfc_main$14.setup;
_sfc_main$14.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../src/components/tree/tree-node.vue");
	return _sfc_setup$14 ? _sfc_setup$14(props, ctx) : void 0;
};
var tree_node_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$14, [["__scopeId", "data-v-4b35c204"]]);
// ../src/components/tree/tree.vue
var _sfc_main$13 = {
	__name: "tree",
	__ssrInlineRender: true,
	props: {
		data: {
			type: Object,
			required: true
		},
		mode: {
			type: String,
			default: "base",
			validator(value) {
				return [
					"base",
					"checkbox",
					"radio"
				].includes(value);
			}
		},
		expandLevel: {
			type: Number,
			default: 0
		},
		attrKey: {
			type: String,
			required: true
		},
		attrLabel: {
			type: String,
			required: true
		},
		attrChildren: {
			type: String,
			required: true
		}
	},
	emits: [
		"node-click",
		"radio-change",
		"checkbox-change"
	],
	setup(__props, { expose: __expose, emit: __emit }) {
		const emit = __emit;
		const props = __props;
		provide(mode_key, props.mode);
		provide(expand_level_key, props.expandLevel);
		const radioSelectedKey = ref(null);
		provide(radio_selected_Key, radioSelectedKey);
		const checkboxSelectedKeys = ref([]);
		provide(checkbox_selected_keys, checkboxSelectedKeys);
		provide(attrs_key$1, {
			key: props.attrKey,
			label: props.attrLabel,
			children: props.attrChildren
		});
		provide(node_click_key, handleNodeClick);
		function handleNodeClick(key) {
			emit("node-click", key);
		}
		watch(radioSelectedKey, (newKey) => {
			emit("radio-change", newKey);
		});
		watch(checkboxSelectedKeys, (newKeys) => {
			emit("checkbox-change", newKeys);
		});
		__expose({
			getCheckboxSelectedKeys: function() {
				return checkboxSelectedKeys.value;
			},
			setCheckboxSelectedKeys: function(val) {
				checkboxSelectedKeys.value = val;
			},
			getRadioSelectedKey: function() {
				return radioSelectedKey.value;
			},
			setRadioSelectedKey: function(val) {
				radioSelectedKey.value = val;
			}
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<ul${ssrRenderAttrs(mergeProps({ class: "list-unstyled" }, _attrs))}>`);
			_push(ssrRenderComponent(tree_node_default, { data: props.data }, null, _parent));
			_push(`</ul>`);
		};
	}
};
var _sfc_setup$13 = _sfc_main$13.setup;
_sfc_main$13.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../src/components/tree/tree.vue");
	return _sfc_setup$13 ? _sfc_setup$13(props, ctx) : void 0;
};
// ../src/components/treetable/treetable-keys.js
var cols_key = Symbol();
var attrs_key = Symbol();
var expand_keys = Symbol();
// ../src/components/treetable/treetable-node.vue
var _sfc_main$12 = {
	__name: "treetable-node",
	__ssrInlineRender: true,
	props: {
		data: {
			type: Object,
			required: true
		},
		level: {
			type: Number,
			default: 0
		}
	},
	setup(__props) {
		const props = __props;
		const cols = inject(cols_key);
		const attrs = inject(attrs_key);
		const expandKeys = inject(expand_keys);
		const key = props.data[attrs.key];
		const isExpand = computed(() => {
			return expandKeys[key] === true;
		});
		const isFolder = computed(() => {
			return props.data[attrs.children] && props.data[attrs.children].length;
		});
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BiCaretRight = caret_right_default;
			const _component_TreetableNode = resolveComponent("TreetableNode", true);
			_push(`<!--[--><tr data-v-708ce2a2><!--[-->`);
			ssrRenderList(unref(cols), (col) => {
				_push(`<!--[-->`);
				if (col.tree) {
					_push(`<td data-v-708ce2a2><div class="node" style="${ssrRenderStyle({ "padding-left": __props.level + "rem" })}" data-v-708ce2a2>`);
					if (isFolder.value) {
						_push(`<button type="button" class="node-switcher" data-v-708ce2a2>`);
						_push(ssrRenderComponent(_component_BiCaretRight, { class: ["node-switcher-icon", { "rotate-90": isExpand.value }] }, null, _parent));
						_push(`</button>`);
					} else _push(`<div class="node-placeholder" data-v-708ce2a2></div>`);
					_push(`<div class="node-content" data-v-708ce2a2>`);
					if (col.body === null) _push(`<!--[-->${ssrInterpolate(unref(get)(props.data, col.field))}<!--]-->`);
					else ssrRenderVNode(_push, createVNode(resolveDynamicComponent(col.body), { item: props.data }, null), _parent);
					_push(`</div></div></td>`);
				} else {
					_push(`<td data-v-708ce2a2>`);
					if (col.body === null) _push(`<!--[-->${ssrInterpolate(unref(get)(props.data, col.field))}<!--]-->`);
					else ssrRenderVNode(_push, createVNode(resolveDynamicComponent(col.body), { item: props.data }, null), _parent);
					_push(`</td>`);
				}
				_push(`<!--]-->`);
			});
			_push(`<!--]--></tr>`);
			if (isExpand.value && isFolder.value) {
				_push(`<!--[-->`);
				ssrRenderList(props.data[unref(attrs).children], (data1) => {
					_push(ssrRenderComponent(_component_TreetableNode, {
						data: data1,
						level: props.level + 1,
						key: data1[unref(attrs).key]
					}, null, _parent));
				});
				_push(`<!--]-->`);
			} else _push(`<!---->`);
			_push(`<!--]-->`);
		};
	}
};
var _sfc_setup$12 = _sfc_main$12.setup;
_sfc_main$12.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../src/components/treetable/treetable-node.vue");
	return _sfc_setup$12 ? _sfc_setup$12(props, ctx) : void 0;
};
var treetable_node_default = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$12, [["__scopeId", "data-v-708ce2a2"]]);
// ../src/components/treetable/treetable.vue
var _sfc_main$11 = {
	__name: "treetable",
	__ssrInlineRender: true,
	props: {
		data: {
			type: Object,
			required: true
		},
		tableClass: {
			type: String,
			default: null
		},
		theadClass: {
			type: String,
			default: null
		},
		tbodyClass: {
			type: String,
			default: null
		},
		tfootClass: {
			type: String,
			default: null
		},
		tfootData: {
			type: Array,
			default: null
		},
		caption: {
			type: String,
			default: null
		},
		attrKey: {
			type: String,
			required: true
		},
		attrChildren: {
			type: String,
			required: true
		}
	},
	setup(__props) {
		const props = __props;
		const cols = reactive([]);
		provide(cols_key, cols);
		provide(attrs_key, reactive({
			key: props.attrKey,
			children: props.attrChildren
		}));
		const expandKeys = reactive({});
		expandKeys[props.data[props.attrKey]] = true;
		provide(expand_keys, expandKeys);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<table${ssrRenderAttrs(mergeProps({ class: ["table", props.tableClass] }, _attrs))}>`);
			if (props.caption) _push(`<caption>${ssrInterpolate(props.caption)}</caption>`);
			else _push(`<!---->`);
			ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
			_push(`<colgroup><!--[-->`);
			ssrRenderList(cols, (col) => {
				_push(`<col style="${ssrRenderStyle({ width: col.width })}">`);
			});
			_push(`<!--]--></colgroup><thead class="${ssrRenderClass(props.theadClass)}"><tr><!--[-->`);
			ssrRenderList(cols, (col) => {
				_push(`<th scope="col">${ssrInterpolate(col.header)}</th>`);
			});
			_push(`<!--]--></tr></thead><tbody class="${ssrRenderClass(props.tbodyClass)}">`);
			_push(ssrRenderComponent(treetable_node_default, { data: __props.data }, null, _parent));
			_push(`</tbody>`);
			if (props.tfootData !== null) {
				_push(`<tfoot class="${ssrRenderClass(props.tfootClass)}"><tr><!--[-->`);
				ssrRenderList(props.tfootData, (item) => {
					_push(`<td>${ssrInterpolate(item)}</td>`);
				});
				_push(`<!--]--></tr></tfoot>`);
			} else _push(`<!---->`);
			_push(`</table>`);
		};
	}
};
var _sfc_setup$11 = _sfc_main$11.setup;
_sfc_main$11.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../src/components/treetable/treetable.vue");
	return _sfc_setup$11 ? _sfc_setup$11(props, ctx) : void 0;
};
// ../src/components/treetable/treetable-col.vue
var _sfc_main$10 = {
	__name: "treetable-col",
	__ssrInlineRender: true,
	props: {
		header: {
			type: String,
			default: null
		},
		field: {
			type: String,
			default: null
		},
		width: {
			type: String,
			default: "auto"
		},
		tree: {
			type: Boolean,
			default: false
		}
	},
	setup(__props) {
		const props = __props;
		const cols = inject(cols_key);
		const slots = useSlots();
		const keyId = useId();
		const body = slots.body ? slots.body : null;
		cols.push({
			keyId,
			header: props.header,
			field: props.field,
			width: props.width,
			tree: props.tree,
			body
		});
		onBeforeUnmount(() => {
			const index = cols.findIndex((item) => item.keyId === keyId);
			if (index !== -1) cols.splice(index, 1);
		});
		return (_ctx, _push, _parent, _attrs) => {};
	}
};
var _sfc_setup$10 = _sfc_main$10.setup;
_sfc_main$10.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../src/components/treetable/treetable-col.vue");
	return _sfc_setup$10 ? _sfc_setup$10(props, ctx) : void 0;
};
// ../src/components/tooltip/tooltip.vue
var _sfc_main$9 = {
	__name: "tooltip",
	__ssrInlineRender: true,
	props: {
		content: {
			type: String,
			default: ""
		},
		trigger: {
			type: String,
			default: "hover focus",
			validator(value) {
				return value.split(/\s+/).every((trigger) => ["hover", "focus"].includes(trigger));
			}
		},
		placement: {
			type: String,
			default: "top",
			validator(value) {
				return [
					"top",
					"top-start",
					"top-end",
					"right",
					"right-start",
					"right-end",
					"bottom",
					"bottom-start",
					"bottom-end",
					"left",
					"left-start",
					"left-end"
				].includes(value);
			}
		},
		offset: {
			type: Number,
			default: 8
		},
		maxWidth: {
			type: [Number, String],
			default: "var(--bs-tooltip-max-width, 200px)"
		}
	},
	setup(__props, { expose: __expose }) {
		const props = __props;
		const isOpen = ref(false);
		const rootRef = ref(null);
		const floatingRef = ref(null);
		const arrowRef = ref(null);
		const referenceId = `bv-tooltip-reference-${useId()}`;
		const tooltipId = `bv-tooltip-${useId()}`;
		const currentPlacement = ref(props.placement);
		const positionStyle = ref({
			position: "absolute",
			left: "0px",
			top: "0px",
			visibility: "hidden"
		});
		const arrowStyle = ref({ position: "absolute" });
		let cleanupAutoUpdate = null;
		let positionRequest = 0;
		let hoverTimeout = null;
		watch(isOpen, (open) => {
			if (open) startTooltip();
			else stopTooltip();
		}, { flush: "post" });
		onMounted(() => {
			if (isOpen.value) startTooltip();
		});
		function show() {
			isOpen.value = true;
		}
		function hide() {
			isOpen.value = false;
		}
		function toggle() {
			isOpen.value = !isOpen.value;
		}
		function startTooltip() {
			positionRequest += 1;
			positionStyle.value = {
				position: "absolute",
				left: "0px",
				top: "0px",
				visibility: "hidden"
			};
			addDocumentListeners();
			nextTick(() => {
				if (!isOpen.value || rootRef.value === null || floatingRef.value === null || arrowRef.value === null) return;
				stopAutoUpdate();
				cleanupAutoUpdate = autoUpdate(rootRef.value, floatingRef.value, updatePosition);
			});
		}
		function stopTooltip() {
			positionRequest += 1;
			removeDocumentListeners();
			stopAutoUpdate();
			clearHoverTimeout();
			positionStyle.value = _objectSpread2(_objectSpread2({}, positionStyle.value), {}, { visibility: "hidden" });
		}
		function addDocumentListeners() {
			document.addEventListener("pointerdown", handleDocumentPointerDown);
			document.addEventListener("focusin", handleDocumentFocusIn);
		}
		function removeDocumentListeners() {
			document.removeEventListener("pointerdown", handleDocumentPointerDown);
			document.removeEventListener("focusin", handleDocumentFocusIn);
		}
		function handleDocumentPointerDown(event) {
			if (rootRef.value !== null && !rootRef.value.contains(event.target)) hide();
		}
		function handleDocumentFocusIn(event) {
			if (rootRef.value !== null && !rootRef.value.contains(event.target)) hide();
		}
		function clearHoverTimeout() {
			if (hoverTimeout !== null) {
				clearTimeout(hoverTimeout);
				hoverTimeout = null;
			}
		}
		function stopAutoUpdate() {
			if (cleanupAutoUpdate !== null) {
				cleanupAutoUpdate();
				cleanupAutoUpdate = null;
			}
		}
		function updatePosition() {
			const reference = rootRef.value;
			const floating = floatingRef.value;
			const arrowElement = arrowRef.value;
			if (reference === null || floating === null || arrowElement === null) return;
			const request = ++positionRequest;
			computePosition(reference, floating, {
				placement: props.placement,
				strategy: "absolute",
				middleware: [
					offset(props.offset),
					flip(),
					shift({ padding: 8 }),
					arrow({
						element: arrowElement,
						padding: 8
					})
				]
			}).then(({ x, y, strategy, placement, middlewareData }) => {
				if (request !== positionRequest || !isOpen.value || floating !== floatingRef.value) return;
				currentPlacement.value = placement;
				positionStyle.value = {
					position: strategy,
					left: "0px",
					top: "0px",
					transform: `translate(${x}px, ${y}px)`,
					visibility: "visible"
				};
				const arrowPosition = middlewareData.arrow;
				arrowStyle.value = {
					position: "absolute",
					left: arrowPosition && arrowPosition.x !== void 0 ? `${arrowPosition.x}px` : void 0,
					top: arrowPosition && arrowPosition.y !== void 0 ? `${arrowPosition.y}px` : void 0
				};
			}).catch((error) => {
				console.error("[BvTooltip] Failed to position the tooltip.", error);
			});
		}
		onBeforeUnmount(() => {
			positionRequest += 1;
			removeDocumentListeners();
			stopAutoUpdate();
			clearHoverTimeout();
		});
		__expose({
			show,
			hide,
			toggle
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({
				ref_key: "rootRef",
				ref: rootRef,
				id: referenceId,
				class: "d-inline-block position-relative",
				"aria-describedby": isOpen.value ? tooltipId : void 0,
				tabindex: "0"
			}, _attrs))}>`);
			ssrRenderSlot(_ctx.$slots, "default", {}, () => {
				_push(`Show tooltip`);
			}, _push, _parent);
			if (isOpen.value) {
				_push(`<div${ssrRenderAttr("id", tooltipId)} class="tooltip bs-tooltip-auto show"${ssrRenderAttr("data-popper-placement", currentPlacement.value)} style="${ssrRenderStyle([positionStyle.value, {
					width: "max-content",
					maxWidth: props.maxWidth
				}])}" role="tooltip"><div class="tooltip-arrow" style="${ssrRenderStyle(arrowStyle.value)}"></div><div class="tooltip-inner">`);
				ssrRenderSlot(_ctx.$slots, "content", {}, () => {
					_push(`${ssrInterpolate(props.content)}`);
				}, _push, _parent);
				_push(`</div></div>`);
			} else _push(`<!---->`);
			_push(`</div>`);
		};
	}
};
var _sfc_setup$9 = _sfc_main$9.setup;
_sfc_main$9.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../src/components/tooltip/tooltip.vue");
	return _sfc_setup$9 ? _sfc_setup$9(props, ctx) : void 0;
};
// ~icons/bi/plus-lg
var _hoisted_1$15 = {
	class: "bi",
	viewBox: "0 0 16 16",
	width: "1em",
	height: "1em"
};
function render$15(_ctx, _cache) {
	return openBlock(), createElementBlock("svg", _hoisted_1$15, [..._cache[0] || (_cache[0] = [createElementVNode("path", {
		fill: "currentColor",
		"fill-rule": "evenodd",
		d: "M8 2a.5.5 0 0 1 .5.5v5h5a.5.5 0 0 1 0 1h-5v5a.5.5 0 0 1-1 0v-5h-5a.5.5 0 0 1 0-1h5v-5A.5.5 0 0 1 8 2"
	}, null, -1)])]);
}
var plus_lg_default = markRaw({
	name: "bi-plus-lg",
	render: render$15
});
// ~icons/bi/trash
var _hoisted_1$14 = {
	class: "bi",
	viewBox: "0 0 16 16",
	width: "1em",
	height: "1em"
};
function render$14(_ctx, _cache) {
	return openBlock(), createElementBlock("svg", _hoisted_1$14, [..._cache[0] || (_cache[0] = [createElementVNode("g", { fill: "currentColor" }, [createElementVNode("path", { d: "M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5m3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0z" }), createElementVNode("path", { d: "M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1zM4.118 4L4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4zM2.5 3h11V2h-11z" })], -1)])]);
}
var trash_default = markRaw({
	name: "bi-trash",
	render: render$14
});
// ../src/components/uploader/image-one-uploader.vue
var _sfc_main$8 = {
	__name: "image-one-uploader",
	__ssrInlineRender: true,
	props: {
		imgUrl: {
			type: String,
			default: null
		},
		width: {
			type: String,
			default: "160px"
		},
		height: {
			type: String,
			default: "160px"
		},
		disabled: {
			type: Boolean,
			default: false
		}
	},
	emits: [
		"file-change",
		"file-remove",
		"file-preview"
	],
	setup(__props, { emit: __emit }) {
		const props = __props;
		ref(null);
		return (_ctx, _push, _parent, _attrs) => {
			const _component_bi_trash = trash_default;
			const _component_bi_plus_lg = plus_lg_default;
			_push(`<!--[--><div class="bv-image-uploader-one">`);
			if (props.imgUrl) {
				_push(`<div class="position-relative" style="${ssrRenderStyle({
					width: props.width,
					height: props.height
				})}"><button type="button" class="d-block w-100 h-100 p-0 border-0"><img class="d-block border object-fit-cover rounded w-100 h-100"${ssrRenderAttr("src", __props.imgUrl)}></button><div class="position-absolute top-0 end-0 z-1 p-2"><button type="button"${ssrIncludeBooleanAttr(props.disabled) ? " disabled" : ""} class="btn btn-secondary" style="--bs-btn-padding-x:0.5rem;--bs-btn-padding-y:0.5rem;--bs-btn-line-height:1;--bs-btn-border-radius:50%;">`);
				_push(ssrRenderComponent(_component_bi_trash, null, null, _parent));
				_push(`</button></div></div>`);
			} else {
				_push(`<button type="button"${ssrIncludeBooleanAttr(props.disabled) ? " disabled" : ""} class="bv-btn-image-uploader-one" style="${ssrRenderStyle({
					width: props.width,
					height: props.height
				})}">`);
				_push(ssrRenderComponent(_component_bi_plus_lg, { class: "fs-3" }, null, _parent));
				_push(`</button>`);
			}
			_push(`<input type="file" name="file" style="display:none;" accept="image/*"></div>`);
			if (_ctx.$slots.tip) ssrRenderSlot(_ctx.$slots, "tip", {}, null, _push, _parent);
			else _push(`<!---->`);
			_push(`<!--]-->`);
		};
	}
};
var _sfc_setup$8 = _sfc_main$8.setup;
_sfc_main$8.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../src/components/uploader/image-one-uploader.vue");
	return _sfc_setup$8 ? _sfc_setup$8(props, ctx) : void 0;
};
// ~icons/bi/arrows-move
var _hoisted_1$13 = {
	class: "bi",
	viewBox: "0 0 16 16",
	width: "1em",
	height: "1em"
};
function render$13(_ctx, _cache) {
	return openBlock(), createElementBlock("svg", _hoisted_1$13, [..._cache[0] || (_cache[0] = [createElementVNode("path", {
		fill: "currentColor",
		"fill-rule": "evenodd",
		d: "M7.646.146a.5.5 0 0 1 .708 0l2 2a.5.5 0 0 1-.708.708L8.5 1.707V5.5a.5.5 0 0 1-1 0V1.707L6.354 2.854a.5.5 0 1 1-.708-.708zM8 10a.5.5 0 0 1 .5.5v3.793l1.146-1.147a.5.5 0 0 1 .708.708l-2 2a.5.5 0 0 1-.708 0l-2-2a.5.5 0 0 1 .708-.708L7.5 14.293V10.5A.5.5 0 0 1 8 10M.146 8.354a.5.5 0 0 1 0-.708l2-2a.5.5 0 1 1 .708.708L1.707 7.5H5.5a.5.5 0 0 1 0 1H1.707l1.147 1.146a.5.5 0 0 1-.708.708zM10 8a.5.5 0 0 1 .5-.5h3.793l-1.147-1.146a.5.5 0 0 1 .708-.708l2 2a.5.5 0 0 1 0 .708l-2 2a.5.5 0 0 1-.708-.708L14.293 8.5H10.5A.5.5 0 0 1 10 8"
	}, null, -1)])]);
}
var arrows_move_default = markRaw({
	name: "bi-arrows-move",
	render: render$13
});
// ../src/components/uploader/image-many-uploader.vue
var _sfc_main$7 = {
	__name: "image-many-uploader",
	__ssrInlineRender: true,
	props: /*@__PURE__*/ mergeModels({
		width: {
			type: String,
			default: "160px"
		},
		height: {
			type: String,
			default: "160px"
		},
		disabled: {
			type: Boolean,
			default: false
		},
		sortable: {
			type: Boolean,
			default: false
		}
	}, {
		"imgUrls": {
			type: Array,
			default: () => []
		},
		"imgUrlsModifiers": {}
	}),
	emits: /*@__PURE__*/ mergeModels([
		"file-change",
		"file-remove",
		"file-preview"
	], ["update:imgUrls"]),
	setup(__props, { emit: __emit }) {
		const imgUrls = useModel(__props, "imgUrls");
		const props = __props;
		ref(null);
		return (_ctx, _push, _parent, _attrs) => {
			const _component_bi_arrows_move = arrows_move_default;
			const _component_bi_trash = trash_default;
			const _component_bi_plus_lg = plus_lg_default;
			_push(`<!--[--><div class="bv-image-uploader-many"><!--[-->`);
			ssrRenderList(imgUrls.value, (imgUrl, index) => {
				_push(`<div class="position-relative" style="${ssrRenderStyle({
					width: props.width,
					height: props.height
				})}" draggable="false"><button type="button" class="d-block w-100 h-100 p-0 border-0" draggable="false"><img draggable="false" class="d-block border object-fit-cover rounded w-100 h-100"${ssrRenderAttr("src", imgUrl)}></button><div class="position-absolute top-0 start-0 end-0 z-1 d-flex p-2">`);
				if (props.sortable) {
					_push(`<button type="button"${ssrIncludeBooleanAttr(props.disabled) ? " disabled" : ""} class="btn btn-secondary d-none d-lg-block" style="--bs-btn-padding-x:0.5rem;--bs-btn-padding-y:0.5rem;--bs-btn-line-height:1;--bs-btn-border-radius:50%;cursor:move;">`);
					_push(ssrRenderComponent(_component_bi_arrows_move, null, null, _parent));
					_push(`</button>`);
				} else _push(`<!---->`);
				_push(`<button type="button"${ssrIncludeBooleanAttr(props.disabled) ? " disabled" : ""} class="btn btn-secondary ms-auto" style="--bs-btn-padding-x:0.5rem;--bs-btn-padding-y:0.5rem;--bs-btn-line-height:1;--bs-btn-border-radius:50%;">`);
				_push(ssrRenderComponent(_component_bi_trash, null, null, _parent));
				_push(`</button></div></div>`);
			});
			_push(`<!--]--><button type="button"${ssrIncludeBooleanAttr(props.disabled) ? " disabled" : ""} class="bv-btn-image-uploader-many" style="${ssrRenderStyle({
				width: props.width,
				height: props.height
			})}">`);
			_push(ssrRenderComponent(_component_bi_plus_lg, { class: "fs-3" }, null, _parent));
			_push(`</button><input type="file" multiple name="file" style="display:none;" accept="image/*"></div>`);
			if (_ctx.$slots.tip) ssrRenderSlot(_ctx.$slots, "tip", {}, null, _push, _parent);
			else _push(`<!---->`);
			_push(`<!--]-->`);
		};
	}
};
var _sfc_setup$7 = _sfc_main$7.setup;
_sfc_main$7.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../src/components/uploader/image-many-uploader.vue");
	return _sfc_setup$7 ? _sfc_setup$7(props, ctx) : void 0;
};
// ~icons/bi/x-lg
var _hoisted_1$12 = {
	class: "bi",
	viewBox: "0 0 16 16",
	width: "1em",
	height: "1em"
};
function render$12(_ctx, _cache) {
	return openBlock(), createElementBlock("svg", _hoisted_1$12, [..._cache[0] || (_cache[0] = [createElementVNode("path", {
		fill: "currentColor",
		d: "M2.146 2.854a.5.5 0 1 1 .708-.708L8 7.293l5.146-5.147a.5.5 0 0 1 .708.708L8.707 8l5.147 5.146a.5.5 0 0 1-.708.708L8 8.707l-5.146 5.147a.5.5 0 0 1-.708-.708L7.293 8z"
	}, null, -1)])]);
}
var x_lg_default = markRaw({
	name: "bi-x-lg",
	render: render$12
});
// ~icons/bi/eye
var _hoisted_1$11 = {
	class: "bi",
	viewBox: "0 0 16 16",
	width: "1em",
	height: "1em"
};
function render$11(_ctx, _cache) {
	return openBlock(), createElementBlock("svg", _hoisted_1$11, [..._cache[0] || (_cache[0] = [createElementVNode("g", { fill: "currentColor" }, [createElementVNode("path", { d: "M16 8s-3-5.5-8-5.5S0 8 0 8s3 5.5 8 5.5S16 8 16 8M1.173 8a13 13 0 0 1 1.66-2.043C4.12 4.668 5.88 3.5 8 3.5s3.879 1.168 5.168 2.457A13 13 0 0 1 14.828 8q-.086.13-.195.288c-.335.48-.83 1.12-1.465 1.755C11.879 11.332 10.119 12.5 8 12.5s-3.879-1.168-5.168-2.457A13 13 0 0 1 1.172 8z" }), createElementVNode("path", { d: "M8 5.5a2.5 2.5 0 1 0 0 5a2.5 2.5 0 0 0 0-5M4.5 8a3.5 3.5 0 1 1 7 0a3.5 3.5 0 0 1-7 0" })], -1)])]);
}
var eye_default = markRaw({
	name: "bi-eye",
	render: render$11
});
// ../src/components/uploader/file-uploader.vue
var _sfc_main$6 = {
	__name: "file-uploader",
	__ssrInlineRender: true,
	props: {
		fileList: {
			type: Array,
			default: () => []
		},
		multiple: {
			type: Boolean,
			default: false
		}
	},
	emits: [
		"file-change",
		"file-remove",
		"file-preview"
	],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const elementRef = shallowRef(null);
		const fileRef = shallowRef(null);
		onMounted(() => {
			elementRef.value.children[0].addEventListener("click", function() {
				fileRef.value.click();
			});
		});
		/**
		* 格式化文件大小
		* @param {number} bytes - 文件大小的字节数
		* @param {number} [decimals=2] - 保留的小数位数，默认为 2
		* @returns {string} 格式化后的文件大小
		*/
		function formatFileSize(bytes, decimals = 2) {
			if (bytes === 0) return "0 Bytes";
			const k = 1024;
			const sizes = [
				"Bytes",
				"KB",
				"MB",
				"GB",
				"TB",
				"PB",
				"EB",
				"ZB",
				"YB"
			];
			const i = Math.floor(Math.log(bytes) / Math.log(k));
			return `${parseFloat((bytes / Math.pow(k, i)).toFixed(decimals))} ${sizes[i]}`;
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_bi_eye = eye_default;
			const _component_bi_x_lg = x_lg_default;
			_push(`<div${ssrRenderAttrs(mergeProps({
				ref_key: "elementRef",
				ref: elementRef
			}, _attrs))}>`);
			ssrRenderSlot(_ctx.$slots, "trigger", {}, null, _push, _parent);
			if (_ctx.$slots.tip) ssrRenderSlot(_ctx.$slots, "tip", {}, null, _push, _parent);
			else _push(`<!---->`);
			if (props.fileList.length > 0) {
				_push(`<ul class="list-unstyled mb-0"><!--[-->`);
				ssrRenderList(props.fileList, (file, index) => {
					_push(`<li class="d-flex align-items-center border-bottom py-2"><span class="me-3">${ssrInterpolate(index + 1)}. ${ssrInterpolate(file.name)}</span><small class="text-body-secondary me-3 d-none d-sm-block">[${ssrInterpolate(formatFileSize(file.size))}]</small><button type="button" class="btn btn-link p-0 border-0 ms-auto me-3">`);
					_push(ssrRenderComponent(_component_bi_eye, null, null, _parent));
					_push(`</button><button type="button" class="btn btn-link p-0 border-0">`);
					_push(ssrRenderComponent(_component_bi_x_lg, null, null, _parent));
					_push(`</button></li>`);
				});
				_push(`<!--]--></ul>`);
			} else _push(`<!---->`);
			_push(`<input type="file"${ssrIncludeBooleanAttr(props.multiple) ? " multiple" : ""} name="file" style="display:none;"></div>`);
		};
	}
};
var _sfc_setup$6 = _sfc_main$6.setup;
_sfc_main$6.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../src/components/uploader/file-uploader.vue");
	return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
// ~icons/bi/exclamation-circle
var _hoisted_1$10 = {
	class: "bi",
	viewBox: "0 0 16 16",
	width: "1em",
	height: "1em"
};
function render$10(_ctx, _cache) {
	return openBlock(), createElementBlock("svg", _hoisted_1$10, [..._cache[0] || (_cache[0] = [createElementVNode("g", { fill: "currentColor" }, [createElementVNode("path", { d: "M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16" }), createElementVNode("path", { d: "M7.002 11a1 1 0 1 1 2 0a1 1 0 0 1-2 0M7.1 4.995a.905.905 0 1 1 1.8 0l-.35 3.507a.552.552 0 0 1-1.1 0z" })], -1)])]);
}
var exclamation_circle_default = markRaw({
	name: "bi-exclamation-circle",
	render: render$10
});
// ../src/components/alert-box/alert-box.vue
var _sfc_main$5 = {
	__name: "alert-box",
	__ssrInlineRender: true,
	props: { message: {
		type: String,
		default: "Alert Box"
	} },
	setup(__props) {
		const props = __props;
		const elementRef = ref(null);
		const confirmBtnRef = ref(null);
		const messageId = useId();
		const visible = ref(true);
		let focusTrapInstance = null;
		let savedOverflow = null;
		let savedPaddingRight = null;
		onMounted(() => {
			savedOverflow = document.body.style.overflow;
			savedPaddingRight = document.body.style.paddingRight;
			if (document.body.scrollHeight > window.innerHeight) {
				const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
				document.body.style.overflow = "hidden";
				if (scrollbarWidth > 0) document.body.style.paddingRight = `${scrollbarWidth}px`;
			}
			nextTick(() => {
				if (elementRef.value !== null) {
					focusTrapInstance = createFocusTrap(elementRef.value, { initialFocus: confirmBtnRef.value });
					focusTrapInstance.activate();
				}
			});
		});
		onBeforeUnmount(() => {
			document.body.style.overflow = savedOverflow;
			document.body.style.paddingRight = savedPaddingRight;
			if (focusTrapInstance !== null) {
				focusTrapInstance.deactivate();
				focusTrapInstance = null;
			}
		});
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BiExclamationCircle = exclamation_circle_default;
			_push(`<template><div${ssrRenderAttrs(mergeProps({
				ref_key: "elementRef",
				ref: elementRef,
				tabindex: "-1",
				class: "bv-alert-box d-flex justify-content-center align-items-start",
				role: "alertdialog",
				"aria-modal": "true",
				"aria-labelledby": unref(messageId)
			}, _attrs, { style: visible.value ? null : { display: "none" } }))}><div class="shadow rounded bg-body p-3 col-10 col-sm-9 col-md-6 col-lg-4 col-xl-3" style="margin-top:25vh;"><div class="d-flex justify-content-center align-items-center"><div class="me-2">`);
			_push(ssrRenderComponent(_component_BiExclamationCircle, { class: "text-danger fs-5" }, null, _parent));
			_push(`</div><div${ssrRenderAttr("id", unref(messageId))} class="fw-bolder fs-5">${ssrInterpolate(props.message)}</div></div><hr><div class="text-center"><button type="button" class="btn btn-primary">确定</button></div></div></div></template>`);
		};
	}
};
var _sfc_setup$5 = _sfc_main$5.setup;
_sfc_main$5.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../src/components/alert-box/alert-box.vue");
	return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
// ../src/components/alert-confirm/alert-confirm.vue
var _sfc_main$4 = {
	__name: "alert-confirm",
	__ssrInlineRender: true,
	props: {
		message: {
			type: String,
			required: true
		},
		callback: {
			type: Function,
			required: true
		}
	},
	setup(__props) {
		const props = __props;
		const elementRef = ref(null);
		const messageId = useId();
		const visible = ref(true);
		let focusTrapInstance = null;
		let savedOverflow = null;
		let savedPaddingRight = null;
		onMounted(() => {
			savedOverflow = document.body.style.overflow;
			savedPaddingRight = document.body.style.paddingRight;
			if (document.body.scrollHeight > window.innerHeight) {
				const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
				document.body.style.overflow = "hidden";
				if (scrollbarWidth > 0) document.body.style.paddingRight = `${scrollbarWidth}px`;
			}
			nextTick(() => {
				if (elementRef.value !== null) {
					focusTrapInstance = createFocusTrap(elementRef.value, {
						initialFocus: elementRef.value,
						fallbackFocus: elementRef.value
					});
					focusTrapInstance.activate();
				}
			});
		});
		onBeforeUnmount(() => {
			document.body.style.overflow = savedOverflow;
			document.body.style.paddingRight = savedPaddingRight;
			if (focusTrapInstance !== null) focusTrapInstance.deactivate();
		});
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BiExclamationCircle = exclamation_circle_default;
			_push(`<template><div${ssrRenderAttrs(mergeProps({
				ref_key: "elementRef",
				ref: elementRef,
				class: "bv-alert-confirm d-flex justify-content-center align-items-start",
				tabindex: "-1",
				role: "alertdialog",
				"aria-modal": "true",
				"aria-labelledby": unref(messageId)
			}, _attrs, { style: visible.value ? null : { display: "none" } }))}><div class="shadow rounded bg-body p-3 col-10 col-sm-9 col-md-6 col-lg-4 col-xl-3" style="margin-top:25vh;"><div class="d-flex justify-content-center align-items-center"><div class="me-2">`);
			_push(ssrRenderComponent(_component_BiExclamationCircle, { class: "text-warning fs-5" }, null, _parent));
			_push(`</div><div${ssrRenderAttr("id", unref(messageId))} class="fw-bolder fs-5">${ssrInterpolate(props.message)}</div></div><hr><div class="text-center"><button type="button" class="btn btn-secondary me-3">取消</button><button type="button" class="btn btn-primary">确定</button></div></div></div></template>`);
		};
	}
};
var _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../src/components/alert-confirm/alert-confirm.vue");
	return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
// ~icons/bi/info-circle
var _hoisted_1$9 = {
	class: "bi",
	viewBox: "0 0 16 16",
	width: "1em",
	height: "1em"
};
function render$9(_ctx, _cache) {
	return openBlock(), createElementBlock("svg", _hoisted_1$9, [..._cache[0] || (_cache[0] = [createElementVNode("g", { fill: "currentColor" }, [createElementVNode("path", { d: "M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16" }), createElementVNode("path", { d: "m8.93 6.588l-2.29.287l-.082.38l.45.083c.294.07.352.176.288.469l-.738 3.468c-.194.897.105 1.319.808 1.319c.545 0 1.178-.252 1.465-.598l.088-.416c-.2.176-.492.246-.686.246c-.275 0-.375-.193-.304-.533zM9 4.5a1 1 0 1 1-2 0a1 1 0 0 1 2 0" })], -1)])]);
}
var info_circle_default = markRaw({
	name: "bi-info-circle",
	render: render$9
});
// ~icons/bi/x-circle
var _hoisted_1$8 = {
	class: "bi",
	viewBox: "0 0 16 16",
	width: "1em",
	height: "1em"
};
function render$8(_ctx, _cache) {
	return openBlock(), createElementBlock("svg", _hoisted_1$8, [..._cache[0] || (_cache[0] = [createElementVNode("g", { fill: "currentColor" }, [createElementVNode("path", { d: "M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16" }), createElementVNode("path", { d: "M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8L4.646 5.354a.5.5 0 0 1 0-.708" })], -1)])]);
}
var x_circle_default = markRaw({
	name: "bi-x-circle",
	render: render$8
});
// ~icons/bi/check-circle
var _hoisted_1$7 = {
	class: "bi",
	viewBox: "0 0 16 16",
	width: "1em",
	height: "1em"
};
function render$7(_ctx, _cache) {
	return openBlock(), createElementBlock("svg", _hoisted_1$7, [..._cache[0] || (_cache[0] = [createElementVNode("g", { fill: "currentColor" }, [createElementVNode("path", { d: "M8 15A7 7 0 1 1 8 1a7 7 0 0 1 0 14m0 1A8 8 0 1 0 8 0a8 8 0 0 0 0 16" }), createElementVNode("path", { d: "m10.97 4.97l-.02.022l-3.473 4.425l-2.093-2.094a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-1.071-1.05" })], -1)])]);
}
var check_circle_default = markRaw({
	name: "bi-check-circle",
	render: render$7
});
// ../src/components/alert-message/alert-message.vue
var _sfc_main$3 = {
	__name: "alert-message",
	__ssrInlineRender: true,
	props: {
		type: {
			type: String,
			default: "info",
			validator(value) {
				return [
					"primary",
					"secondary",
					"success",
					"danger",
					"warning",
					"info",
					"light",
					"dark"
				].includes(value);
			}
		},
		message: {
			type: String,
			default: "Alert Message"
		},
		duration: {
			type: Number,
			default: 5e3
		}
	},
	setup(__props) {
		const props = __props;
		const visible = ref(true);
		const className = computed(() => {
			return `text-bg-${props.type}`;
		});
		onMounted(() => {
			startTimer();
		});
		onBeforeUnmount(() => {
			clearTimer();
		});
		function close() {
			visible.value = false;
		}
		let timer = null;
		function clearTimer() {
			clearTimeout(timer);
		}
		function startTimer() {
			timer = setTimeout(() => {
				close();
			}, props.duration);
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BiCheckCircle = check_circle_default;
			const _component_BiXCircle = x_circle_default;
			const _component_BiExclamationCircle = exclamation_circle_default;
			const _component_BiInfoCircle = info_circle_default;
			_push(`<template><div${ssrRenderAttrs(mergeProps({
				class: "bv-alert-message",
				role: "status"
			}, _attrs, { style: visible.value ? null : { display: "none" } }))}><div class="${ssrRenderClass([className.value, "d-flex align-items-center rounded px-3 py-2"])}"><div class="me-2" aria-hidden="true">`);
			if (props.type === "success") _push(ssrRenderComponent(_component_BiCheckCircle, null, null, _parent));
			else if (props.type === "danger") _push(ssrRenderComponent(_component_BiXCircle, null, null, _parent));
			else if (props.type === "warning") _push(ssrRenderComponent(_component_BiExclamationCircle, null, null, _parent));
			else _push(ssrRenderComponent(_component_BiInfoCircle, null, null, _parent));
			_push(`</div><div>${ssrInterpolate(props.message)}</div></div></div></template>`);
		};
	}
};
var _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../src/components/alert-message/alert-message.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
// ../src/components/alert-message/index.js
var container$1 = null;
var alertMessage = function(data) {
	if (container$1 !== null) {
		render$26(null, container$1);
		container$1.remove();
		container$1 = null;
	}
	container$1 = document.createElement("div");
	document.body.appendChild(container$1);
	const vnode = createVNode(_sfc_main$3, {
		type: data.type,
		message: data.message,
		duration: data.duration,
		onDestroy: () => {
			render$26(null, container$1);
			container$1.remove();
			container$1 = null;
		}
	});
	render$26(vnode, container$1);
};
// ~icons/bi/arrow-repeat
var _hoisted_1$6 = {
	class: "bi",
	viewBox: "0 0 16 16",
	width: "1em",
	height: "1em"
};
function render$6(_ctx, _cache) {
	return openBlock(), createElementBlock("svg", _hoisted_1$6, [..._cache[0] || (_cache[0] = [createElementVNode("g", { fill: "currentColor" }, [createElementVNode("path", { d: "M11.534 7h3.932a.25.25 0 0 1 .192.41l-1.966 2.36a.25.25 0 0 1-.384 0l-1.966-2.36a.25.25 0 0 1 .192-.41m-11 2h3.932a.25.25 0 0 0 .192-.41L2.692 6.23a.25.25 0 0 0-.384 0L.342 8.59A.25.25 0 0 0 .534 9" }), createElementVNode("path", {
		"fill-rule": "evenodd",
		d: "M8 3c-1.552 0-2.94.707-3.857 1.818a.5.5 0 1 1-.771-.636A6.002 6.002 0 0 1 13.917 7H12.9A5 5 0 0 0 8 3M3.1 9a5.002 5.002 0 0 0 8.757 2.182a.5.5 0 1 1 .771.636A6.002 6.002 0 0 1 2.083 9z"
	})], -1)])]);
}
var arrow_repeat_default = markRaw({
	name: "bi-arrow-repeat",
	render: render$6
});
// ~icons/bi/zoom-out
var _hoisted_1$5 = {
	class: "bi",
	viewBox: "0 0 16 16",
	width: "1em",
	height: "1em"
};
function render$5(_ctx, _cache) {
	return openBlock(), createElementBlock("svg", _hoisted_1$5, [..._cache[0] || (_cache[0] = [createElementVNode("g", { fill: "currentColor" }, [
		createElementVNode("path", {
			"fill-rule": "evenodd",
			d: "M6.5 12a5.5 5.5 0 1 0 0-11a5.5 5.5 0 0 0 0 11M13 6.5a6.5 6.5 0 1 1-13 0a6.5 6.5 0 0 1 13 0"
		}),
		createElementVNode("path", { d: "M10.344 11.742q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1a6.5 6.5 0 0 1-1.398 1.4z" }),
		createElementVNode("path", {
			"fill-rule": "evenodd",
			d: "M3 6.5a.5.5 0 0 1 .5-.5h6a.5.5 0 0 1 0 1h-6a.5.5 0 0 1-.5-.5"
		})
	], -1)])]);
}
var zoom_out_default = markRaw({
	name: "bi-zoom-out",
	render: render$5
});
// ~icons/bi/zoom-in
var _hoisted_1$4 = {
	class: "bi",
	viewBox: "0 0 16 16",
	width: "1em",
	height: "1em"
};
function render$4(_ctx, _cache) {
	return openBlock(), createElementBlock("svg", _hoisted_1$4, [..._cache[0] || (_cache[0] = [createElementVNode("g", { fill: "currentColor" }, [
		createElementVNode("path", {
			"fill-rule": "evenodd",
			d: "M6.5 12a5.5 5.5 0 1 0 0-11a5.5 5.5 0 0 0 0 11M13 6.5a6.5 6.5 0 1 1-13 0a6.5 6.5 0 0 1 13 0"
		}),
		createElementVNode("path", { d: "M10.344 11.742q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1a6.5 6.5 0 0 1-1.398 1.4z" }),
		createElementVNode("path", {
			"fill-rule": "evenodd",
			d: "M6.5 3a.5.5 0 0 1 .5.5V6h2.5a.5.5 0 0 1 0 1H7v2.5a.5.5 0 0 1-1 0V7H3.5a.5.5 0 0 1 0-1H6V3.5a.5.5 0 0 1 .5-.5"
		})
	], -1)])]);
}
var zoom_in_default = markRaw({
	name: "bi-zoom-in",
	render: render$4
});
// ../src/components/image-preview/image-preview.vue
var PLACEHOLDER = "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22200%22 height=%22200%22%3E%3Crect fill=%22%23f5f5f5%22 width=%22200%22 height=%22200%22/%3E%3Ctext fill=%22%23999%22 font-family=%22sans-serif%22 font-size=%2216%22 x=%2250%25%22 y=%2250%25%22 text-anchor=%22middle%22 dy=%22.3em%22%3E图片加载失败%3C/text%3E%3C/svg%3E";
var _sfc_main$2 = {
	__name: "image-preview",
	__ssrInlineRender: true,
	props: {
		data: {
			type: Array,
			required: true,
			validator(value) {
				return Array.isArray(value) && value.length >= 1;
			}
		},
		initIndex: {
			type: Number,
			default: 0
		}
	},
	setup(__props) {
		const props = __props;
		const elementRef = ref(null);
		let focusTrapInstance = null;
		const visible = ref(true);
		const maxIndex = Math.max(props.data.length - 1, 0);
		const index = ref(Math.min(Math.max(props.initIndex, 0), maxIndex));
		const isLoading = ref(false);
		const cache = /* @__PURE__ */ new Map();
		const errorIndex = ref(null);
		const currentSrc = computed(() => {
			if (errorIndex.value === index.value) return PLACEHOLDER;
			return props.data[index.value];
		});
		let savedOverflow = null;
		let savedPaddingRight = null;
		onMounted(() => {
			savedOverflow = document.body.style.overflow;
			savedPaddingRight = document.body.style.paddingRight;
			if (document.body.scrollHeight > window.innerHeight) {
				const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
				document.body.style.overflow = "hidden";
				if (scrollbarWidth > 0) document.body.style.paddingRight = `${scrollbarWidth}px`;
			}
			nextTick(() => {
				if (elementRef.value !== null) {
					focusTrapInstance = createFocusTrap(elementRef.value, {
						initialFocus: elementRef.value,
						fallbackFocus: elementRef.value,
						escapeDeactivates: false
					});
					focusTrapInstance.activate();
				}
				goto(index.value);
			});
			document.addEventListener("keydown", handleKeyDown);
		});
		onBeforeUnmount(() => {
			document.body.style.overflow = savedOverflow;
			document.body.style.paddingRight = savedPaddingRight;
			if (focusTrapInstance !== null) focusTrapInstance.deactivate();
			document.removeEventListener("keydown", handleKeyDown);
		});
		function handleKeyDown(event) {
			if (event.key === "Escape") visible.value = false;
		}
		function goto(_index) {
			reset();
			isLoading.value = !cache.has(_index);
		}
		const offsetX = ref(0);
		const offsetY = ref(0);
		const scale = ref(1);
		const reset = () => {
			offsetX.value = 0;
			offsetY.value = 0;
			scale.value = 1;
		};
		return (_ctx, _push, _parent, _attrs) => {
			const _component_bi_x_lg = x_lg_default;
			const _component_bi_chevron_left = chevron_left_default;
			const _component_bi_chevron_right = chevron_right_default;
			const _component_bi_zoom_in = zoom_in_default;
			const _component_bi_zoom_out = zoom_out_default;
			const _component_bi_arrow_repeat = arrow_repeat_default;
			_push(`<template><div${ssrRenderAttrs(mergeProps({
				ref_key: "elementRef",
				ref: elementRef,
				class: "bv-image-preview",
				tabindex: "-1",
				role: "dialog",
				"aria-modal": "true"
			}, _attrs, { style: visible.value ? null : { display: "none" } }))}><div class="d-flex w-100 h-100 justify-content-center align-items-center user-select-none"><img${ssrRenderAttr("src", currentSrc.value)} class="mw-100 mh-100" style="${ssrRenderStyle({
				transform: `translate(${offsetX.value}px, ${offsetY.value}px) scale(${scale.value})`,
				opacity: isLoading.value ? 0 : 1,
				transition: "opacity 0.3s"
			})}" draggable="false"></div><div class="spinner-grow position-absolute top-50 start-50 translate-middle" style="${ssrRenderStyle([{
				"width": "3rem",
				"height": "3rem"
			}, isLoading.value ? null : { display: "none" }])}" role="status"><span class="visually-hidden">Loading...</span></div><div class="position-absolute" style="top:2rem;right:2rem;"><button type="button" class="btn btn-secondary btn-lg" style="--bs-btn-padding-x:0.75rem;--bs-btn-padding-y:0.75rem;--bs-btn-line-height:1;--bs-btn-border-radius:50%;" aria-label="Close">`);
			_push(ssrRenderComponent(_component_bi_x_lg, null, null, _parent));
			_push(`</button></div>`);
			if (props.data.length > 1) _push(`<div class="position-absolute start-50 translate-middle-x" style="bottom:5rem;"><span class="badge text-bg-light">${ssrInterpolate(index.value + 1)} / ${ssrInterpolate(props.data.length)}</span></div>`);
			else _push(`<!---->`);
			_push(`<div class="position-absolute start-50 translate-middle-x" style="bottom:2rem;"><div class="btn-group" role="group" aria-label="First group">`);
			if (props.data.length > 1) {
				_push(`<!--[--><button type="button" class="btn btn-secondary">`);
				_push(ssrRenderComponent(_component_bi_chevron_left, null, null, _parent));
				_push(`</button><button type="button" class="btn btn-secondary">`);
				_push(ssrRenderComponent(_component_bi_chevron_right, null, null, _parent));
				_push(`</button><!--]-->`);
			} else _push(`<!---->`);
			_push(`<button type="button" class="btn btn-secondary">`);
			_push(ssrRenderComponent(_component_bi_zoom_in, null, null, _parent));
			_push(`</button><button type="button" class="btn btn-secondary">`);
			_push(ssrRenderComponent(_component_bi_zoom_out, null, null, _parent));
			_push(`</button><button type="button" class="btn btn-secondary">`);
			_push(ssrRenderComponent(_component_bi_arrow_repeat, null, null, _parent));
			_push(`</button></div></div></div></template>`);
		};
	}
};
var _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../src/components/image-preview/image-preview.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
// ../src/components/image-preview/index.js
var container = null;
var imagePreview = function(data, initIndex) {
	if (container) {
		render$26(null, container);
		container.remove();
		container = null;
	}
	container = document.createElement("div");
	document.body.appendChild(container);
	const vnode = createVNode(_sfc_main$2, {
		data,
		initIndex,
		onDestroy: () => {
			render$26(null, container);
			container.remove();
			container = null;
		}
	});
	render$26(vnode, container);
};
// ../src/components/loading/loading-fullscreen.vue
var _sfc_main$1 = {
	__name: "loading-fullscreen",
	__ssrInlineRender: true,
	setup(__props, { expose: __expose }) {
		const elementRef = ref(null);
		const visible = ref(false);
		let savedOverflow = null;
		let savedPaddingRight = null;
		function show() {
			savedOverflow = document.body.style.overflow;
			savedPaddingRight = document.body.style.paddingRight;
			if (document.body.scrollHeight > window.innerHeight) {
				const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
				document.body.style.overflow = "hidden";
				if (scrollbarWidth > 0) document.body.style.paddingRight = `${scrollbarWidth}px`;
			}
			visible.value = true;
			document.addEventListener("keydown", tabHandler);
		}
		function hide() {
			document.body.style.overflow = savedOverflow;
			document.body.style.paddingRight = savedPaddingRight;
			visible.value = false;
			document.removeEventListener("keydown", tabHandler);
		}
		const tabHandler = (e) => {
			if (e.key === "Tab") {
				e.preventDefault();
				elementRef.value.focus();
			}
		};
		__expose({
			show,
			hide
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({
				ref_key: "elementRef",
				ref: elementRef,
				class: "bv-loading-fullscreen text-center",
				tabindex: "-1"
			}, _attrs, { style: visible.value ? null : { display: "none" } }))}><div class="spinner-border text-primary" role="status" style="width:3rem;height:3rem;margin-top:25vh;"><span class="visually-hidden">Loading...</span></div></div>`);
		};
	}
};
var _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../src/components/loading/loading-fullscreen.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
// ~icons/bi/info-circle-fill
var _hoisted_1$3 = {
	class: "bi",
	viewBox: "0 0 16 16",
	width: "1em",
	height: "1em"
};
function render$3(_ctx, _cache) {
	return openBlock(), createElementBlock("svg", _hoisted_1$3, [..._cache[0] || (_cache[0] = [createElementVNode("path", {
		fill: "currentColor",
		d: "M8 16A8 8 0 1 0 8 0a8 8 0 0 0 0 16m.93-9.412l-1 4.705c-.07.34.029.533.304.533c.194 0 .487-.07.686-.246l-.088.416c-.287.346-.92.598-1.465.598c-.703 0-1.002-.422-.808-1.319l.738-3.468c.064-.293.006-.399-.287-.47l-.451-.081l.082-.381l2.29-.287zM8 5.5a1 1 0 1 1 0-2a1 1 0 0 1 0 2"
	}, null, -1)])]);
}
var info_circle_fill_default = markRaw({
	name: "bi-info-circle-fill",
	render: render$3
});
// ~icons/bi/exclamation-circle-fill
var _hoisted_1$2 = {
	class: "bi",
	viewBox: "0 0 16 16",
	width: "1em",
	height: "1em"
};
function render$2(_ctx, _cache) {
	return openBlock(), createElementBlock("svg", _hoisted_1$2, [..._cache[0] || (_cache[0] = [createElementVNode("path", {
		fill: "currentColor",
		d: "M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M8 4a.905.905 0 0 0-.9.995l.35 3.507a.552.552 0 0 0 1.1 0l.35-3.507A.905.905 0 0 0 8 4m.002 6a1 1 0 1 0 0 2a1 1 0 0 0 0-2"
	}, null, -1)])]);
}
var exclamation_circle_fill_default = markRaw({
	name: "bi-exclamation-circle-fill",
	render: render$2
});
// ~icons/bi/x-circle-fill
var _hoisted_1$1 = {
	class: "bi",
	viewBox: "0 0 16 16",
	width: "1em",
	height: "1em"
};
function render$1(_ctx, _cache) {
	return openBlock(), createElementBlock("svg", _hoisted_1$1, [..._cache[0] || (_cache[0] = [createElementVNode("path", {
		fill: "currentColor",
		d: "M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M5.354 4.646a.5.5 0 1 0-.708.708L7.293 8l-2.647 2.646a.5.5 0 0 0 .708.708L8 8.707l2.646 2.647a.5.5 0 0 0 .708-.708L8.707 8l2.647-2.646a.5.5 0 0 0-.708-.708L8 7.293z"
	}, null, -1)])]);
}
var x_circle_fill_default = markRaw({
	name: "bi-x-circle-fill",
	render: render$1
});
// ~icons/bi/check-circle-fill
var _hoisted_1 = {
	class: "bi",
	viewBox: "0 0 16 16",
	width: "1em",
	height: "1em"
};
function render(_ctx, _cache) {
	return openBlock(), createElementBlock("svg", _hoisted_1, [..._cache[0] || (_cache[0] = [createElementVNode("path", {
		fill: "currentColor",
		d: "M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0m-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417L5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z"
	}, null, -1)])]);
}
var check_circle_fill_default = markRaw({
	name: "bi-check-circle-fill",
	render
});
// ../src/components/toast/toast.vue
var _sfc_main = {
	__name: "toast",
	__ssrInlineRender: true,
	props: {
		type: {
			type: String,
			default: "info",
			validator(value) {
				return [
					"success",
					"danger",
					"warning",
					"info"
				].includes(value);
			}
		},
		title: {
			type: String,
			default: "Toast"
		},
		message: {
			type: String,
			default: "Toast message"
		},
		duration: {
			type: Number,
			default: 5e3
		},
		position: {
			type: String,
			default: "top-right",
			validator(value) {
				return [
					"top-right",
					"top-left",
					"top-center",
					"bottom-right",
					"bottom-left"
				].includes(value);
			}
		}
	},
	emits: ["destroy"],
	setup(__props, { emit: __emit }) {
		const emit = __emit;
		const props = __props;
		const containerClass = computed(() => {
			if (props.position === "top-right") return "top-0 end-0";
			else if (props.position === "top-left") return "top-0 start-0";
			else if (props.position === "top-center") return "top-0 start-50 translate-middle-x";
			else if (props.position === "bottom-right") return "bottom-0 end-0";
			else if (props.position === "bottom-left") return "bottom-0 start-0";
			else return "top-0 end-0";
		});
		let hideTimeout = null;
		let remainingDuration = props.duration;
		let destroyEmitted = false;
		function emitDestroy() {
			if (destroyEmitted) return;
			destroyEmitted = true;
			emit("destroy");
		}
		function startTimer() {
			if (props.duration === 0 || hideTimeout !== null || destroyEmitted) return;
			hideTimeout = setTimeout(emitDestroy, Math.max(0, remainingDuration));
		}
		onMounted(startTimer);
		onBeforeUnmount(() => {
			if (hideTimeout !== null) clearTimeout(hideTimeout);
		});
		return (_ctx, _push, _parent, _attrs) => {
			var _props$message;
			const _component_BiCheckCircleFill = check_circle_fill_default;
			const _component_BiXCircleFill = x_circle_fill_default;
			const _component_BiExclamationCircleFill = exclamation_circle_fill_default;
			const _component_BiInfoCircleFill = info_circle_fill_default;
			_push(`<div${ssrRenderAttrs(mergeProps({ class: ["toast-container position-fixed p-3", containerClass.value] }, _attrs))}><div class="toast show" role="alert" aria-live="polite" aria-atomic="true"><div class="toast-header">`);
			if (props.type === "success") _push(ssrRenderComponent(_component_BiCheckCircleFill, { class: "text-success" }, null, _parent));
			else if (props.type === "danger") _push(ssrRenderComponent(_component_BiXCircleFill, { class: "text-danger" }, null, _parent));
			else if (props.type === "warning") _push(ssrRenderComponent(_component_BiExclamationCircleFill, { class: "text-warning" }, null, _parent));
			else _push(ssrRenderComponent(_component_BiInfoCircleFill, { class: "text-info" }, null, _parent));
			_push(`<strong class="ms-2 me-auto">${ssrInterpolate(props.title)}</strong><button type="button" class="btn-close" aria-label="Close"></button></div><div class="toast-body">${(_props$message = props.message) !== null && _props$message !== void 0 ? _props$message : ""}</div></div></div>`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../src/components/toast/toast.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
// ../src/index.js
var src_default = { install: (app, options) => {
	app.directive("collapse", collapse_default);
	app.directive("scrollspy", scrollspy_default);
	app.component("BvAccordion", _sfc_main$28).component("BvAccordionItem", _sfc_main$27);
	app.component("BvBacktop", _sfc_main$26);
	app.component("BvCarousel", _sfc_main$25);
	app.component("BvDropdown", _sfc_main$24);
	app.component("BvLoading", _sfc_main$23);
	app.component("BvModal", _sfc_main$22);
	app.component("BvOffcanvas", _sfc_main$21);
	app.component("BvPagination", _sfc_main$20);
	app.component("BvPopover", _sfc_main$19);
	app.component("BvTable", _sfc_main$18).component("BvTableCol", _sfc_main$17);
	app.component("BvTabs", _sfc_main$16).component("BvTabPane", _sfc_main$15);
	app.component("BvTree", _sfc_main$13);
	app.component("BvTooltip", _sfc_main$9);
	app.component("BvTreetable", _sfc_main$11).component("BvTreetableCol", _sfc_main$10);
	app.component("BvImageOneUploader", _sfc_main$8);
	app.component("BvImageManyUploader", _sfc_main$7);
	app.component("BvFileUploader", _sfc_main$6);
} };
// src/main.js
var docModules = /* #__PURE__ */ Object.assign({
	"./docs/components/accordion/index.vue": () => import("./assets/accordion-BQHKZTNH.js"),
	"./docs/components/alert-box/index.vue": () => import("./assets/alert-box-CDdPFILG.js"),
	"./docs/components/alert-confirm/index.vue": () => import("./assets/alert-confirm-CMilWfMC.js"),
	"./docs/components/alert-message/index.vue": () => import("./assets/alert-message-DsddIYGX.js"),
	"./docs/components/alert/index.vue": () => import("./assets/alert-xb66DWuO.js"),
	"./docs/components/backtop/index.vue": () => import("./assets/backtop-Dn757e5H.js"),
	"./docs/components/badge/index.vue": () => import("./assets/badge-CLsAW68W.js"),
	"./docs/components/breadcrumb/index.vue": () => import("./assets/breadcrumb-CDXbdirG.js"),
	"./docs/components/button-group/index.vue": () => import("./assets/button-group-xui4ezuC.js"),
	"./docs/components/button/index.vue": () => import("./assets/button-CdkH5NK9.js"),
	"./docs/components/card/index.vue": () => import("./assets/card-DKkkKh_Q.js"),
	"./docs/components/carousel/index.vue": () => import("./assets/carousel-YnduWySf.js"),
	"./docs/components/close-button/index.vue": () => import("./assets/close-button-DbJICSAh.js"),
	"./docs/components/collapse/index.vue": () => import("./assets/collapse-99H2Fq_3.js"),
	"./docs/components/dropdown/index.vue": () => import("./assets/dropdown-CYb1vCRi.js"),
	"./docs/components/icon/index.vue": () => import("./assets/icon-D1PPuIOZ.js"),
	"./docs/components/image-preview/index.vue": () => import("./assets/image-preview-9ocTJ4UR.js"),
	"./docs/components/list-group/index.vue": () => import("./assets/list-group-BpyyoCwX.js"),
	"./docs/components/loading/index.vue": () => import("./assets/loading-CblHnQST.js"),
	"./docs/components/modal/index.vue": () => import("./assets/modal-D6ijIT4z.js"),
	"./docs/components/navbar/index.vue": () => import("./assets/navbar-BZniTZzq.js"),
	"./docs/components/offcanvas/index.vue": () => import("./assets/offcanvas-C18FXwV4.js"),
	"./docs/components/pagination/index.vue": () => import("./assets/pagination-CKBCIQZy.js"),
	"./docs/components/placeholder/index.vue": () => import("./assets/placeholder-llzT0RNS.js"),
	"./docs/components/popover/index.vue": () => import("./assets/popover-DX-HrMT8.js"),
	"./docs/components/progress/index.vue": () => import("./assets/progress-BmYIdypB.js"),
	"./docs/components/scrollspy/index.vue": () => import("./assets/scrollspy-gmdc46yx.js"),
	"./docs/components/spinner/index.vue": () => import("./assets/spinner-CBIPj-o9.js"),
	"./docs/components/table/index.vue": () => import("./assets/table-C2r7rsvz.js"),
	"./docs/components/tabs/index.vue": () => import("./assets/tabs-_BHbAipj.js"),
	"./docs/components/toast/index.vue": () => import("./assets/toast-fEekyPaL.js"),
	"./docs/components/tooltip/index.vue": () => import("./assets/tooltip-OIQkBS5C.js"),
	"./docs/components/tree-table/index.vue": () => import("./assets/tree-table-Botxu5Xr.js"),
	"./docs/components/tree/index.vue": () => import("./assets/tree-DFKqQWvy.js"),
	"./docs/forms/checkbox/index.vue": () => import("./assets/checkbox-Ccg4xG_k.js"),
	"./docs/forms/color-select/index.vue": () => import("./assets/color-select-CGK0aP1G.js"),
	"./docs/forms/layout/index.vue": () => import("./assets/layout-Xp3nxCE0.js"),
	"./docs/forms/radio/index.vue": () => import("./assets/radio-DX0sQkSn.js"),
	"./docs/forms/range/index.vue": () => import("./assets/range-Diti7nuu.js"),
	"./docs/forms/select/index.vue": () => import("./assets/select-BNuToSqP.js"),
	"./docs/forms/text-input/index.vue": () => import("./assets/text-input-YJVgP8mT.js"),
	"./docs/forms/textarea/index.vue": () => import("./assets/textarea-Dpim9rmb.js"),
	"./docs/forms/uploader/index.vue": () => import("./assets/uploader-BWJgOzHS.js"),
	"./docs/forms/validation/index.vue": () => import("./assets/validation-CWOhsziu.js"),
	"./docs/guide/introduction/index.vue": () => import("./assets/introduction-Ce_3xYYP.js"),
	"./docs/guide/quick-start/index.vue": () => import("./assets/quick-start-Cxd-heAT.js")
});
var routes = [{
	path: "/",
	component: () => import("./assets/home-xX40UmyM.js")
}];
var docsRoute = {
	path: "/docs",
	component: () => import("./assets/docs-CPlfqgnb.js"),
	children: [{
		path: "",
		redirect: flatDocPages[0].path
	}, ...flatDocPages.map((page) => ({
		path: page.path,
		component: docModules[`./docs/${page.groupSlug}/${page.pageSlug}/index.vue`]
	}))]
};
routes.push(docsRoute);
var createApp = ViteSSG(_sfc_main$29, {
	base: "/",
	routes,
	scrollBehavior(to, from, savedPosition) {
		if (to.hash) return new Promise((resolve) => {
			setTimeout(() => {
				resolve({
					el: to.hash,
					top: remToPx(4.5)
				});
			}, 300);
		});
		if (savedPosition) return savedPosition;
		else return { top: 0 };
	},
	linkActiveClass: "",
	linkExactActiveClass: ""
}, ({ app, router }) => {
	app.use(src_default);
	router.onError((error) => {
		console.error("路由导航错误:", error);
	});
});
function remToPx(remValue) {
	return remValue * parseFloat(getComputedStyle(document.documentElement).fontSize);
}
export { alertMessage as a, _plugin_vue_export_helper_default as c, createApp, flatDocPages as d, sun_default as f, arrow_repeat_default as i, _sfc_main$23 as l, exclamation_circle_fill_default as n, x_lg_default as o, _asyncToGenerator as p, imagePreview as r, trash_default as s, check_circle_fill_default as t, data_default as u };
