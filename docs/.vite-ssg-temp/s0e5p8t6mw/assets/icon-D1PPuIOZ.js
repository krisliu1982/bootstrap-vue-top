import { createElementBlock, createElementVNode, createVNode, markRaw, mergeProps, openBlock, ref, resolveDirective, resolveDynamicComponent, unref, useSSRContext } from "vue";
import { ssrGetDirectiveProps, ssrInterpolate, ssrRenderAttr, ssrRenderAttrs, ssrRenderClass, ssrRenderComponent, ssrRenderList, ssrRenderVNode } from "vue/server-renderer";
import { t as search_default } from "./search-DPyPRoJn.js";
import { c as _plugin_vue_export_helper_default, f as sun_default, i as arrow_repeat_default, n as exclamation_circle_fill_default, s as trash_default, u as data_default } from "../main.mjs";
import { n as _sfc_main$7, t as _sfc_main$8 } from "./DocsPager-BIdC0rtp.js";
import { useSeoMeta } from "@unhead/vue";
// src/docs/components/icon/vite.config.js?raw
var vite_config_default = "import { defineConfig } from 'vite';\r\nimport Icons from 'unplugin-icons/vite';\r\nimport IconsResolver from 'unplugin-icons/resolver';\r\nimport Components from 'unplugin-vue-components/vite';\r\n\r\nexport default defineConfig({\r\n  plugins: [\r\n    Icons({\r\n      compiler: 'vue3',\r\n      scale: 1, // SVG缩放比例\r\n      defaultClass: 'bi' // 默认 class\r\n    }),\r\n    Components({\r\n      resolvers: [IconsResolver({ prefix: false, enabledCollections: ['bi'] })]\r\n    })\r\n  ]\r\n});\r\n";
// ~icons/bi/share
var _hoisted_1$16 = {
	class: "bi",
	viewBox: "0 0 16 16",
	width: "1em",
	height: "1em"
};
function render$16(_ctx, _cache) {
	return openBlock(), createElementBlock("svg", _hoisted_1$16, [..._cache[0] || (_cache[0] = [createElementVNode("path", {
		fill: "currentColor",
		d: "M13.5 1a1.5 1.5 0 1 0 0 3a1.5 1.5 0 0 0 0-3M11 2.5a2.5 2.5 0 1 1 .603 1.628l-6.718 3.12a2.5 2.5 0 0 1 0 1.504l6.718 3.12a2.5 2.5 0 1 1-.488.876l-6.718-3.12a2.5 2.5 0 1 1 0-3.256l6.718-3.12A2.5 2.5 0 0 1 11 2.5m-8.5 4a1.5 1.5 0 1 0 0 3a1.5 1.5 0 0 0 0-3m11 5.5a1.5 1.5 0 1 0 0 3a1.5 1.5 0 0 0 0-3"
	}, null, -1)])]);
}
var share_default = markRaw({
	name: "bi-share",
	render: render$16
});
// ~icons/bi/cloud-upload
var _hoisted_1$15 = {
	class: "bi",
	viewBox: "0 0 16 16",
	width: "1em",
	height: "1em"
};
function render$15(_ctx, _cache) {
	return openBlock(), createElementBlock("svg", _hoisted_1$15, [..._cache[0] || (_cache[0] = [createElementVNode("g", {
		fill: "currentColor",
		"fill-rule": "evenodd"
	}, [createElementVNode("path", { d: "M4.406 1.342A5.53 5.53 0 0 1 8 0c2.69 0 4.923 2 5.166 4.579C14.758 4.804 16 6.137 16 7.773C16 9.569 14.502 11 12.687 11H10a.5.5 0 0 1 0-1h2.688C13.979 10 15 8.988 15 7.773c0-1.216-1.02-2.228-2.313-2.228h-.5v-.5C12.188 2.825 10.328 1 8 1a4.53 4.53 0 0 0-2.941 1.1c-.757.652-1.153 1.438-1.153 2.055v.448l-.445.049C2.064 4.805 1 5.952 1 7.318C1 8.785 2.23 10 3.781 10H6a.5.5 0 0 1 0 1H3.781C1.708 11 0 9.366 0 7.318c0-1.763 1.266-3.223 2.942-3.593c.143-.863.698-1.723 1.464-2.383" }), createElementVNode("path", { d: "M7.646 4.146a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1-.708.708L8.5 5.707V14.5a.5.5 0 0 1-1 0V5.707L5.354 7.854a.5.5 0 1 1-.708-.708z" })], -1)])]);
}
var cloud_upload_default = markRaw({
	name: "bi-cloud-upload",
	render: render$15
});
// src/docs/components/icon/buttons.vue
var _sfc_main$6 = {};
function _sfc_ssrRender$3(_ctx, _push, _parent, _attrs) {
	const _component_bi_cloud_upload = cloud_upload_default;
	const _component_bi_share = share_default;
	const _component_bi_trash = trash_default;
	const _component_bi_search = search_default;
	_push(`<div${ssrRenderAttrs(mergeProps({ class: "d-flex flex-wrap align-items-center gap-3" }, _attrs))} data-v-a68600fd><button type="button" class="btn btn-primary d-inline-flex align-items-center gap-2" data-v-a68600fd>`);
	_push(ssrRenderComponent(_component_bi_cloud_upload, { "aria-hidden": "true" }, null, _parent));
	_push(` 上传文件 </button><button type="button" class="btn btn-outline-secondary d-inline-flex align-items-center gap-2" data-v-a68600fd>`);
	_push(ssrRenderComponent(_component_bi_share, { "aria-hidden": "true" }, null, _parent));
	_push(` 分享 </button><button type="button" class="btn btn-outline-secondary d-inline-flex align-items-center justify-content-center btn-icon" aria-label="删除通知" data-v-a68600fd>`);
	_push(ssrRenderComponent(_component_bi_trash, { "aria-hidden": "true" }, null, _parent));
	_push(`</button><button type="button" class="btn btn-primary d-inline-flex align-items-center justify-content-center btn-icon" aria-label="搜索" data-v-a68600fd>`);
	_push(ssrRenderComponent(_component_bi_search, { "aria-hidden": "true" }, null, _parent));
	_push(`</button></div>`);
}
var _sfc_setup$6 = _sfc_main$6.setup;
_sfc_main$6.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/icon/buttons.vue");
	return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
