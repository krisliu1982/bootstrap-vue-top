import { d as flatDocPages, p as _asyncToGenerator } from "../main.mjs";
import { createElementBlock, createElementVNode, createTextVNode, createVNode, markRaw, mergeProps, onMounted, openBlock, ref, resolveComponent, toDisplayString, unref, useSSRContext, withCtx } from "vue";
import { useRoute } from "vue-router";
import { ssrInterpolate, ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { createHighlighterCore } from "shiki/core";
import { createJavaScriptRegexEngine } from "shiki/engine/javascript";
// ~icons/bi/copy
var _hoisted_1$3 = {
	class: "bi",
	viewBox: "0 0 16 16",
	width: "1em",
	height: "1em"
};
function render$3(_ctx, _cache) {
	return openBlock(), createElementBlock("svg", _hoisted_1$3, [..._cache[0] || (_cache[0] = [createElementVNode("path", {
		fill: "currentColor",
		"fill-rule": "evenodd",
		d: "M4 2a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zm2-1a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1V2a1 1 0 0 0-1-1zM2 5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-1h1v1a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h1v1z"
	}, null, -1)])]);
}
var copy_default = markRaw({
	name: "bi-copy",
	render: render$3
});
// ~icons/bi/check-lg
var _hoisted_1$2 = {
	class: "bi",
	viewBox: "0 0 16 16",
	width: "1em",
	height: "1em"
};
function render$2(_ctx, _cache) {
	return openBlock(), createElementBlock("svg", _hoisted_1$2, [..._cache[0] || (_cache[0] = [createElementVNode("path", {
		fill: "currentColor",
		d: "M12.736 3.97a.733.733 0 0 1 1.047 0c.286.289.29.756.01 1.05L7.88 12.01a.733.733 0 0 1-1.065.02L3.217 8.384a.757.757 0 0 1 0-1.06a.733.733 0 0 1 1.047 0l3.052 3.093l5.4-6.425z"
	}, null, -1)])]);
}
var check_lg_default = markRaw({
	name: "bi-check-lg",
	render: render$2
});
// src/components/code-highlighter.js
var highlighterPromise = createHighlighterCore({
	themes: [import("@shikijs/themes/github-dark")],
	langs: [
		import("@shikijs/langs/html"),
		import("@shikijs/langs/javascript"),
		import("@shikijs/langs/shell")
	],
	engine: createJavaScriptRegexEngine()
});
function highlightCode(_x, _x2) {
	return _highlightCode.apply(this, arguments);
}
function _highlightCode() {
	_highlightCode = _asyncToGenerator(function* (code, lang) {
		return (yield highlighterPromise).codeToHtml(code, {
			lang,
			theme: "github-dark"
		});
	});
	return _highlightCode.apply(this, arguments);
}
// src/components/Code.vue
var _sfc_main$2 = {
	__name: "Code",
	__ssrInlineRender: true,
	props: {
		code: {
			type: String,
			default: null
		},
		lang: {
			type: String,
			default: null
		}
	},
	setup(__props) {
		const html = ref(null);
		const props = __props;
		onMounted(_asyncToGenerator(function* () {
			html.value = yield highlightCode(props.code, props.lang);
		}));
		return (_ctx, _push, _parent, _attrs) => {
			var _html$value;
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "docs-code" }, _attrs))}>${(_html$value = html.value) !== null && _html$value !== void 0 ? _html$value : ""}</div>`);
		};
	}
};
var _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/components/Code.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
// src/components/CodeWrapper.vue
var _sfc_main$1 = {
	__name: "CodeWrapper",
	__ssrInlineRender: true,
	props: {
		code: {
			type: String,
			default: null
		},
		lang: {
			type: String,
			default: "html"
		}
	},
	setup(__props) {
		const props = __props;
		const isCopy = ref(false);
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BiCheckLg = check_lg_default;
			const _component_BiCopy = copy_default;
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "position-relative" }, _attrs))}><div class="position-absolute" style="top:1rem;right:1rem;">`);
			if (isCopy.value) _push(ssrRenderComponent(_component_BiCheckLg, { class: "text-success" }, null, _parent));
			else {
				_push(`<a role="button" class="text-light" title="Copy" aria-label="Copy">`);
				_push(ssrRenderComponent(_component_BiCopy, null, null, _parent));
				_push(`</a>`);
			}
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$2, {
				code: props.code,
				lang: props.lang
			}, null, _parent));
			_push(`</div>`);
		};
	}
};
var _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/components/CodeWrapper.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
// ~icons/bi/arrow-right
var _hoisted_1$1 = {
	class: "bi",
	viewBox: "0 0 16 16",
	width: "1em",
	height: "1em"
};
function render$1(_ctx, _cache) {
	return openBlock(), createElementBlock("svg", _hoisted_1$1, [..._cache[0] || (_cache[0] = [createElementVNode("path", {
		fill: "currentColor",
		"fill-rule": "evenodd",
		d: "M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8"
	}, null, -1)])]);
}
var arrow_right_default = markRaw({
	name: "bi-arrow-right",
	render: render$1
});
// ~icons/bi/arrow-left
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
		d: "M15 8a.5.5 0 0 0-.5-.5H2.707l3.147-3.146a.5.5 0 1 0-.708-.708l-4 4a.5.5 0 0 0 0 .708l4 4a.5.5 0 0 0 .708-.708L2.707 8.5H14.5A.5.5 0 0 0 15 8"
	}, null, -1)])]);
}
var arrow_left_default = markRaw({
	name: "bi-arrow-left",
	render
});
// src/components/DocsPager.vue
var _sfc_main = {
	__name: "DocsPager",
	__ssrInlineRender: true,
	setup(__props) {
		const route = useRoute();
		const currentIndex = flatDocPages.findIndex((page) => page.path === route.path);
		const prev = currentIndex > 0 ? flatDocPages[currentIndex - 1] : null;
		const next = currentIndex !== -1 && currentIndex < flatDocPages.length - 1 ? flatDocPages[currentIndex + 1] : null;
		return (_ctx, _push, _parent, _attrs) => {
			const _component_RouterLink = resolveComponent("RouterLink");
			const _component_bi_arrow_left = arrow_left_default;
			const _component_bi_arrow_right = arrow_right_default;
			if (unref(prev) || unref(next)) {
				_push(`<nav${ssrRenderAttrs(mergeProps({
					class: "d-flex justify-content-between mt-4",
					"aria-label": "文档翻页导航"
				}, _attrs))}>`);
				if (unref(prev)) _push(ssrRenderComponent(_component_RouterLink, {
					to: unref(prev).path,
					class: "py-3 text-decoration-none"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(ssrRenderComponent(_component_bi_arrow_left, null, null, _parent, _scopeId));
							_push(` ${ssrInterpolate(unref(prev).title)}`);
						} else return [createVNode(_component_bi_arrow_left), createTextVNode(" " + toDisplayString(unref(prev).title), 1)];
					}),
					_: 1
				}, _parent));
				else _push(`<span class="col-5"></span>`);
				if (unref(next)) _push(ssrRenderComponent(_component_RouterLink, {
					to: unref(next).path,
					class: "py-3 text-end text-decoration-none"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(`${ssrInterpolate(unref(next).title)} `);
							_push(ssrRenderComponent(_component_bi_arrow_right, null, null, _parent, _scopeId));
						} else return [createTextVNode(toDisplayString(unref(next).title) + " ", 1), createVNode(_component_bi_arrow_right)];
					}),
					_: 1
				}, _parent));
				else _push(`<span class="col-5"></span>`);
				_push(`</nav>`);
			} else _push(`<!---->`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/components/DocsPager.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export { _sfc_main$1 as n, _sfc_main as t };
