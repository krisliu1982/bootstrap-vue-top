import { Fragment, createBlock, createTextVNode, createVNode, mergeProps, openBlock, ref, renderList, resolveComponent, resolveDirective, unref, useSSRContext, withCtx } from "vue";
import { ssrGetDirectiveProps, ssrInterpolate, ssrRenderAttrs, ssrRenderComponent, ssrRenderList } from "vue/server-renderer";
import { n as _sfc_main$12, t as _sfc_main$13 } from "./DocsPager-BIdC0rtp.js";
import { useSeoMeta } from "@unhead/vue";
import { u as data_default } from "../main.mjs";
// src/docs/components/modal/align-center.vue
var _sfc_main$11 = {
	__name: "align-center",
	__ssrInlineRender: true,
	setup(__props) {
		const isOpenModalCenter = ref(false);
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BvModal = resolveComponent("BvModal");
			_push(`<!--[--><button type="button" class="btn btn-primary">Launch demo modal</button>`);
			_push(ssrRenderComponent(_component_BvModal, {
				modelValue: isOpenModalCenter.value,
				"onUpdate:modelValue": ($event) => isOpenModalCenter.value = $event,
				title: "垂直居中",
				"dialog-class": "modal-dialog-centered"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<p${_scopeId}>Woo-hoo, you’re reading this text in a modal!</p><p${_scopeId}>Woo-hoo, you’re reading this text in a modal!</p><p${_scopeId}>Woo-hoo, you’re reading this text in a modal!</p><p${_scopeId}>Woo-hoo, you’re reading this text in a modal!</p><p${_scopeId}>Woo-hoo, you’re reading this text in a modal!</p><p${_scopeId}>Woo-hoo, you’re reading this text in a modal!</p>`);
					else return [
						createVNode("p", null, "Woo-hoo, you’re reading this text in a modal!"),
						createVNode("p", null, "Woo-hoo, you’re reading this text in a modal!"),
						createVNode("p", null, "Woo-hoo, you’re reading this text in a modal!"),
						createVNode("p", null, "Woo-hoo, you’re reading this text in a modal!"),
						createVNode("p", null, "Woo-hoo, you’re reading this text in a modal!"),
						createVNode("p", null, "Woo-hoo, you’re reading this text in a modal!")
					];
				}),
				_: 1
			}, _parent));
			_push(`<!--]-->`);
		};
	}
};
var _sfc_setup$11 = _sfc_main$11.setup;
_sfc_main$11.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/modal/align-center.vue");
	return _sfc_setup$11 ? _sfc_setup$11(props, ctx) : void 0;
};
// src/docs/components/modal/basic-usage.vue
var _sfc_main$10 = {
	__name: "basic-usage",
	__ssrInlineRender: true,
	setup(__props) {
		const isOpenModalExample = ref(false);
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BvModal = resolveComponent("BvModal");
			_push(`<!--[--><button type="button" class="btn btn-primary">Launch demo modal</button>`);
			_push(ssrRenderComponent(_component_BvModal, {
				modelValue: isOpenModalExample.value,
				"onUpdate:modelValue": ($event) => isOpenModalExample.value = $event,
				title: "基础用法"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<p${_scopeId}>Woo-hoo, you’re reading this text in a modal!</p><p${_scopeId}>Woo-hoo, you’re reading this text in a modal!</p><p${_scopeId}>Woo-hoo, you’re reading this text in a modal!</p><p${_scopeId}>Woo-hoo, you’re reading this text in a modal!</p><p${_scopeId}>Woo-hoo, you’re reading this text in a modal!</p><p${_scopeId}>Woo-hoo, you’re reading this text in a modal!</p>`);
					else return [
						createVNode("p", null, "Woo-hoo, you’re reading this text in a modal!"),
						createVNode("p", null, "Woo-hoo, you’re reading this text in a modal!"),
						createVNode("p", null, "Woo-hoo, you’re reading this text in a modal!"),
						createVNode("p", null, "Woo-hoo, you’re reading this text in a modal!"),
						createVNode("p", null, "Woo-hoo, you’re reading this text in a modal!"),
						createVNode("p", null, "Woo-hoo, you’re reading this text in a modal!")
					];
				}),
				_: 1
			}, _parent));
			_push(`<!--]-->`);
		};
	}
};
var _sfc_setup$10 = _sfc_main$10.setup;
_sfc_main$10.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/modal/basic-usage.vue");
	return _sfc_setup$10 ? _sfc_setup$10(props, ctx) : void 0;
};
// src/docs/components/modal/close-destroy.vue
var _sfc_main$9 = {
	__name: "close-destroy",
	__ssrInlineRender: true,
	setup(__props) {
		const isOpenModalDestory = ref(false);
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BvModal = resolveComponent("BvModal");
			_push(`<!--[--><button type="button" class="btn btn-primary">Launch demo modal</button>`);
			_push(ssrRenderComponent(_component_BvModal, {
				modelValue: isOpenModalDestory.value,
				"onUpdate:modelValue": ($event) => isOpenModalDestory.value = $event,
				destroy: true,
				title: "关闭时销毁"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<p${_scopeId}>Woo-hoo, you’re reading this text in a modal!</p><p${_scopeId}>Woo-hoo, you’re reading this text in a modal!</p><p${_scopeId}>Woo-hoo, you’re reading this text in a modal!</p><p${_scopeId}>Woo-hoo, you’re reading this text in a modal!</p><p${_scopeId}>Woo-hoo, you’re reading this text in a modal!</p><p${_scopeId}>Woo-hoo, you’re reading this text in a modal!</p>`);
					else return [
						createVNode("p", null, "Woo-hoo, you’re reading this text in a modal!"),
						createVNode("p", null, "Woo-hoo, you’re reading this text in a modal!"),
						createVNode("p", null, "Woo-hoo, you’re reading this text in a modal!"),
						createVNode("p", null, "Woo-hoo, you’re reading this text in a modal!"),
						createVNode("p", null, "Woo-hoo, you’re reading this text in a modal!"),
						createVNode("p", null, "Woo-hoo, you’re reading this text in a modal!")
					];
				}),
				_: 1
			}, _parent));
			_push(`<!--]-->`);
		};
	}
};
var _sfc_setup$9 = _sfc_main$9.setup;
_sfc_main$9.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/modal/close-destroy.vue");
	return _sfc_setup$9 ? _sfc_setup$9(props, ctx) : void 0;
};
// src/docs/components/modal/draggable.vue
var _sfc_main$8 = {
	__name: "draggable",
	__ssrInlineRender: true,
	setup(__props) {
		const isOpenModalDraggable = ref(false);
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BvModal = resolveComponent("BvModal");
			_push(`<!--[--><button type="button" class="btn btn-primary">Launch demo modal</button>`);
			_push(ssrRenderComponent(_component_BvModal, {
				modelValue: isOpenModalDraggable.value,
				"onUpdate:modelValue": ($event) => isOpenModalDraggable.value = $event,
				draggable: true,
				title: "可拖拽"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(` Woo-hoo, you’re reading this text in a modal! `);
					else return [createTextVNode(" Woo-hoo, you’re reading this text in a modal! ")];
				}),
				_: 1
			}, _parent));
			_push(`<!--]-->`);
		};
	}
};
var _sfc_setup$8 = _sfc_main$8.setup;
_sfc_main$8.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/modal/draggable.vue");
	return _sfc_setup$8 ? _sfc_setup$8(props, ctx) : void 0;
};
// src/docs/components/modal/footer-slot.vue
var _sfc_main$7 = {
	__name: "footer-slot",
	__ssrInlineRender: true,
	setup(__props) {
		const isOpenModalFooter = ref(false);
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BvModal = resolveComponent("BvModal");
			_push(`<!--[--><button type="button" class="btn btn-primary">Launch demo modal</button>`);
			_push(ssrRenderComponent(_component_BvModal, {
				modelValue: isOpenModalFooter.value,
				"onUpdate:modelValue": ($event) => isOpenModalFooter.value = $event,
				title: "底部插槽"
			}, {
				footer: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<button type="button" class="btn btn-light"${_scopeId}>Close</button><button type="button" class="btn btn-primary"${_scopeId}>Save changes</button>`);
					else return [createVNode("button", {
						type: "button",
						class: "btn btn-light",
						onClick: ($event) => isOpenModalFooter.value = false
					}, "Close", 8, ["onClick"]), createVNode("button", {
						type: "button",
						class: "btn btn-primary"
					}, "Save changes")];
				}),
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<p${_scopeId}>Woo-hoo, you’re reading this text in a modal!</p><p${_scopeId}>Woo-hoo, you’re reading this text in a modal!</p><p${_scopeId}>Woo-hoo, you’re reading this text in a modal!</p><p${_scopeId}>Woo-hoo, you’re reading this text in a modal!</p><p${_scopeId}>Woo-hoo, you’re reading this text in a modal!</p><p${_scopeId}>Woo-hoo, you’re reading this text in a modal!</p>`);
					else return [
						createVNode("p", null, "Woo-hoo, you’re reading this text in a modal!"),
						createVNode("p", null, "Woo-hoo, you’re reading this text in a modal!"),
						createVNode("p", null, "Woo-hoo, you’re reading this text in a modal!"),
						createVNode("p", null, "Woo-hoo, you’re reading this text in a modal!"),
						createVNode("p", null, "Woo-hoo, you’re reading this text in a modal!"),
						createVNode("p", null, "Woo-hoo, you’re reading this text in a modal!")
					];
				}),
				_: 1
			}, _parent));
			_push(`<!--]-->`);
		};
	}
};
var _sfc_setup$7 = _sfc_main$7.setup;
_sfc_main$7.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/modal/footer-slot.vue");
	return _sfc_setup$7 ? _sfc_setup$7(props, ctx) : void 0;
};
// src/docs/components/modal/fullscreen.vue
var _sfc_main$6 = {
	__name: "fullscreen",
	__ssrInlineRender: true,
	setup(__props) {
		const isOpenModalFullscreen = ref(false);
		const isOpenModalFullscreenSm = ref(false);
		const isOpenModalFullscreenMd = ref(false);
		const isOpenModalFullscreenLg = ref(false);
		const isOpenModalFullscreenXl = ref(false);
		const isOpenModalFullscreenXxl = ref(false);
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BvModal = resolveComponent("BvModal");
			_push(`<!--[--><div class="hstack gap-3 flex-wrap"><button type="button" class="btn btn-primary">Full screen</button><button type="button" class="btn btn-primary">Full screen below sm</button><button type="button" class="btn btn-primary">Full screen below md</button><button type="button" class="btn btn-primary">Full screen below lg</button><button type="button" class="btn btn-primary">Full screen below xl</button><button type="button" class="btn btn-primary">Full screen below xxl</button></div>`);
			_push(ssrRenderComponent(_component_BvModal, {
				modelValue: isOpenModalFullscreen.value,
				"onUpdate:modelValue": ($event) => isOpenModalFullscreen.value = $event,
				title: "Full screen modal",
				"dialog-class": "modal-fullscreen"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`...`);
					else return [createTextVNode("...")];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_BvModal, {
				modelValue: isOpenModalFullscreenSm.value,
				"onUpdate:modelValue": ($event) => isOpenModalFullscreenSm.value = $event,
				title: "Full screen below sm",
				"dialog-class": "modal-fullscreen-sm-down"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`...`);
					else return [createTextVNode("...")];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_BvModal, {
				modelValue: isOpenModalFullscreenMd.value,
				"onUpdate:modelValue": ($event) => isOpenModalFullscreenMd.value = $event,
				title: "Full screen below md",
				"dialog-class": "modal-fullscreen-md-down"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`...`);
					else return [createTextVNode("...")];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_BvModal, {
				modelValue: isOpenModalFullscreenLg.value,
				"onUpdate:modelValue": ($event) => isOpenModalFullscreenLg.value = $event,
				title: "Full screen below lg",
				"dialog-class": "modal-fullscreen-lg-down"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`...`);
					else return [createTextVNode("...")];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_BvModal, {
				modelValue: isOpenModalFullscreenXl.value,
				"onUpdate:modelValue": ($event) => isOpenModalFullscreenXl.value = $event,
				title: "Full screen below xl",
				"dialog-class": "modal-fullscreen-xl-down"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`...`);
					else return [createTextVNode("...")];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_BvModal, {
				modelValue: isOpenModalFullscreenXxl.value,
				"onUpdate:modelValue": ($event) => isOpenModalFullscreenXxl.value = $event,
				title: "Full screen below xxl",
				"dialog-class": "modal-fullscreen-xxl-down"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`...`);
					else return [createTextVNode("...")];
				}),
				_: 1
			}, _parent));
			_push(`<!--]-->`);
		};
	}
};
var _sfc_setup$6 = _sfc_main$6.setup;
_sfc_main$6.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/modal/fullscreen.vue");
	return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
// src/docs/components/modal/long-content-scrollable.vue
var _sfc_main$5 = {
	__name: "long-content-scrollable",
	__ssrInlineRender: true,
	setup(__props) {
		const isOpenModalScrollable = ref(false);
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BvModal = resolveComponent("BvModal");
			_push(`<!--[--><button type="button" class="btn btn-primary">Launch demo modal</button>`);
			_push(ssrRenderComponent(_component_BvModal, {
				modelValue: isOpenModalScrollable.value,
				"onUpdate:modelValue": ($event) => isOpenModalScrollable.value = $event,
				title: "滚动显示大量内容",
				"dialog-class": "modal-dialog-scrollable"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<!--[-->`);
						ssrRenderList(50, (i) => {
							_push(`<p${_scopeId}>Woo-hoo, you’re reading this text in a modal!</p>`);
						});
						_push(`<!--]-->`);
					} else return [(openBlock(), createBlock(Fragment, null, renderList(50, (i) => {
						return createVNode("p", null, "Woo-hoo, you’re reading this text in a modal!");
					}), 64))];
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
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/modal/long-content-scrollable.vue");
	return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
