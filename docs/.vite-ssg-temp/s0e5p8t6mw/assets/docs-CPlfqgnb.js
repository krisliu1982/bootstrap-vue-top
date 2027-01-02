import { Fragment, createBlock, createElementBlock, createElementVNode, createVNode, markRaw, onMounted, openBlock, ref, renderList, resolveComponent, toDisplayString, unref, useSSRContext, withCtx } from "vue";
import { ssrInterpolate, ssrRenderComponent, ssrRenderList } from "vue/server-renderer";
import { u as data_default } from "../main.mjs";
// ~icons/bi/list
var _hoisted_1 = {
	class: "bi",
	viewBox: "0 0 16 16",
	width: "1em",
	height: "1em"
};
function render(_ctx, _cache) {
	return openBlock(), createElementBlock("svg", _hoisted_1, [..._cache[0] || (_cache[0] = [createElementVNode("path", {
		fill: "currentColor",
		"fill-rule": "evenodd",
		d: "M2.5 12a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5"
	}, null, -1)])]);
}
var list_default = markRaw({
	name: "bi-list",
	render
});
// src/docs.vue
var _sfc_main = {
	__name: "docs",
	__ssrInlineRender: true,
	setup(__props) {
		const offcanvasSidebarRef = ref(null);
		const sidebarRef = ref(null);
		onMounted(() => {
			sidebarRef.value.addEventListener("click", function(e) {
				e.preventDefault();
				if (window.innerWidth < 992) offcanvasSidebarRef.value.toggle();
			});
			const dropdown = document.getElementById("dropdown-toc");
			dropdown.addEventListener("show.bs.dropdown", (event) => {
				if (document.querySelector("nav.docs-toc>ul")) document.getElementById("dropdown-menu-toc").appendChild(document.querySelector("nav.docs-toc>ul"));
				else document.getElementById("dropdown-menu-toc").innerHTML = `<p class="p-3">Not Toc</p>`;
			});
			dropdown.addEventListener("hide.bs.dropdown", (event) => {
				if (document.querySelector("nav.docs-toc")) document.querySelector("nav.docs-toc").appendChild(document.querySelector("#dropdown-menu-toc>ul"));
			});
		});
		return (_ctx, _push, _parent, _attrs) => {
			const _component_bi_list = list_default;
			const _component_bv_offcanvas = resolveComponent("bv-offcanvas");
			const _component_RouterLink = resolveComponent("RouterLink");
			const _component_router_view = resolveComponent("router-view");
			_push(`<!--[--><div class="sticky-top bg-body-tertiary border-bottom border-body d-lg-none"><div class="container-xxl"><div class="d-flex justify-content-between align-items-center py-2"><a href="#" role="button" class="link-body-emphasis text-decoration-none">`);
			_push(ssrRenderComponent(_component_bi_list, null, null, _parent));
			_push(` 菜单</a><div class="dropdown" id="dropdown-toc"><a href="#" role="button" class="link-body-emphasis text-decoration-none dropdown-toggle" data-bs-toggle="dropdown" aria-expanded="false">本页目录</a><nav class="dropdown-menu" style="max-height:75vh;overflow-y:auto;" id="dropdown-menu-toc"></nav></div></div></div></div><div class="container-xxl"><div class="docs-layout">`);
			_push(ssrRenderComponent(_component_bv_offcanvas, {
				ref_key: "offcanvasSidebarRef",
				ref: offcanvasSidebarRef,
				title: "文档菜单",
				"offcanvas-class": "offcanvas-lg offcanvas-start docs-sidebar",
				"offcanvas-style": "--bs-offcanvas-width: 75vw;"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<ul class="list-unstyled"${_scopeId}><!--[-->`);
						ssrRenderList(unref(data_default).docSidebar, (t) => {
							_push(`<li class="mb-4"${_scopeId}><h6 class="fw-bold ms-1"${_scopeId}>${ssrInterpolate(t["zh-CN"])}</h6><ul class="list-unstyled"${_scopeId}><!--[-->`);
							ssrRenderList(t.pages, (tt) => {
								_push(`<li${_scopeId}>`);
								_push(ssrRenderComponent(_component_RouterLink, {
									to: `/docs/${t.slug}/${tt.slug}`,
									class: "docs-sidebar-link small d-flex align-items-center",
									"exact-active-class": "active"
								}, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`<span${_scopeId}>${ssrInterpolate(tt["zh-CN"])}</span><span class="small ms-1"${_scopeId}>${ssrInterpolate(tt.title)}</span>`);
										else return [createVNode("span", null, toDisplayString(tt["zh-CN"]), 1), createVNode("span", { class: "small ms-1" }, toDisplayString(tt.title), 1)];
									}),
									_: 2
								}, _parent, _scopeId));
								_push(`</li>`);
							});
							_push(`<!--]--></ul></li>`);
						});
						_push(`<!--]--></ul>`);
					} else return [createVNode("ul", {
						ref_key: "sidebarRef",
						ref: sidebarRef,
						class: "list-unstyled"
					}, [(openBlock(true), createBlock(Fragment, null, renderList(unref(data_default).docSidebar, (t) => {
						return openBlock(), createBlock("li", { class: "mb-4" }, [createVNode("h6", { class: "fw-bold ms-1" }, toDisplayString(t["zh-CN"]), 1), createVNode("ul", { class: "list-unstyled" }, [(openBlock(true), createBlock(Fragment, null, renderList(t.pages, (tt) => {
							return openBlock(), createBlock("li", null, [createVNode(_component_RouterLink, {
								to: `/docs/${t.slug}/${tt.slug}`,
								class: "docs-sidebar-link small d-flex align-items-center",
								"exact-active-class": "active"
							}, {
								default: withCtx(() => [createVNode("span", null, toDisplayString(tt["zh-CN"]), 1), createVNode("span", { class: "small ms-1" }, toDisplayString(tt.title), 1)]),
								_: 2
							}, 1032, ["to"])]);
						}), 256))])]);
					}), 256))], 512)];
				}),
				_: 1
			}, _parent));
			_push(`<main class="docs-main">`);
			_push(ssrRenderComponent(_component_router_view, null, null, _parent));
			_push(`</main></div></div><!--]-->`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export { _sfc_main as default };