var buttons_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$6, [["ssrRender", _sfc_ssrRender$3], ["__scopeId", "data-v-a68600fd"]]);
// ~icons/bi/alarm
var _hoisted_1$14 = {
	class: "bi",
	viewBox: "0 0 16 16",
	width: "1em",
	height: "1em"
};
function render$14(_ctx, _cache) {
	return openBlock(), createElementBlock("svg", _hoisted_1$14, [..._cache[0] || (_cache[0] = [createElementVNode("g", { fill: "currentColor" }, [createElementVNode("path", { d: "M8.5 5.5a.5.5 0 0 0-1 0v3.362l-1.429 2.38a.5.5 0 1 0 .858.515l1.5-2.5A.5.5 0 0 0 8.5 9z" }), createElementVNode("path", { d: "M6.5 0a.5.5 0 0 0 0 1H7v1.07a7.001 7.001 0 0 0-3.273 12.474l-.602.602a.5.5 0 0 0 .707.708l.746-.746A6.97 6.97 0 0 0 8 16a6.97 6.97 0 0 0 3.422-.892l.746.746a.5.5 0 0 0 .707-.708l-.601-.602A7.001 7.001 0 0 0 9 2.07V1h.5a.5.5 0 0 0 0-1zm1.038 3.018a6 6 0 0 1 .924 0a6 6 0 1 1-.924 0M0 3.5c0 .753.333 1.429.86 1.887A8.04 8.04 0 0 1 4.387 1.86A2.5 2.5 0 0 0 0 3.5M13.5 1c-.753 0-1.429.333-1.887.86a8.04 8.04 0 0 1 3.527 3.527A2.5 2.5 0 0 0 13.5 1" })], -1)])]);
}
var alarm_default = markRaw({
	name: "bi-alarm",
	render: render$14
});
// ~icons/bi/award
var _hoisted_1$13 = {
	class: "bi",
	viewBox: "0 0 16 16",
	width: "1em",
	height: "1em"
};
function render$13(_ctx, _cache) {
	return openBlock(), createElementBlock("svg", _hoisted_1$13, [..._cache[0] || (_cache[0] = [createElementVNode("g", { fill: "currentColor" }, [createElementVNode("path", { d: "M9.669.864L8 0L6.331.864l-1.858.282l-.842 1.68l-1.337 1.32L2.6 6l-.306 1.854l1.337 1.32l.842 1.68l1.858.282L8 12l1.669-.864l1.858-.282l.842-1.68l1.337-1.32L13.4 6l.306-1.854l-1.337-1.32l-.842-1.68zm1.196 1.193l.684 1.365l1.086 1.072L12.387 6l.248 1.506l-1.086 1.072l-.684 1.365l-1.51.229L8 10.874l-1.355-.702l-1.51-.229l-.684-1.365l-1.086-1.072L3.614 6l-.25-1.506l1.087-1.072l.684-1.365l1.51-.229L8 1.126l1.356.702z" }), createElementVNode("path", { d: "M4 11.794V16l4-1l4 1v-4.206l-2.018.306L8 13.126L6.018 12.1z" })], -1)])]);
}
var award_default = markRaw({
	name: "bi-award",
	render: render$13
});
// ~icons/bi/bookmark-star
var _hoisted_1$12 = {
	class: "bi",
	viewBox: "0 0 16 16",
	width: "1em",
	height: "1em"
};
function render$12(_ctx, _cache) {
	return openBlock(), createElementBlock("svg", _hoisted_1$12, [..._cache[0] || (_cache[0] = [createElementVNode("g", { fill: "currentColor" }, [createElementVNode("path", { d: "M7.84 4.1a.178.178 0 0 1 .32 0l.634 1.285a.18.18 0 0 0 .134.098l1.42.206c.145.021.204.2.098.303L9.42 6.993a.18.18 0 0 0-.051.158l.242 1.414a.178.178 0 0 1-.258.187l-1.27-.668a.18.18 0 0 0-.165 0l-1.27.668a.178.178 0 0 1-.257-.187l.242-1.414a.18.18 0 0 0-.05-.158l-1.03-1.001a.178.178 0 0 1 .098-.303l1.42-.206a.18.18 0 0 0 .134-.098z" }), createElementVNode("path", { d: "M2 2a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v13.5a.5.5 0 0 1-.777.416L8 13.101l-5.223 2.815A.5.5 0 0 1 2 15.5zm2-1a1 1 0 0 0-1 1v12.566l4.723-2.482a.5.5 0 0 1 .554 0L13 14.566V2a1 1 0 0 0-1-1z" })], -1)])]);
}
var bookmark_star_default = markRaw({
	name: "bi-bookmark-star",
	render: render$12
});
// ~icons/bi/envelope
var _hoisted_1$11 = {
	class: "bi",
	viewBox: "0 0 16 16",
	width: "1em",
	height: "1em"
};
function render$11(_ctx, _cache) {
	return openBlock(), createElementBlock("svg", _hoisted_1$11, [..._cache[0] || (_cache[0] = [createElementVNode("path", {
		fill: "currentColor",
		d: "M0 4a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2zm2-1a1 1 0 0 0-1 1v.217l7 4.2l7-4.2V4a1 1 0 0 0-1-1zm13 2.383l-4.708 2.825L15 11.105zm-.034 6.876l-5.64-3.471L8 9.583l-1.326-.795l-5.64 3.47A1 1 0 0 0 2 13h12a1 1 0 0 0 .966-.741M1 11.105l4.708-2.897L1 5.383z"
	}, null, -1)])]);
}
var envelope_default = markRaw({
	name: "bi-envelope",
	render: render$11
});
// ~icons/bi/gear
var _hoisted_1$10 = {
	class: "bi",
	viewBox: "0 0 16 16",
	width: "1em",
	height: "1em"
};
function render$10(_ctx, _cache) {
	return openBlock(), createElementBlock("svg", _hoisted_1$10, [..._cache[0] || (_cache[0] = [createElementVNode("g", { fill: "currentColor" }, [createElementVNode("path", { d: "M8 4.754a3.246 3.246 0 1 0 0 6.492a3.246 3.246 0 0 0 0-6.492M5.754 8a2.246 2.246 0 1 1 4.492 0a2.246 2.246 0 0 1-4.492 0" }), createElementVNode("path", { d: "M9.796 1.343c-.527-1.79-3.065-1.79-3.592 0l-.094.319a.873.873 0 0 1-1.255.52l-.292-.16c-1.64-.892-3.433.902-2.54 2.541l.159.292a.873.873 0 0 1-.52 1.255l-.319.094c-1.79.527-1.79 3.065 0 3.592l.319.094a.873.873 0 0 1 .52 1.255l-.16.292c-.892 1.64.901 3.434 2.541 2.54l.292-.159a.873.873 0 0 1 1.255.52l.094.319c.527 1.79 3.065 1.79 3.592 0l.094-.319a.873.873 0 0 1 1.255-.52l.292.16c1.64.893 3.434-.902 2.54-2.541l-.159-.292a.873.873 0 0 1 .52-1.255l.319-.094c1.79-.527 1.79-3.065 0-3.592l-.319-.094a.873.873 0 0 1-.52-1.255l.16-.292c.893-1.64-.902-3.433-2.541-2.54l-.292.159a.873.873 0 0 1-1.255-.52zm-2.633.283c.246-.835 1.428-.835 1.674 0l.094.319a1.873 1.873 0 0 0 2.693 1.115l.291-.16c.764-.415 1.6.42 1.184 1.185l-.159.292a1.873 1.873 0 0 0 1.116 2.692l.318.094c.835.246.835 1.428 0 1.674l-.319.094a1.873 1.873 0 0 0-1.115 2.693l.16.291c.415.764-.42 1.6-1.185 1.184l-.291-.159a1.873 1.873 0 0 0-2.693 1.116l-.094.318c-.246.835-1.428.835-1.674 0l-.094-.319a1.873 1.873 0 0 0-2.692-1.115l-.292.16c-.764.415-1.6-.42-1.184-1.185l.159-.291A1.873 1.873 0 0 0 1.945 8.93l-.319-.094c-.835-.246-.835-1.428 0-1.674l.319-.094A1.873 1.873 0 0 0 3.06 4.377l-.16-.292c-.415-.764.42-1.6 1.185-1.184l.292.159a1.873 1.873 0 0 0 2.692-1.115z" })], -1)])]);
}
var gear_default = markRaw({
	name: "bi-gear",
	render: render$10
});
// ~icons/bi/heart
var _hoisted_1$9 = {
	class: "bi",
	viewBox: "0 0 16 16",
	width: "1em",
	height: "1em"
};
function render$9(_ctx, _cache) {
	return openBlock(), createElementBlock("svg", _hoisted_1$9, [..._cache[0] || (_cache[0] = [createElementVNode("path", {
		fill: "currentColor",
		d: "m8 2.748l-.717-.737C5.6.281 2.514.878 1.4 3.053c-.523 1.023-.641 2.5.314 4.385c.92 1.815 2.834 3.989 6.286 6.357c3.452-2.368 5.365-4.542 6.286-6.357c.955-1.886.838-3.362.314-4.385C13.486.878 10.4.28 8.717 2.01zM8 15C-7.333 4.868 3.279-3.04 7.824 1.143q.09.083.176.171a3 3 0 0 1 .176-.17C12.72-3.042 23.333 4.867 8 15"
	}, null, -1)])]);
}
var heart_default = markRaw({
	name: "bi-heart",
	render: render$9
});
// ~icons/bi/house-door
var _hoisted_1$8 = {
	class: "bi",
	viewBox: "0 0 16 16",
	width: "1em",
	height: "1em"
};
function render$8(_ctx, _cache) {
	return openBlock(), createElementBlock("svg", _hoisted_1$8, [..._cache[0] || (_cache[0] = [createElementVNode("path", {
		fill: "currentColor",
		d: "M8.354 1.146a.5.5 0 0 0-.708 0l-6 6A.5.5 0 0 0 1.5 7.5v7a.5.5 0 0 0 .5.5h4.5a.5.5 0 0 0 .5-.5v-4h2v4a.5.5 0 0 0 .5.5H14a.5.5 0 0 0 .5-.5v-7a.5.5 0 0 0-.146-.354L13 5.793V2.5a.5.5 0 0 0-.5-.5h-1a.5.5 0 0 0-.5.5v1.293zM2.5 14V7.707l5.5-5.5l5.5 5.5V14H10v-4a.5.5 0 0 0-.5-.5h-3a.5.5 0 0 0-.5.5v4z"
	}, null, -1)])]);
}
var house_door_default = markRaw({
	name: "bi-house-door",
	render: render$8
});
// ~icons/bi/person
var _hoisted_1$7 = {
	class: "bi",
	viewBox: "0 0 16 16",
	width: "1em",
	height: "1em"
};
function render$7(_ctx, _cache) {
	return openBlock(), createElementBlock("svg", _hoisted_1$7, [..._cache[0] || (_cache[0] = [createElementVNode("path", {
		fill: "currentColor",
		d: "M8 8a3 3 0 1 0 0-6a3 3 0 0 0 0 6m2-3a2 2 0 1 1-4 0a2 2 0 0 1 4 0m4 8c0 1-1 1-1 1H3s-1 0-1-1s1-4 6-4s6 3 6 4m-1-.004c-.001-.246-.154-.986-.832-1.664C11.516 10.68 10.289 10 8 10s-3.516.68-4.168 1.332c-.678.678-.83 1.418-.832 1.664z"
	}, null, -1)])]);
}
var person_default = markRaw({
	name: "bi-person",
	render: render$7
});
// ~icons/bi/shield-check
var _hoisted_1$6 = {
	class: "bi",
	viewBox: "0 0 16 16",
	width: "1em",
	height: "1em"
};
function render$6(_ctx, _cache) {
	return openBlock(), createElementBlock("svg", _hoisted_1$6, [..._cache[0] || (_cache[0] = [createElementVNode("g", { fill: "currentColor" }, [createElementVNode("path", { d: "M5.338 1.59a61 61 0 0 0-2.837.856a.48.48 0 0 0-.328.39c-.554 4.157.726 7.19 2.253 9.188a10.7 10.7 0 0 0 2.287 2.233c.346.244.652.42.893.533q.18.085.293.118a1 1 0 0 0 .101.025a1 1 0 0 0 .1-.025q.114-.034.294-.118c.24-.113.547-.29.893-.533a10.7 10.7 0 0 0 2.287-2.233c1.527-1.997 2.807-5.031 2.253-9.188a.48.48 0 0 0-.328-.39c-.651-.213-1.75-.56-2.837-.855C9.552 1.29 8.531 1.067 8 1.067c-.53 0-1.552.223-2.662.524zM5.072.56C6.157.265 7.31 0 8 0s1.843.265 2.928.56c1.11.3 2.229.655 2.887.87a1.54 1.54 0 0 1 1.044 1.262c.596 4.477-.787 7.795-2.465 9.99a11.8 11.8 0 0 1-2.517 2.453a7 7 0 0 1-1.048.625c-.28.132-.581.24-.829.24s-.548-.108-.829-.24a7 7 0 0 1-1.048-.625a11.8 11.8 0 0 1-2.517-2.453C1.928 10.487.545 7.169 1.141 2.692A1.54 1.54 0 0 1 2.185 1.43A63 63 0 0 1 5.072.56" }), createElementVNode("path", { d: "M10.854 5.146a.5.5 0 0 1 0 .708l-3 3a.5.5 0 0 1-.708 0l-1.5-1.5a.5.5 0 1 1 .708-.708L7.5 7.793l2.646-2.647a.5.5 0 0 1 .708 0" })], -1)])]);
}
var shield_check_default = markRaw({
	name: "bi-shield-check",
	render: render$6
});
// src/docs/components/icon/gallery.vue
var _sfc_main$5 = {
	__name: "gallery",
	__ssrInlineRender: true,
	setup(__props) {
		const icons = [
			{
				name: "house-door",
				icon: markRaw(house_door_default)
			},
			{
				name: "search",
				icon: markRaw(search_default)
			},
			{
				name: "person",
				icon: markRaw(person_default)
			},
			{
				name: "gear",
				icon: markRaw(gear_default)
			},
			{
				name: "heart",
				icon: markRaw(heart_default)
			},
			{
				name: "bookmark-star",
				icon: markRaw(bookmark_star_default)
			},
			{
				name: "envelope",
				icon: markRaw(envelope_default)
			},
			{
				name: "award",
				icon: markRaw(award_default)
			},
			{
				name: "alarm",
				icon: markRaw(alarm_default)
			},
			{
				name: "shield-check",
				icon: markRaw(shield_check_default)
			},
			{
				name: "sun",
				icon: markRaw(sun_default)
			},
			{
				name: "arrow-repeat",
				icon: markRaw(arrow_repeat_default)
			}
		];
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "d-flex flex-wrap gap-2" }, _attrs))}><!--[-->`);
			ssrRenderList(icons, (item) => {
				_push(`<div class="border rounded text-center p-3" style="width:7.25rem;">`);
				ssrRenderVNode(_push, createVNode(resolveDynamicComponent(item.icon), {
					class: "fs-2 d-block mx-auto mb-2",
					"aria-hidden": "true"
				}, null), _parent);
				_push(`<span class="small font-monospace text-body-secondary">${ssrInterpolate(item.name)}</span></div>`);
			});
			_push(`<!--]--></div>`);
		};
	}
};
var _sfc_setup$5 = _sfc_main$5.setup;
_sfc_main$5.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/icon/gallery.vue");
	return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
// ~icons/bi/heart-fill
var _hoisted_1$5 = {
	class: "bi",
	viewBox: "0 0 16 16",
	width: "1em",
	height: "1em"
};
function render$5(_ctx, _cache) {
	return openBlock(), createElementBlock("svg", _hoisted_1$5, [..._cache[0] || (_cache[0] = [createElementVNode("path", {
		fill: "currentColor",
		"fill-rule": "evenodd",
		d: "M8 1.314C12.438-3.248 23.534 4.735 8 15C-7.534 4.736 3.562-3.248 8 1.314"
	}, null, -1)])]);
}
var heart_fill_default = markRaw({
	name: "bi-heart-fill",
	render: render$5
});
// src/docs/components/icon/interaction.vue
var _sfc_main$4 = {
	__name: "interaction",
	__ssrInlineRender: true,
	setup(__props) {
		const liked = ref(false);
		return (_ctx, _push, _parent, _attrs) => {
			const _component_bi_heart_fill = heart_fill_default;
			const _component_bi_heart = heart_default;
			_push(`<div${ssrRenderAttrs(mergeProps({
				class: "card",
				style: { "max-width": "24rem" }
			}, _attrs))}><img src="https://picsum.photos/id/112/800/400" class="card-img-top" height="180" alt="Bootstrap 示例图片"><div class="card-body d-flex justify-content-between align-items-start gap-3"><div><h5 class="card-title">自然风景</h5><p class="card-text text-body-secondary">查看图片详情时，可将喜欢的内容加入收藏。</p></div><button type="button" class="${ssrRenderClass([liked.value ? "btn-danger" : "btn-outline-secondary", "btn d-inline-flex align-items-center gap-2 flex-shrink-0"])}"${ssrRenderAttr("aria-pressed", liked.value)} aria-label="收藏">`);
			if (liked.value) _push(ssrRenderComponent(_component_bi_heart_fill, { "aria-hidden": "true" }, null, _parent));
			else _push(ssrRenderComponent(_component_bi_heart, { "aria-hidden": "true" }, null, _parent));
			_push(` ${ssrInterpolate(liked.value ? "已收藏" : "收藏")}</button></div></div>`);
		};
	}
};
var _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/icon/interaction.vue");
	return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
// ~icons/bi/grid
var _hoisted_1$4 = {
	class: "bi",
	viewBox: "0 0 16 16",
	width: "1em",
	height: "1em"
};
function render$4(_ctx, _cache) {
	return openBlock(), createElementBlock("svg", _hoisted_1$4, [..._cache[0] || (_cache[0] = [createElementVNode("path", {
		fill: "currentColor",
		d: "M1 2.5A1.5 1.5 0 0 1 2.5 1h3A1.5 1.5 0 0 1 7 2.5v3A1.5 1.5 0 0 1 5.5 7h-3A1.5 1.5 0 0 1 1 5.5zM2.5 2a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 .5-.5v-3a.5.5 0 0 0-.5-.5zm6.5.5A1.5 1.5 0 0 1 10.5 1h3A1.5 1.5 0 0 1 15 2.5v3A1.5 1.5 0 0 1 13.5 7h-3A1.5 1.5 0 0 1 9 5.5zm1.5-.5a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 .5-.5v-3a.5.5 0 0 0-.5-.5zM1 10.5A1.5 1.5 0 0 1 2.5 9h3A1.5 1.5 0 0 1 7 10.5v3A1.5 1.5 0 0 1 5.5 15h-3A1.5 1.5 0 0 1 1 13.5zm1.5-.5a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 .5-.5v-3a.5.5 0 0 0-.5-.5zm6.5.5A1.5 1.5 0 0 1 10.5 9h3a1.5 1.5 0 0 1 1.5 1.5v3a1.5 1.5 0 0 1-1.5 1.5h-3A1.5 1.5 0 0 1 9 13.5zm1.5-.5a.5.5 0 0 0-.5.5v3a.5.5 0 0 0 .5.5h3a.5.5 0 0 0 .5-.5v-3a.5.5 0 0 0-.5-.5z"
	}, null, -1)])]);
}
var grid_default = markRaw({
	name: "bi-grid",
	render: render$4
});
// src/docs/components/icon/size-and-color.vue
var _sfc_main$3 = {};
function _sfc_ssrRender$2(_ctx, _push, _parent, _attrs) {
	const _component_bi_grid = grid_default;
	_push(`<div${ssrRenderAttrs(mergeProps({ class: "d-flex flex-wrap align-items-center gap-4" }, _attrs))}>`);
	_push(ssrRenderComponent(_component_bi_grid, {
		class: "text-primary",
		"aria-hidden": "true"
	}, null, _parent));
	_push(ssrRenderComponent(_component_bi_grid, {
		class: "fs-2 text-success",
		"aria-hidden": "true"
	}, null, _parent));
	_push(ssrRenderComponent(_component_bi_grid, {
		class: "fs-1 text-danger",
		"aria-hidden": "true"
	}, null, _parent));
	_push(ssrRenderComponent(_component_bi_grid, {
		class: "text-primary",
		style: { "font-size": "2.5rem" },
		"aria-hidden": "true"
	}, null, _parent));
	_push(ssrRenderComponent(_component_bi_grid, {
		class: "text-warning-emphasis",
		style: { "font-size": "3rem" },
		"aria-hidden": "true"
	}, null, _parent));
	_push(`</div>`);
}
var _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/icon/size-and-color.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var size_and_color_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$3, [["ssrRender", _sfc_ssrRender$2]]);
// ~icons/bi/3-circle-fill
var _hoisted_1$3 = {
	class: "bi",
	viewBox: "0 0 16 16",
	width: "1em",
	height: "1em"
};
function render$3(_ctx, _cache) {
	return openBlock(), createElementBlock("svg", _hoisted_1$3, [..._cache[0] || (_cache[0] = [createElementVNode("path", {
		fill: "currentColor",
		d: "M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0m-8.082.414c.92 0 1.535.54 1.541 1.318c.012.791-.615 1.36-1.588 1.354c-.861-.006-1.482-.469-1.54-1.066H5.104c.047 1.177 1.05 2.144 2.754 2.144c1.653 0 2.954-.937 2.93-2.396c-.023-1.278-1.031-1.846-1.734-1.916v-.07c.597-.1 1.505-.739 1.482-1.876c-.03-1.177-1.043-2.074-2.637-2.062c-1.675.006-2.59.984-2.625 2.12h1.248c.036-.556.557-1.054 1.348-1.054c.785 0 1.348.486 1.348 1.195c.006.715-.563 1.237-1.342 1.237h-.838v1.072h.879Z"
	}, null, -1)])]);
}
var _3_circle_fill_default = markRaw({
	name: "bi-3-circle-fill",
	render: render$3
});
// ~icons/bi/2-circle
var _hoisted_1$2 = {
	class: "bi",
	viewBox: "0 0 16 16",
	width: "1em",
	height: "1em"
};
function render$2(_ctx, _cache) {
	return openBlock(), createElementBlock("svg", _hoisted_1$2, [..._cache[0] || (_cache[0] = [createElementVNode("path", {
		fill: "currentColor",
		d: "M1 8a7 7 0 1 0 14 0A7 7 0 0 0 1 8m15 0A8 8 0 1 1 0 8a8 8 0 0 1 16 0M6.646 6.24v.07H5.375v-.064c0-1.213.879-2.402 2.637-2.402c1.582 0 2.613.949 2.613 2.215c0 1.002-.6 1.667-1.287 2.43l-.096.107l-1.974 2.22v.077h3.498V12H5.422v-.832l2.97-3.293c.434-.475.903-1.008.903-1.705c0-.744-.557-1.236-1.313-1.236c-.843 0-1.336.615-1.336 1.306"
	}, null, -1)])]);
}
var _2_circle_default = markRaw({
	name: "bi-2-circle",
	render: render$2
});
// ~icons/bi/1-circle
var _hoisted_1$1 = {
	class: "bi",
	viewBox: "0 0 16 16",
	width: "1em",
	height: "1em"
};
function render$1(_ctx, _cache) {
	return openBlock(), createElementBlock("svg", _hoisted_1$1, [..._cache[0] || (_cache[0] = [createElementVNode("path", {
		fill: "currentColor",
		d: "M1 8a7 7 0 1 0 14 0A7 7 0 0 0 1 8m15 0A8 8 0 1 1 0 8a8 8 0 0 1 16 0M9.283 4.002V12H7.971V5.338h-.065L6.072 6.656V5.385l1.899-1.383z"
	}, null, -1)])]);
}
var _1_circle_default = markRaw({
	name: "bi-1-circle",
	render: render$1
});
// src/docs/components/icon/usage.vue
var _sfc_main$2 = {};
function _sfc_ssrRender$1(_ctx, _push, _parent, _attrs) {
	const _component_bi_1_circle = _1_circle_default;
	const _component_bi_2_circle = _2_circle_default;
	const _component_bi_3_circle_fill = _3_circle_fill_default;
	const _component_bi_heart_fill = heart_fill_default;
	_push(`<div${ssrRenderAttrs(mergeProps({ class: "hstack gap-3 flex-wrap" }, _attrs))}>`);
	_push(ssrRenderComponent(_component_bi_1_circle, null, null, _parent));
	_push(ssrRenderComponent(_component_bi_2_circle, { class: "text-success fs-2" }, null, _parent));
	_push(ssrRenderComponent(_component_bi_3_circle_fill, { class: "text-primary fs-1" }, null, _parent));
	_push(ssrRenderComponent(_component_bi_heart_fill, { class: "text-danger fs-1" }, null, _parent));
	_push(`</div>`);
}
var _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/icon/usage.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var usage_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$2, [["ssrRender", _sfc_ssrRender$1]]);
// ~icons/bi/telephone
var _hoisted_1 = {
	class: "bi",
	viewBox: "0 0 16 16",
	width: "1em",
	height: "1em"
};
function render(_ctx, _cache) {
	return openBlock(), createElementBlock("svg", _hoisted_1, [..._cache[0] || (_cache[0] = [createElementVNode("path", {
		fill: "currentColor",
		d: "M3.654 1.328a.678.678 0 0 0-1.015-.063L1.605 2.3c-.483.484-.661 1.169-.45 1.77a17.6 17.6 0 0 0 4.168 6.608a17.6 17.6 0 0 0 6.608 4.168c.601.211 1.286.033 1.77-.45l1.034-1.034a.678.678 0 0 0-.063-1.015l-2.307-1.794a.68.68 0 0 0-.58-.122l-2.19.547a1.75 1.75 0 0 1-1.657-.459L5.482 8.062a1.75 1.75 0 0 1-.46-1.657l.548-2.19a.68.68 0 0 0-.122-.58zM1.884.511a1.745 1.745 0 0 1 2.612.163L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.68.68 0 0 0 .178.643l2.457 2.457a.68.68 0 0 0 .644.178l2.189-.547a1.75 1.75 0 0 1 1.494.315l2.306 1.794c.829.645.905 1.87.163 2.611l-1.034 1.034c-.74.74-1.846 1.065-2.877.702a18.6 18.6 0 0 1-7.01-4.42a18.6 18.6 0 0 1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877z"
	}, null, -1)])]);
}
var telephone_default = markRaw({
	name: "bi-telephone",
	render
});
// src/docs/components/icon/with-text.vue
var _sfc_main$1 = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
	const _component_bi_envelope = envelope_default;
	const _component_bi_telephone = telephone_default;
	const _component_bi_exclamation_circle_fill = exclamation_circle_fill_default;
	_push(`<!--[--><p>`);
	_push(ssrRenderComponent(_component_bi_envelope, {
		"aria-hidden": "true",
		class: "me-2"
	}, null, _parent));
	_push(`contact@example.com</p><p>`);
	_push(ssrRenderComponent(_component_bi_telephone, {
		class: "text-primary me-2",
		"aria-hidden": "true"
	}, null, _parent));
	_push(`联系我们：<a href="tel:+1234567890">+1 (234) 567-890</a></p><p class="text-danger">`);
	_push(ssrRenderComponent(_component_bi_exclamation_circle_fill, {
		class: "me-2",
		"aria-hidden": "true"
	}, null, _parent));
	_push(`请检查输入的内容后重试。</p><!--]-->`);
}
var _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/icon/with-text.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var with_text_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$1, [["ssrRender", _sfc_ssrRender]]);
// src/docs/components/icon/buttons.vue?raw
var buttons_default = "<template>\r\n  <div class=\"d-flex flex-wrap align-items-center gap-3\">\r\n    <button type=\"button\" class=\"btn btn-primary d-inline-flex align-items-center gap-2\">\r\n      <bi-cloud-upload aria-hidden=\"true\" />\r\n      上传文件\r\n    </button>\r\n    <button type=\"button\" class=\"btn btn-outline-secondary d-inline-flex align-items-center gap-2\">\r\n      <bi-share aria-hidden=\"true\" />\r\n      分享\r\n    </button>\r\n    <button type=\"button\" class=\"btn btn-outline-secondary d-inline-flex align-items-center justify-content-center btn-icon\" aria-label=\"删除通知\">\r\n      <bi-trash aria-hidden=\"true\" />\r\n    </button>\r\n    <button type=\"button\" class=\"btn btn-primary d-inline-flex align-items-center justify-content-center btn-icon\" aria-label=\"搜索\">\r\n      <bi-search aria-hidden=\"true\" />\r\n    </button>\r\n  </div>\r\n</template>\r\n\r\n<style scoped>\r\n.btn-icon {\r\n  padding: 0.5625rem;\r\n}\r\n</style>\r\n";
// src/docs/components/icon/gallery.vue?raw
var gallery_default = "<template>\r\n  <div class=\"d-flex flex-wrap gap-2\">\r\n    <div v-for=\"item in icons\" :key=\"item.name\" class=\"border rounded text-center p-3\" style=\"width: 7.25rem\">\r\n      <component :is=\"item.icon\" class=\"fs-2 d-block mx-auto mb-2\" aria-hidden=\"true\" />\r\n      <span class=\"small font-monospace text-body-secondary\">{{ item.name }}</span>\r\n    </div>\r\n  </div>\r\n</template>\r\n\r\n<script setup>\r\nimport { markRaw } from 'vue';\r\nimport IconAlarm from '~icons/bi/alarm';\r\nimport IconArrowRepeat from '~icons/bi/arrow-repeat';\r\nimport IconAward from '~icons/bi/award';\r\nimport IconBookmarkStar from '~icons/bi/bookmark-star';\r\nimport IconEnvelope from '~icons/bi/envelope';\r\nimport IconGear from '~icons/bi/gear';\r\nimport IconHeart from '~icons/bi/heart';\r\nimport IconHouseDoor from '~icons/bi/house-door';\r\nimport IconPerson from '~icons/bi/person';\r\nimport IconSearch from '~icons/bi/search';\r\nimport IconShieldCheck from '~icons/bi/shield-check';\r\nimport IconSun from '~icons/bi/sun';\r\n\r\nconst icons = [\r\n  { name: 'house-door', icon: markRaw(IconHouseDoor) },\r\n  { name: 'search', icon: markRaw(IconSearch) },\r\n  { name: 'person', icon: markRaw(IconPerson) },\r\n  { name: 'gear', icon: markRaw(IconGear) },\r\n  { name: 'heart', icon: markRaw(IconHeart) },\r\n  { name: 'bookmark-star', icon: markRaw(IconBookmarkStar) },\r\n  { name: 'envelope', icon: markRaw(IconEnvelope) },\r\n  { name: 'award', icon: markRaw(IconAward) },\r\n  { name: 'alarm', icon: markRaw(IconAlarm) },\r\n  { name: 'shield-check', icon: markRaw(IconShieldCheck) },\r\n  { name: 'sun', icon: markRaw(IconSun) },\r\n  { name: 'arrow-repeat', icon: markRaw(IconArrowRepeat) }\r\n];\r\n<\/script>\r\n";
// src/docs/components/icon/interaction.vue?raw
var interaction_default = "<template>\r\n  <div class=\"card\" style=\"max-width: 24rem\">\r\n    <img src=\"https://picsum.photos/id/112/800/400\" class=\"card-img-top\" height=\"180\" alt=\"Bootstrap 示例图片\" />\r\n    <div class=\"card-body d-flex justify-content-between align-items-start gap-3\">\r\n      <div>\r\n        <h5 class=\"card-title\">自然风景</h5>\r\n        <p class=\"card-text text-body-secondary\">查看图片详情时，可将喜欢的内容加入收藏。</p>\r\n      </div>\r\n      <button\r\n        type=\"button\"\r\n        class=\"btn d-inline-flex align-items-center gap-2 flex-shrink-0\"\r\n        :class=\"liked ? 'btn-danger' : 'btn-outline-secondary'\"\r\n        :aria-pressed=\"liked\"\r\n        aria-label=\"收藏\"\r\n        @click=\"liked = !liked\"\r\n      >\r\n        <bi-heart-fill v-if=\"liked\" aria-hidden=\"true\" />\r\n        <bi-heart v-else aria-hidden=\"true\" />\r\n        {{ liked ? '已收藏' : '收藏' }}\r\n      </button>\r\n    </div>\r\n  </div>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst liked = ref(false);\r\n<\/script>\r\n";
// src/docs/components/icon/size-and-color.vue?raw
var size_and_color_default = "<template>\r\n  <div class=\"d-flex flex-wrap align-items-center gap-4\">\r\n    <bi-grid class=\"text-primary\" aria-hidden=\"true\" />\r\n    <bi-grid class=\"fs-2 text-success\" aria-hidden=\"true\" />\r\n    <bi-grid class=\"fs-1 text-danger\" aria-hidden=\"true\" />\r\n    <bi-grid class=\"text-primary\" style=\"font-size: 2.5rem\" aria-hidden=\"true\" />\r\n    <bi-grid class=\"text-warning-emphasis\" style=\"font-size: 3rem\" aria-hidden=\"true\" />\r\n  </div>\r\n</template>\r\n";
// src/docs/components/icon/usage.vue?raw
var usage_default = "<template>\r\n  <div class=\"hstack gap-3 flex-wrap\">\r\n    <bi-1-circle />\r\n    <bi-2-circle class=\"text-success fs-2\" />\r\n    <bi-3-circle-fill class=\"text-primary fs-1\" />\r\n    <bi-heart-fill class=\"text-danger fs-1\" />\r\n  </div>\r\n</template>\r\n";
// src/docs/components/icon/with-text.vue?raw
var with_text_default = "<template>\r\n  <p><bi-envelope aria-hidden=\"true\" class=\"me-2\" />contact@example.com</p>\r\n  <p><bi-telephone class=\"text-primary me-2\" aria-hidden=\"true\" />联系我们：<a href=\"tel:+1234567890\">+1 (234) 567-890</a></p>\r\n  <p class=\"text-danger\"><bi-exclamation-circle-fill class=\"me-2\" aria-hidden=\"true\" />请检查输入的内容后重试。</p>\r\n</template>\r\n";
// src/docs/components/icon/index.vue
var title = "图标";
var description = "使用 Bootstrap Icons 的 SVG 图标，并为界面补充尺寸、配色、图文按钮与交互状态示例。";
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
			_push(`<!--[--><article class="docs-content"><h1>${ssrInterpolate(title)}</h1><p class="lead">${ssrInterpolate(description)}</p><div class="docs-callout docs-callout-info"> 图标使用 <a href="https://icons.getbootstrap.com/" target="_blank" rel="noopener noreferrer">Bootstrap Icons</a> 的 SVG，本组件库未提供额外的 Vue 图标组件。 示例通过 <code>unplugin-icons</code> 将图标按需编译为 Vue 组件。 </div><h2 id="usage">如何使用<a class="anchor-link" href="#usage" aria-label="如何使用"></a></h2><p> 使用 <code>unplugin-icons</code> 方式按需打包，只有你实际用到的图标才会进入最终构建产物，适合大多数 Vite 项目。 本库已经包含上述图标样式时，可跳过下面的 CSS 步骤；未使用本库样式时，需要为图标自行添加 <code>.bi</code> 类。 </p><ol class="ps-3"><li><p><strong>安装依赖</strong></p>`);
			_push(ssrRenderComponent(_sfc_main$7, {
				code: "npm i -D unplugin-icons unplugin-vue-components @iconify-json/bi",
				lang: "shell"
			}, null, _parent));
			_push(`<p><code>@iconify-json/bi</code> 提供图标数据和 TypeScript 类型；如使用 TypeScript，可在 <code>tsconfig.json</code> 的 <code>compilerOptions.types</code> 中添加 <code>&quot;unplugin-icons/types/vue&quot;</code>。 </p></li><li><p><strong>配置 <code>vite.config.js</code></strong></p>`);
			_push(ssrRenderComponent(_sfc_main$7, {
				code: unref(vite_config_default),
				lang: "javascript"
			}, null, _parent));
			_push(`<p><code>default-class</code> 让所有生成的图标默认带有 <code>.bi</code> 类。示例采用自动导入，模板中写 <code>&lt;bi-heart-fill /&gt;</code>，对应图标名为 <code>heart-fill</code>；也可以在脚本中导入 <code>import IconHeartFill from &#39;~icons/bi/heart-fill&#39;;</code>，然后使用 <code>&lt;IconHeartFill /&gt;</code>。 </p></li><li><p><strong>在 CSS 中添加 <code>.bi</code> 样式类</strong></p>`);
			_push(ssrRenderComponent(_sfc_main$7, {
				code: ".bi {\r\n  width: 1em;\r\n  height: 1em;\r\n  line-height: 1;\r\n  display: inline-block;\r\n  vertical-align: -0.125em;\r\n  fill: currentColor;\r\n}",
				lang: "css"
			}, null, _parent));
			_push(`<p>图标宽高为 <code>1em</code>，会跟随所在文字的字号缩放；<code>fill: currentColor</code> 使其继承文字颜色。</p></li><li><p><strong>在模板中使用</strong></p><div class="docs-example">`);
			_push(ssrRenderComponent(usage_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$7, { code: unref(usage_default) }, null, _parent));
			_push(`<p>以上是部分示例图标，更多图标请查阅 <a href="https://icons.getbootstrap.com/" target="_blank" rel="noopener noreferrer">Bootstrap Icons</a>。</p></li></ol><h2 id="size-and-color">尺寸与颜色<a class="anchor-link" href="#size-and-color" aria-label="尺寸与颜色"></a></h2><p> 使用 Bootstrap 的 <code>.fs-1</code>、<code>.fs-2</code> 等工具类设置字号即可改变图标大小，也可使用内联样式设置 <code>font-size</code>。 使用 <code>.text-primary</code>、<code>.text-success</code> 等文字颜色工具类即可修改图标颜色。示例中的默认大小与周围正文一致。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(size_and_color_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$7, { code: unref(size_and_color_default) }, null, _parent));
			_push(`<h2 id="with-text">图文组合<a class="anchor-link" href="#with-text" aria-label="图文组合"></a></h2><p> 将图标放在文字前，并添加 <code>.me-1</code>、<code>.me-2</code> 等间距工具类，即可调整图标与文字的间隔。图标与文字会一起换行。 只用于装饰的图标应标记 <code>aria-hidden=&quot;true&quot;</code>；仅靠图标表达含义的按钮需要提供文字或辅助技术可读的名称。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(with_text_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$7, { code: unref(with_text_default) }, null, _parent));
			_push(`<h2 id="buttons">按钮中的图标<a class="anchor-link" href="#buttons" aria-label="按钮中的图标"></a></h2><p> 在按钮中放图标时，以 <code>.btn</code> 和颜色、样式类为基础，并通过 <code>.d-inline-flex.align-items-center.gap-2</code> 居中内容并控制图标与文字的间隔。 只有图标的按钮请使用 <code>aria-label</code>，避免用图标本身充当可读名称。下方搜索按钮仅用于展示，点击不会执行搜索。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(buttons_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$7, { code: unref(buttons_default) }, null, _parent));
			_push(`<h2 id="interaction">交互状态<a class="anchor-link" href="#interaction" aria-label="交互状态"></a></h2><p> 收藏等可切换图标可以同时切换实心和描边版本。通过 <code>aria-pressed</code> 表示收藏状态，配合 <code>aria-label</code> 说明操作；装饰图标无需再次被读出。 点击右侧按钮可切换收藏，图片为外部占位资源。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$4, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$7, { code: unref(interaction_default) }, null, _parent));
			_push(`<h2 id="gallery">常用图标<a class="anchor-link" href="#gallery" aria-label="常用图标"></a></h2><p> 以下图标覆盖导航、操作、反馈和社交等常见用途，名称遵循 Bootstrap Icons 的命名。可在 <a href="https://icons.getbootstrap.com/" target="_blank" rel="noopener noreferrer">Bootstrap Icons</a> 中查找更多图标。图标是独立导入的 Vue 组件：若在数组中动态组合，可用 <code>markRaw()</code> 或 <code>&lt;component :is=&quot;icon&quot; /&gt;</code> 渲染，并以图标名称作为 <code>key</code>。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$5, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$7, { code: unref(gallery_default) }, null, _parent));
			_push(`<h2 id="accessibility">可访问性<a class="anchor-link" href="#accessibility" aria-label="可访问性"></a></h2><p> 图标默认只有 SVG 图形，没有文字。与可见标签搭配使用时，为图标添加 <code>aria-hidden=&quot;true&quot;</code>；只有图标的交互控件应提供描述用途的 <code>aria-label</code>。不要同时给纯装饰图标添加可读名称，否则辅助技术可能重复读出。图标可以作为文字颜色和字号的参照，例如错误反馈可使用 <code>.text-danger</code>，但状态不能仅依赖颜色区分。 </p><p> 图标可用于日常界面操作，但本页只演示静态图标和收藏状态，不包含路由、网络请求或业务逻辑。了解图标集及命名可查阅 <a href="https://icons.getbootstrap.com/" target="_blank" rel="noopener noreferrer">Bootstrap Icons 官方图标库</a>。 </p>`);
			_push(ssrRenderComponent(_sfc_main$8, null, null, _parent));
			_push(`</article><nav${ssrRenderAttrs(mergeProps({
				class: "docs-toc",
				"aria-label": "本页目录"
			}, ssrGetDirectiveProps(_ctx, _directive_scrollspy)))}><ul><li><a href="#usage">如何使用</a></li><li><a href="#size-and-color">尺寸与颜色</a></li><li><a href="#with-text">图文组合</a></li><li><a href="#buttons">按钮中的图标</a></li><li><a href="#interaction">交互状态</a></li><li><a href="#gallery">常用图标</a></li><li><a href="#accessibility">可访问性</a></li></ul></nav><!--]-->`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/icon/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export { _sfc_main as default };