// src/docs/components/modal/long-content.vue
var _sfc_main$4 = {
	__name: "long-content",
	__ssrInlineRender: true,
	setup(__props) {
		const isOpenModalLong = ref(false);
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BvModal = resolveComponent("BvModal");
			_push(`<!--[--><button type="button" class="btn btn-primary">Launch demo modal</button>`);
			_push(ssrRenderComponent(_component_BvModal, {
				modelValue: isOpenModalLong.value,
				"onUpdate:modelValue": ($event) => isOpenModalLong.value = $event,
				title: "滚动显示大量内容"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<!--[-->`);
						ssrRenderList(50, (i) => {
							_push(`<p${_scopeId}>Woo-hoo, you’re reading this text in a modal!</p>`);
						});
						_push(`<!--]-->`);
					} else return [(openBlock(), createBlock(Fragment, null, renderList(50, (i) => {
						return createVNode("p", null, "Woo-hoo, you’re reading this text in a modal!");
					}), 64))];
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
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/modal/long-content.vue");
	return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
// src/docs/components/modal/open-many.vue
var _sfc_main$3 = {
	__name: "open-many",
	__ssrInlineRender: true,
	setup(__props) {
		const isOpenModalMany1 = ref(false);
		const isOpenModalMany2 = ref(false);
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BvModal = resolveComponent("BvModal");
			_push(`<!--[--><button type="button" class="btn btn-primary">Launch demo modal</button>`);
			_push(ssrRenderComponent(_component_BvModal, {
				modelValue: isOpenModalMany1.value,
				"onUpdate:modelValue": ($event) => isOpenModalMany1.value = $event,
				title: "第一个模态框",
				"dialog-class": "modal-lg"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<p${_scopeId}>Woo-hoo, you’re reading this text in a modal!</p><p${_scopeId}>Woo-hoo, you’re reading this text in a modal!</p><p${_scopeId}>Woo-hoo, you’re reading this text in a modal!</p><p${_scopeId}><button type="button" class="btn btn-primary"${_scopeId}>Open modal</button></p>`);
						_push(ssrRenderComponent(_component_BvModal, {
							modelValue: isOpenModalMany2.value,
							"onUpdate:modelValue": ($event) => isOpenModalMany2.value = $event,
							title: "第二个模态框"
						}, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`<p${_scopeId}>Woo-hoo, you’re reading this text in a modal!</p><p${_scopeId}>Woo-hoo, you’re reading this text in a modal!</p><p${_scopeId}>Woo-hoo, you’re reading this text in a modal!</p><p${_scopeId}>Woo-hoo, you’re reading this text in a modal!</p><p${_scopeId}>Woo-hoo, you’re reading this text in a modal!</p><p${_scopeId}>Woo-hoo, you’re reading this text in a modal!</p>`);
								else return [
									createVNode("p", null, "Woo-hoo, you’re reading this text in a modal!"),
									createVNode("p", null, "Woo-hoo, you’re reading this text in a modal!"),
									createVNode("p", null, "Woo-hoo, you’re reading this text in a modal!"),
									createVNode("p", null, "Woo-hoo, you’re reading this text in a modal!"),
									createVNode("p", null, "Woo-hoo, you’re reading this text in a modal!"),
									createVNode("p", null, "Woo-hoo, you’re reading this text in a modal!")
								];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [
						createVNode("p", null, "Woo-hoo, you’re reading this text in a modal!"),
						createVNode("p", null, "Woo-hoo, you’re reading this text in a modal!"),
						createVNode("p", null, "Woo-hoo, you’re reading this text in a modal!"),
						createVNode("p", null, [createVNode("button", {
							type: "button",
							class: "btn btn-primary",
							onClick: ($event) => isOpenModalMany2.value = true
						}, "Open modal", 8, ["onClick"])]),
						createVNode(_component_BvModal, {
							modelValue: isOpenModalMany2.value,
							"onUpdate:modelValue": ($event) => isOpenModalMany2.value = $event,
							title: "第二个模态框"
						}, {
							default: withCtx(() => [
								createVNode("p", null, "Woo-hoo, you’re reading this text in a modal!"),
								createVNode("p", null, "Woo-hoo, you’re reading this text in a modal!"),
								createVNode("p", null, "Woo-hoo, you’re reading this text in a modal!"),
								createVNode("p", null, "Woo-hoo, you’re reading this text in a modal!"),
								createVNode("p", null, "Woo-hoo, you’re reading this text in a modal!"),
								createVNode("p", null, "Woo-hoo, you’re reading this text in a modal!")
							]),
							_: 1
						}, 8, ["modelValue", "onUpdate:modelValue"])
					];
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
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/modal/open-many.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
// src/docs/components/modal/optional-size.vue
var _sfc_main$2 = {
	__name: "optional-size",
	__ssrInlineRender: true,
	setup(__props) {
		const isOpenModalXXl = ref(false);
		const isOpenModalXl = ref(false);
		const isOpenModalLg = ref(false);
		const isOpenModalSm = ref(false);
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BvModal = resolveComponent("BvModal");
			_push(`<!--[--><div class="hstack gap-3 flex-wrap"><button type="button" class="btn btn-primary">Extra extra large modal</button><button type="button" class="btn btn-primary">Extra large modal</button><button type="button" class="btn btn-primary">Large modal</button><button type="button" class="btn btn-primary">Small modal</button></div>`);
			_push(ssrRenderComponent(_component_BvModal, {
				modelValue: isOpenModalXXl.value,
				"onUpdate:modelValue": ($event) => isOpenModalXXl.value = $event,
				title: "Extra extra large modal",
				"dialog-class": "modal-xxl"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`...`);
					else return [createTextVNode("...")];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_BvModal, {
				modelValue: isOpenModalXl.value,
				"onUpdate:modelValue": ($event) => isOpenModalXl.value = $event,
				title: "Extra large modal",
				"dialog-class": "modal-xl"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`...`);
					else return [createTextVNode("...")];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_BvModal, {
				modelValue: isOpenModalLg.value,
				"onUpdate:modelValue": ($event) => isOpenModalLg.value = $event,
				title: "Large modal",
				"dialog-class": "modal-lg"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`...`);
					else return [createTextVNode("...")];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_BvModal, {
				modelValue: isOpenModalSm.value,
				"onUpdate:modelValue": ($event) => isOpenModalSm.value = $event,
				title: "Small modal",
				"dialog-class": "modal-sm"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`...`);
					else return [createTextVNode("...")];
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
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/modal/optional-size.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
// src/docs/components/modal/static-background.vue
var _sfc_main$1 = {
	__name: "static-background",
	__ssrInlineRender: true,
	setup(__props) {
		const isOpenModalStatic = ref(false);
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BvModal = resolveComponent("BvModal");
			_push(`<!--[--><button type="button" class="btn btn-primary">Launch static backdrop modal</button>`);
			_push(ssrRenderComponent(_component_BvModal, {
				modelValue: isOpenModalStatic.value,
				"onUpdate:modelValue": ($event) => isOpenModalStatic.value = $event,
				title: "静态背景",
				backdrop: "static"
			}, {
				footer: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<button type="button" class="btn btn-light"${_scopeId}>Close</button><button type="button" class="btn btn-primary"${_scopeId}>Save changes</button>`);
					else return [createVNode("button", {
						type: "button",
						class: "btn btn-light",
						onClick: ($event) => isOpenModalStatic.value = false
					}, "Close", 8, ["onClick"]), createVNode("button", {
						type: "button",
						class: "btn btn-primary"
					}, "Save changes")];
				}),
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<p${_scopeId}>Woo-hoo, you’re reading this text in a modal!</p><p${_scopeId}>Woo-hoo, you’re reading this text in a modal!</p><p${_scopeId}>Woo-hoo, you’re reading this text in a modal!</p><p${_scopeId}>Woo-hoo, you’re reading this text in a modal!</p><p${_scopeId}>Woo-hoo, you’re reading this text in a modal!</p><p${_scopeId}>Woo-hoo, you’re reading this text in a modal!</p>`);
					else return [
						createVNode("p", null, "Woo-hoo, you’re reading this text in a modal!"),
						createVNode("p", null, "Woo-hoo, you’re reading this text in a modal!"),
						createVNode("p", null, "Woo-hoo, you’re reading this text in a modal!"),
						createVNode("p", null, "Woo-hoo, you’re reading this text in a modal!"),
						createVNode("p", null, "Woo-hoo, you’re reading this text in a modal!"),
						createVNode("p", null, "Woo-hoo, you’re reading this text in a modal!")
					];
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
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/modal/static-background.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
// src/docs/components/modal/align-center.vue?raw
var align_center_default = "<template>\r\n  <button type=\"button\" class=\"btn btn-primary\" @click=\"isOpenModalCenter = true\">Launch demo modal</button>\r\n  <BvModal v-model=\"isOpenModalCenter\" title=\"垂直居中\" dialog-class=\"modal-dialog-centered\">\r\n    <p>Woo-hoo, you’re reading this text in a modal!</p>\r\n    <p>Woo-hoo, you’re reading this text in a modal!</p>\r\n    <p>Woo-hoo, you’re reading this text in a modal!</p>\r\n    <p>Woo-hoo, you’re reading this text in a modal!</p>\r\n    <p>Woo-hoo, you’re reading this text in a modal!</p>\r\n    <p>Woo-hoo, you’re reading this text in a modal!</p>\r\n  </BvModal>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst isOpenModalCenter = ref(false);\r\n<\/script>\r\n";
// src/docs/components/modal/basic-usage.vue?raw
var basic_usage_default = "<template>\r\n  <button type=\"button\" class=\"btn btn-primary\" @click=\"isOpenModalExample = true\">Launch demo modal</button>\r\n  <BvModal v-model=\"isOpenModalExample\" title=\"基础用法\">\r\n    <p>Woo-hoo, you’re reading this text in a modal!</p>\r\n    <p>Woo-hoo, you’re reading this text in a modal!</p>\r\n    <p>Woo-hoo, you’re reading this text in a modal!</p>\r\n    <p>Woo-hoo, you’re reading this text in a modal!</p>\r\n    <p>Woo-hoo, you’re reading this text in a modal!</p>\r\n    <p>Woo-hoo, you’re reading this text in a modal!</p>\r\n  </BvModal>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst isOpenModalExample = ref(false);\r\n<\/script>\r\n";
// src/docs/components/modal/close-destroy.vue?raw
var close_destroy_default = "<template>\r\n  <button type=\"button\" class=\"btn btn-primary\" @click=\"isOpenModalDestory = true\">Launch demo modal</button>\r\n  <BvModal v-model=\"isOpenModalDestory\" :destroy=\"true\" title=\"关闭时销毁\">\r\n    <p>Woo-hoo, you’re reading this text in a modal!</p>\r\n    <p>Woo-hoo, you’re reading this text in a modal!</p>\r\n    <p>Woo-hoo, you’re reading this text in a modal!</p>\r\n    <p>Woo-hoo, you’re reading this text in a modal!</p>\r\n    <p>Woo-hoo, you’re reading this text in a modal!</p>\r\n    <p>Woo-hoo, you’re reading this text in a modal!</p>\r\n  </BvModal>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst isOpenModalDestory = ref(false);\r\n<\/script>\r\n";
// src/docs/components/modal/draggable.vue?raw
var draggable_default = "<template>\r\n  <button type=\"button\" class=\"btn btn-primary\" @click=\"isOpenModalDraggable = true\">Launch demo modal</button>\r\n  <BvModal v-model=\"isOpenModalDraggable\" :draggable=\"true\" title=\"可拖拽\"> Woo-hoo, you’re reading this text in a modal! </BvModal>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst isOpenModalDraggable = ref(false);\r\n<\/script>\r\n";
// src/docs/components/modal/footer-slot.vue?raw
var footer_slot_default = "<template>\r\n  <button type=\"button\" class=\"btn btn-primary\" @click=\"isOpenModalFooter = true\">Launch demo modal</button>\r\n  <BvModal v-model=\"isOpenModalFooter\" title=\"底部插槽\">\r\n    <p>Woo-hoo, you’re reading this text in a modal!</p>\r\n    <p>Woo-hoo, you’re reading this text in a modal!</p>\r\n    <p>Woo-hoo, you’re reading this text in a modal!</p>\r\n    <p>Woo-hoo, you’re reading this text in a modal!</p>\r\n    <p>Woo-hoo, you’re reading this text in a modal!</p>\r\n    <p>Woo-hoo, you’re reading this text in a modal!</p>\r\n    <template #footer>\r\n      <button type=\"button\" class=\"btn btn-light\" @click=\"isOpenModalFooter = false\">Close</button>\r\n      <button type=\"button\" class=\"btn btn-primary\">Save changes</button>\r\n    </template>\r\n  </BvModal>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst isOpenModalFooter = ref(false);\r\n<\/script>\r\n";
// src/docs/components/modal/fullscreen.vue?raw
var fullscreen_default = "<template>\r\n  <div class=\"hstack gap-3 flex-wrap\">\r\n    <button type=\"button\" class=\"btn btn-primary\" @click=\"isOpenModalFullscreen = true\">Full screen</button>\r\n    <button type=\"button\" class=\"btn btn-primary\" @click=\"isOpenModalFullscreenSm = true\">Full screen below sm</button>\r\n    <button type=\"button\" class=\"btn btn-primary\" @click=\"isOpenModalFullscreenMd = true\">Full screen below md</button>\r\n    <button type=\"button\" class=\"btn btn-primary\" @click=\"isOpenModalFullscreenLg = true\">Full screen below lg</button>\r\n    <button type=\"button\" class=\"btn btn-primary\" @click=\"isOpenModalFullscreenXl = true\">Full screen below xl</button>\r\n    <button type=\"button\" class=\"btn btn-primary\" @click=\"isOpenModalFullscreenXxl = true\">Full screen below xxl</button>\r\n  </div>\r\n  <BvModal v-model=\"isOpenModalFullscreen\" title=\"Full screen modal\" dialog-class=\"modal-fullscreen\">...</BvModal>\r\n  <BvModal v-model=\"isOpenModalFullscreenSm\" title=\"Full screen below sm\" dialog-class=\"modal-fullscreen-sm-down\">...</BvModal>\r\n  <BvModal v-model=\"isOpenModalFullscreenMd\" title=\"Full screen below md\" dialog-class=\"modal-fullscreen-md-down\">...</BvModal>\r\n  <BvModal v-model=\"isOpenModalFullscreenLg\" title=\"Full screen below lg\" dialog-class=\"modal-fullscreen-lg-down\">...</BvModal>\r\n  <BvModal v-model=\"isOpenModalFullscreenXl\" title=\"Full screen below xl\" dialog-class=\"modal-fullscreen-xl-down\">...</BvModal>\r\n  <BvModal v-model=\"isOpenModalFullscreenXxl\" title=\"Full screen below xxl\" dialog-class=\"modal-fullscreen-xxl-down\">...</BvModal>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst isOpenModalFullscreen = ref(false);\r\nconst isOpenModalFullscreenSm = ref(false);\r\nconst isOpenModalFullscreenMd = ref(false);\r\nconst isOpenModalFullscreenLg = ref(false);\r\nconst isOpenModalFullscreenXl = ref(false);\r\nconst isOpenModalFullscreenXxl = ref(false);\r\n<\/script>\r\n";
// src/docs/components/modal/long-content-scrollable.vue?raw
var long_content_scrollable_default = "<template>\r\n  <button type=\"button\" class=\"btn btn-primary\" @click=\"isOpenModalScrollable = true\">Launch demo modal</button>\r\n  <BvModal v-model=\"isOpenModalScrollable\" title=\"滚动显示大量内容\" dialog-class=\"modal-dialog-scrollable\">\r\n    <p v-for=\"i in 50\">Woo-hoo, you’re reading this text in a modal!</p>\r\n  </BvModal>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst isOpenModalScrollable = ref(false);\r\n<\/script>\r\n";
// src/docs/components/modal/long-content.vue?raw
var long_content_default = "<template>\r\n  <button type=\"button\" class=\"btn btn-primary\" @click=\"isOpenModalLong = true\">Launch demo modal</button>\r\n  <BvModal v-model=\"isOpenModalLong\" title=\"滚动显示大量内容\">\r\n    <p v-for=\"i in 50\">Woo-hoo, you’re reading this text in a modal!</p>\r\n  </BvModal>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst isOpenModalLong = ref(false);\r\n<\/script>\r\n";
// src/docs/components/modal/open-many.vue?raw
var open_many_default = "<template>\r\n  <button type=\"button\" class=\"btn btn-primary\" @click=\"isOpenModalMany1 = true\">Launch demo modal</button>\r\n  <BvModal v-model=\"isOpenModalMany1\" title=\"第一个模态框\" dialog-class=\"modal-lg\">\r\n    <p>Woo-hoo, you’re reading this text in a modal!</p>\r\n    <p>Woo-hoo, you’re reading this text in a modal!</p>\r\n    <p>Woo-hoo, you’re reading this text in a modal!</p>\r\n    <p>\r\n      <button type=\"button\" class=\"btn btn-primary\" @click=\"isOpenModalMany2 = true\">Open modal</button>\r\n    </p>\r\n    <BvModal v-model=\"isOpenModalMany2\" title=\"第二个模态框\">\r\n      <p>Woo-hoo, you’re reading this text in a modal!</p>\r\n      <p>Woo-hoo, you’re reading this text in a modal!</p>\r\n      <p>Woo-hoo, you’re reading this text in a modal!</p>\r\n      <p>Woo-hoo, you’re reading this text in a modal!</p>\r\n      <p>Woo-hoo, you’re reading this text in a modal!</p>\r\n      <p>Woo-hoo, you’re reading this text in a modal!</p>\r\n    </BvModal>\r\n  </BvModal>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst isOpenModalMany1 = ref(false);\r\nconst isOpenModalMany2 = ref(false);\r\n<\/script>\r\n";
// src/docs/components/modal/optional-size.vue?raw
var optional_size_default = "<template>\r\n  <div class=\"hstack gap-3 flex-wrap\">\r\n    <button type=\"button\" class=\"btn btn-primary\" @click=\"isOpenModalXXl = true\">Extra extra large modal</button>\r\n    <button type=\"button\" class=\"btn btn-primary\" @click=\"isOpenModalXl = true\">Extra large modal</button>\r\n    <button type=\"button\" class=\"btn btn-primary\" @click=\"isOpenModalLg = true\">Large modal</button>\r\n    <button type=\"button\" class=\"btn btn-primary\" @click=\"isOpenModalSm = true\">Small modal</button>\r\n  </div>\r\n  <BvModal v-model=\"isOpenModalXXl\" title=\"Extra extra large modal\" dialog-class=\"modal-xxl\">...</BvModal>\r\n  <BvModal v-model=\"isOpenModalXl\" title=\"Extra large modal\" dialog-class=\"modal-xl\">...</BvModal>\r\n  <BvModal v-model=\"isOpenModalLg\" title=\"Large modal\" dialog-class=\"modal-lg\">...</BvModal>\r\n  <BvModal v-model=\"isOpenModalSm\" title=\"Small modal\" dialog-class=\"modal-sm\">...</BvModal>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst isOpenModalXXl = ref(false);\r\nconst isOpenModalXl = ref(false);\r\nconst isOpenModalLg = ref(false);\r\nconst isOpenModalSm = ref(false);\r\n<\/script>\r\n";
// src/docs/components/modal/static-background.vue?raw
var static_background_default = "<template>\r\n  <button type=\"button\" class=\"btn btn-primary\" @click=\"isOpenModalStatic = true\">Launch static backdrop modal</button>\r\n  <BvModal v-model=\"isOpenModalStatic\" title=\"静态背景\" backdrop=\"static\">\r\n    <p>Woo-hoo, you’re reading this text in a modal!</p>\r\n    <p>Woo-hoo, you’re reading this text in a modal!</p>\r\n    <p>Woo-hoo, you’re reading this text in a modal!</p>\r\n    <p>Woo-hoo, you’re reading this text in a modal!</p>\r\n    <p>Woo-hoo, you’re reading this text in a modal!</p>\r\n    <p>Woo-hoo, you’re reading this text in a modal!</p>\r\n    <template #footer>\r\n      <button type=\"button\" class=\"btn btn-light\" @click=\"isOpenModalStatic = false\">Close</button>\r\n      <button type=\"button\" class=\"btn btn-primary\">Save changes</button>\r\n    </template>\r\n  </BvModal>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst isOpenModalStatic = ref(false);\r\n<\/script>\r\n";
// src/docs/components/modal/index.vue
var title = "模态框";
var description = "使用 BvModal 创建可交互的对话框，支持自定义内容与页脚、尺寸、嵌套和桌面端拖动。";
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
			_push(`<!--[--><article class="docs-content"><h1>${ssrInterpolate(title)}</h1><p class="lead">${ssrInterpolate(description)}</p><div class="docs-callout docs-callout-info"><code>BvModal</code> 使用 <a href="https://bootstrap-zh.cn/docs/5.3/components/dropdowns/">Bootstrap 模态框</a> 样式，并通过 Floating UI 定位菜单，无需 Bootstrap JavaScript。 </div><h2 id="basic-usage">基础用法<a class="anchor-link" href="#basic-usage" aria-label="基础用法"></a></h2><p> 用必填的布尔值 <code>v-model</code> 绑定开关，将正文放入默认插槽； 单独的 <code>title</code> 属性显示在页眉中。组件渲染后传送到 <code>&lt;body&gt;</code>，避免受父级 <code>overflow</code> 或层叠上下文限制。 </p><p>点击关闭按钮、点击背景或按 <code>Esc</code> 会关闭模态框。打开期间将焦点限制在对话框中。</p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$10, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$12, { code: unref(basic_usage_default) }, null, _parent));
			_push(`<h2 id="open-many">嵌套多个<a class="anchor-link" href="#open-many" aria-label="嵌套多个"></a></h2><p> 可将 <code>BvModal</code> 放在另一个模态框内部，在“第一个模态框”中再打开“第二个模态框”。每个对话框都维护独立的开关，关闭内层不会改变外层绑定。 <code>Esc</code> 只关闭最后打开的可见对话框，焦点与滚动分别由当前顶层及仍有打开的模态框管理；全部关闭后恢复页面滚动。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$3, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$12, { code: unref(open_many_default) }, null, _parent));
			_push(`<h2 id="footer-slot">底部插槽<a class="anchor-link" href="#footer-slot" aria-label="底部插槽"></a></h2><p> 仅在提供 <code>#footer</code> 插槽时渲染 <code>.modal-footer</code>，否则底部不显示额外区域。插槽可使用任意内容或按钮，并可同时访问当前组件的 <code>v-model</code> 来控制关闭。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$7, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$12, { code: unref(footer_slot_default) }, null, _parent));
			_push(`<h2 id="static-background">静态背景<a class="anchor-link" href="#static-background" aria-label="静态背景"></a></h2><p> 将 <code>backdrop</code> 设为 <code>static</code> 后，点击对话框外的背景不会关闭模态框；在未启用“减少动态效果”时，内容框会短暂显示一圈蓝色反馈。 <code>backdrop</code> 不控制是否显示背景本身，也不改变 <code>Esc</code> 或关闭按钮的行为。需要主动关闭时，可使用页脚按钮或按 <code>Esc</code>。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$12, { code: unref(static_background_default) }, null, _parent));
			_push(`<h2 id="long-content">大量内容<a class="anchor-link" href="#long-content" aria-label="大量内容"></a></h2><p>内容超过视口高度时，外层模态框可独立于页面滚动；打开模态框时页面滚动也被锁定。下例先展示滚动整个模态框，再展示仅滚动其正文区和底部工具区的方式。</p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$4, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$12, { code: unref(long_content_default) }, null, _parent));
			_push(`<p> 添加 <code>dialog-class=&quot;modal-dialog-scrollable&quot;</code> 后，Bootstrap 样式会限制对话框高度并让 <code>.modal-body</code> 独立滚动，页眉和页脚保持固定。 组件的 <code>dialog-class</code> 仅将类名添加到 <code>.modal-dialog</code>，不限制内容长度；当内容足够长、无法容纳时，滚动容器才会出现滚动条。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$5, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$12, { code: unref(long_content_scrollable_default) }, null, _parent));
			_push(`<h2 id="align-center">垂直居中<a class="anchor-link" href="#align-center" aria-label="垂直居中"></a></h2><p> 在 <code>dialog-class</code> 中添加 <code>.modal-dialog-centered</code>，即可让对话框在垂直方向上居中显示。该属性可用于叠加多个 Bootstrap 类，用空格分隔。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$11, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$12, { code: unref(align_center_default) }, null, _parent));
			_push(`<h2 id="optional-size">可选尺寸<a class="anchor-link" href="#optional-size" aria-label="可选尺寸"></a></h2><p> 模态框有四种可选的尺寸，将修饰符类传入 <code>dialog-class</code> 即可生效。尺寸是弹窗的最大宽度限制；在较窄的视口中，<code>.modal-dialog</code> 自身的外边距也会限制实际可用宽度，避免出现横向滚动。 </p><div class="table-responsive"><table class="table"><thead><tr><th>尺寸</th><th>类名</th><th>模态框最大宽度</th></tr></thead><tbody><tr><td>小</td><td><code>.modal-sm</code></td><td><code>300px</code></td></tr><tr><td>默认</td><td><span class="text-body-secondary">无</span></td><td><code>500px</code></td></tr><tr><td>大</td><td><code>.modal-lg</code></td><td><code>800px</code></td></tr><tr><td>特大</td><td><code>.modal-xl</code></td><td><code>1140px</code></td></tr><tr><td>超特大</td><td><code>.modal-xxl</code></td><td><code>1320px</code></td></tr></tbody></table></div><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$2, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$12, { code: unref(optional_size_default) }, null, _parent));
			_push(`<h2 id="fullscreen">全屏模态框<a class="anchor-link" href="#fullscreen" aria-label="全屏模态框"></a></h2><p> 在 <code>dialog-class</code> 中设置全屏类即可。下表列出每种全屏样式在哪些屏幕宽度内生效；达到对应断点宽度后恢复为普通模态框，而非继续全屏。 可以缩小浏览器窗口或调整视口宽度查看效果。 </p><div class="table-responsive"><table class="table"><thead><tr><th>类名</th><th>全屏显示范围</th></tr></thead><tbody><tr><td><code>.modal-fullscreen</code></td><td>所有视口宽度</td></tr><tr><td><code>.modal-fullscreen-sm-down</code></td><td>小于 <code>576px</code></td></tr><tr><td><code>.modal-fullscreen-md-down</code></td><td>小于 <code>768px</code></td></tr><tr><td><code>.modal-fullscreen-lg-down</code></td><td>小于 <code>992px</code></td></tr><tr><td><code>.modal-fullscreen-xl-down</code></td><td>小于 <code>1200px</code></td></tr><tr><td><code>.modal-fullscreen-xxl-down</code></td><td>小于 <code>1400px</code></td></tr></tbody></table></div><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$6, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$12, { code: unref(fullscreen_default) }, null, _parent));
			_push(`<h2 id="close-destroy">关闭时销毁<a class="anchor-link" href="#close-destroy" aria-label="关闭时销毁"></a></h2><p> 默认关闭后内容仍保留在隐藏的对话框中，再次打开不重新创建插槽内容。设置 <code>:destroy=&quot;true&quot;</code> 后，关闭时卸载内容区，下次打开重新渲染，插槽内容及内部子组件的状态不再保留。 外部对话框容器与标题仍保留。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$9, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$12, { code: unref(close_destroy_default) }, null, _parent));
			_push(`<h2 id="draggable">可拖拽<a class="anchor-link" href="#draggable" aria-label="可拖拽"></a></h2><p> 设置 <code>draggable</code> 后，可按住鼠标在标题栏移动 <code>.modal-content</code>，松开后保留位移；也可使用 <code>dialog-class=&quot;modal-dialog-centered&quot;</code> 让初始位置垂直居中。拖动使用鼠标事件，未实现触摸拖动。调整窗口大小会重置位移；启用 <code>destroy</code> 时关闭即重置并销毁内容。 非销毁模式关闭时保留内容和位移，下次打开沿用该位置。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$8, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$12, { code: unref(draggable_default) }, null, _parent));
			_push(`<h2 id="behavior">交互说明<a class="anchor-link" href="#behavior" aria-label="交互说明"></a></h2><ul><li>允许通过背景、关闭按钮和 <code>Esc</code> 关闭；<code>backdrop=&quot;static&quot;</code> 仅影响背景点击。组件不提供公开的打开结果、关闭原因或操作按钮事件。</li><li>打开时在空闲状态下会限制 Tab 焦点在对话框中；启用其他焦点陷阱或嵌套模态框时需检查交互。内置淡入淡出不控制浏览器“减少动态效果”的偏好。</li><li>拖动只支持鼠标，不处理键盘移动；未开放自定义页眉。</li><li>如果只提示或确认简短消息，可参考警示框与警示确认文档，无需嵌入一个完整模态框。</li></ul><h2 id="api">API<a class="anchor-link" href="#api" aria-label="API"></a></h2><h3 id="props">BvModal 属性<a class="anchor-link" href="#props" aria-label="BvModal 属性"></a></h3><div class="table-responsive"><table class="table"><thead><tr><th>属性</th><th>类型</th><th>默认值</th><th>说明</th></tr></thead><tbody><tr><td><code>v-model</code></td><td><code>Boolean</code></td><td>必填，无默认值</td><td>必填布尔状态，控制是否打开。通过背景、关闭按钮或 Esc 关闭时会同步更新状态。</td></tr><tr><td><code>title</code></td><td><code>String</code></td><td><code>&#39;Modal2&#39;</code></td><td>模态框顶部标题。</td></tr><tr><td><code>backdrop</code></td><td><code>String | Boolean</code></td><td><code>true</code></td><td> 设为 <code>true</code> 可点击背景关闭；设为 <code>&#39;static&#39;</code> 时背景点击不关闭并给出聚焦脉冲，Esc 仍可关闭。其他值不启用上述背景点击行为。 </td></tr><tr><td><code>dialog-class</code></td><td><code>String</code></td><td><code>null</code></td><td>添加到 <code>.modal-dialog</code> 的类名，可设置尺寸、全屏、滚动或居中。</td></tr><tr><td><code>destroy</code></td><td><code>Boolean</code></td><td><code>false</code></td><td>关闭时销毁正文、页眉和页脚内容区，下次打开时重新渲染。</td></tr><tr><td><code>draggable</code></td><td><code>Boolean</code></td><td><code>false</code></td><td>是否可通过标题栏使用鼠标拖动对话框。视口调整或启用 <code>destroy</code> 关闭时重置。</td></tr></tbody></table></div><h3 id="slots">插槽<a class="anchor-link" href="#slots" aria-label="插槽"></a></h3><div class="table-responsive"><table class="table"><thead><tr><th>名称</th><th>说明</th></tr></thead><tbody><tr><td>默认插槽</td><td>显示在 <code>.modal-body</code> 中的内容。</td></tr><tr><td><code>footer</code></td><td>可选底部内容，渲染在 <code>.modal-footer</code> 中，常用于放置确认和取消按钮。</td></tr></tbody></table></div><p><code>BvModal</code> 不提供公开的组件事件、具名页眉插槽或实例方法。Bootstrap 的模态框样式变量调整宽度、背景等外观，相关内容可参考 <a href="https://bootstrap-zh.cn/docs/5.3/components/modal/">Bootstrap Modal 官方文档</a>。 </p>`);
			_push(ssrRenderComponent(_sfc_main$13, null, null, _parent));
			_push(`</article><nav${ssrRenderAttrs(mergeProps({
				class: "docs-toc",
				"aria-label": "本页目录"
			}, ssrGetDirectiveProps(_ctx, _directive_scrollspy)))}><ul><li><a href="#basic-usage">基础用法</a></li><li><a href="#open-many">嵌套多个</a></li><li><a href="#footer-slot">底部插槽</a></li><li><a href="#static-background">静态背景</a></li><li><a href="#long-content">大量内容</a></li><li><a href="#align-center">垂直居中</a></li><li><a href="#optional-size">可选尺寸</a></li><li><a href="#fullscreen">全屏模态框</a></li><li><a href="#close-destroy">关闭时销毁</a></li><li><a href="#draggable">可拖拽</a></li><li><a href="#behavior">交互说明</a></li><li><a href="#api">API</a><ul><li><a href="#props">BvModal 属性</a></li><li><a href="#slots">插槽</a></li></ul></li></ul></nav><!--]-->`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/modal/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export { _sfc_main as default };
