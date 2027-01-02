import { createElementBlock, createElementVNode, createTextVNode, createVNode, markRaw, mergeProps, openBlock, ref, resolveComponent, resolveDirective, unref, useSSRContext, withCtx } from "vue";
import { ssrGetDirectiveProps, ssrGetDynamicModelProps, ssrIncludeBooleanAttr, ssrInterpolate, ssrLooseEqual, ssrRenderAttr, ssrRenderAttrs, ssrRenderComponent, ssrRenderDynamicModel } from "vue/server-renderer";
import { o as x_lg_default, u as data_default } from "../main.mjs";
import { t as search_default$1 } from "./search-DPyPRoJn.js";
import { n as _sfc_main$24, t as _sfc_main$25 } from "./DocsPager-BIdC0rtp.js";
import { useSeoMeta } from "@unhead/vue";
// src/docs/forms/text-input/basic-usage.vue
var _sfc_main$23 = {
	__name: "basic-usage",
	__ssrInlineRender: true,
	setup(__props) {
		const username = ref("");
		return (_ctx, _push, _parent, _attrs) => {
			let _temp0;
			_push(`<input${ssrRenderAttrs((_temp0 = mergeProps({
				type: "text",
				class: "form-control",
				placeholder: "Please input",
				value: username.value
			}, _attrs), mergeProps(_temp0, ssrGetDynamicModelProps(_temp0, username.value))))}>`);
		};
	}
};
var _sfc_setup$23 = _sfc_main$23.setup;
_sfc_main$23.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/text-input/basic-usage.vue");
	return _sfc_setup$23 ? _sfc_setup$23(props, ctx) : void 0;
};
// src/docs/forms/text-input/with-label.vue
var _sfc_main$22 = {
	__name: "with-label",
	__ssrInlineRender: true,
	setup(__props) {
		const username = ref("");
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[--><div class="mb-3"><label for="username" class="form-label">Username</label><input id="username" type="text" class="form-control" placeholder="form-label"${ssrRenderAttr("value", username.value)}></div><div class="row mb-3"><label for="colFormLabelSm" class="col-sm-2 col-form-label col-form-label-sm">Username</label><div class="col-sm-10"><input id="colFormLabelSm" type="text" class="form-control form-control-sm" placeholder="col-form-label-sm"${ssrRenderAttr("value", username.value)}></div></div><div class="row mb-3"><label for="colFormLabel" class="col-sm-2 col-form-label">Username</label><div class="col-sm-10"><input id="colFormLabel" type="text" class="form-control" placeholder="col-form-label"${ssrRenderAttr("value", username.value)}></div></div><div class="row mb-3"><label for="colFormLabelLg" class="col-sm-2 col-form-label col-form-label-lg">Username</label><div class="col-sm-10"><input id="colFormLabelLg" type="text" class="form-control form-control-lg" placeholder="col-form-label-lg"${ssrRenderAttr("value", username.value)}></div></div><!--]-->`);
		};
	}
};
var _sfc_setup$22 = _sfc_main$22.setup;
_sfc_main$22.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/text-input/with-label.vue");
	return _sfc_setup$22 ? _sfc_setup$22(props, ctx) : void 0;
};
// src/docs/forms/text-input/float-label.vue
var _sfc_main$21 = {
	__name: "float-label",
	__ssrInlineRender: true,
	setup(__props) {
		const username = ref("");
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "form-floating" }, _attrs))}><input type="text" class="form-control" id="floatingInput" placeholder="Username"${ssrRenderAttr("value", username.value)}><label for="floatingInput">Username</label></div>`);
		};
	}
};
var _sfc_setup$21 = _sfc_main$21.setup;
_sfc_main$21.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/text-input/float-label.vue");
	return _sfc_setup$21 ? _sfc_setup$21(props, ctx) : void 0;
};
// src/docs/forms/text-input/size.vue
var _sfc_main$20 = {
	__name: "size",
	__ssrInlineRender: true,
	setup(__props) {
		const name = ref("");
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "vstack gap-3" }, _attrs))}><input class="form-control form-control-lg" type="text" placeholder=".form-control-lg"${ssrRenderAttr("value", name.value)}><input class="form-control" type="text" placeholder="Default input"${ssrRenderAttr("value", name.value)}><input class="form-control form-control-sm" type="text" placeholder=".form-control-sm"${ssrRenderAttr("value", name.value)}></div>`);
		};
	}
};
var _sfc_setup$20 = _sfc_main$20.setup;
_sfc_main$20.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/text-input/size.vue");
	return _sfc_setup$20 ? _sfc_setup$20(props, ctx) : void 0;
};
// src/docs/forms/text-input/text-tip.vue
var _sfc_main$19 = {
	__name: "text-tip",
	__ssrInlineRender: true,
	setup(__props) {
		const password = ref("");
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[--><label for="inputPassword" class="form-label">Password</label><input type="password" id="inputPassword" class="form-control" aria-describedby="passwordHelpBlock"${ssrRenderAttr("value", password.value)}><div id="passwordHelpBlock" class="form-text"> Your password must be 8-20 characters long, contain letters and numbers, and must not contain spaces, special characters, or emoji. </div><!--]-->`);
		};
	}
};
var _sfc_setup$19 = _sfc_main$19.setup;
_sfc_main$19.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/text-input/text-tip.vue");
	return _sfc_setup$19 ? _sfc_setup$19(props, ctx) : void 0;
};
// src/docs/forms/text-input/disabled-status.vue
var _sfc_main$18 = {
	__name: "disabled-status",
	__ssrInlineRender: true,
	setup(__props) {
		const inputVal1 = ref("Disabled input");
		const inputVal2 = ref("Disabled readonly input");
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "vstack gap-3" }, _attrs))}><input class="form-control" type="text" placeholder="Please input" disabled${ssrRenderAttr("value", inputVal1.value)}><input class="form-control" type="text" placeholder="Please input" disabled readonly${ssrRenderAttr("value", inputVal2.value)}></div>`);
		};
	}
};
var _sfc_setup$18 = _sfc_main$18.setup;
_sfc_main$18.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/text-input/disabled-status.vue");
	return _sfc_setup$18 ? _sfc_setup$18(props, ctx) : void 0;
};
// src/docs/forms/text-input/readonly-status.vue
var _sfc_main$17 = {
	__name: "readonly-status",
	__ssrInlineRender: true,
	setup(__props) {
		const inputVal = ref("Readonly input here...");
		return (_ctx, _push, _parent, _attrs) => {
			let _temp0;
			_push(`<input${ssrRenderAttrs((_temp0 = mergeProps({
				class: "form-control",
				type: "text",
				placeholder: "Please input",
				readonly: "",
				value: inputVal.value
			}, _attrs), mergeProps(_temp0, ssrGetDynamicModelProps(_temp0, inputVal.value))))}>`);
		};
	}
};
var _sfc_setup$17 = _sfc_main$17.setup;
_sfc_main$17.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/text-input/readonly-status.vue");
	return _sfc_setup$17 ? _sfc_setup$17(props, ctx) : void 0;
};
// src/docs/forms/text-input/readonly-text.vue
var _sfc_main$16 = {
	__name: "readonly-text",
	__ssrInlineRender: true,
	setup(__props) {
		const username = ref("demo@example.com");
		const address = ref("");
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[--><div class="row mb-3"><label for="staticUsername" class="col-sm-2 col-form-label">Username</label><div class="col-sm-10"><input type="text" readonly class="form-control-plaintext" id="staticUsername"${ssrRenderAttr("value", username.value)}></div></div><div class="row mb-3"><label for="inputAddress" class="col-sm-2 col-form-label">Address</label><div class="col-sm-10"><input type="text" class="form-control" id="inputAddress"${ssrRenderAttr("value", address.value)}></div></div><!--]-->`);
		};
	}
};
var _sfc_setup$16 = _sfc_main$16.setup;
_sfc_main$16.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/text-input/readonly-text.vue");
	return _sfc_setup$16 ? _sfc_setup$16(props, ctx) : void 0;
};
// src/docs/forms/text-input/group-text.vue
var _sfc_main$15 = {
	__name: "group-text",
	__ssrInlineRender: true,
	setup(__props) {
		const username = ref("");
		const url = ref("");
		const dollar = ref("");
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[--><div class="input-group mb-3"><span class="input-group-text" id="addon1">@</span><input type="text" class="form-control" placeholder="Username" aria-label="Username" aria-describedby="addon1"${ssrRenderAttr("value", username.value)}></div><div class="input-group mb-3"><input type="text" class="form-control" placeholder="username" aria-label="username" aria-describedby="addon2"${ssrRenderAttr("value", username.value)}><span class="input-group-text" id="addon2">@example.com</span></div><div class="mb-3"><label for="basic-url" class="form-label">Your vanity URL</label><div class="input-group"><span class="input-group-text" id="addon3">https://example.com/users/</span><input type="text" class="form-control" id="basic-url" aria-describedby="addon3 addon4"${ssrRenderAttr("value", url.value)}></div><div class="form-text" id="addon4">Example help text goes outside the input group.</div></div><div class="input-group mb-3"><span class="input-group-text">\$</span><input type="text" class="form-control" aria-label="Amount (to the nearest dollar)"${ssrRenderAttr("value", dollar.value)}><span class="input-group-text">.00</span></div><div class="input-group mb-3"><span class="input-group-text">@</span><div class="form-floating"><input type="text" class="form-control" id="floatingInputAddon" placeholder="Username"${ssrRenderAttr("value", username.value)}><label for="floatingInputAddon">Username</label></div></div><!--]-->`);
		};
	}
};
var _sfc_setup$15 = _sfc_main$15.setup;
_sfc_main$15.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/text-input/group-text.vue");
	return _sfc_setup$15 ? _sfc_setup$15(props, ctx) : void 0;
};
// src/docs/forms/text-input/group-button.vue
var _sfc_main$14 = {
	__name: "group-button",
	__ssrInlineRender: true,
	setup(__props) {
		const inputVal = ref("");
		return (_ctx, _push, _parent, _attrs) => {
			const _component_bi_x_lg = x_lg_default;
			_push(`<!--[--><div class="input-group mb-3"><button class="btn btn-outline-secondary" type="button" id="addon1">Button</button><input type="text" class="form-control" aria-label="Example text with button addon" aria-describedby="addon1"${ssrRenderAttr("value", inputVal.value)}></div><div class="input-group mb-3"><input type="text" class="form-control" aria-label="Recipient’s username"${ssrRenderAttr("value", inputVal.value)}><button class="btn btn-outline-primary" type="button">`);
			_push(ssrRenderComponent(_component_bi_x_lg, null, null, _parent));
			_push(`</button></div><div class="input-group mb-3"><button class="btn btn-outline-secondary" type="button">Button</button><button class="btn btn-outline-secondary" type="button">Button</button><input type="text" class="form-control" aria-label="Example text with two button addons"${ssrRenderAttr("value", inputVal.value)}></div><div class="input-group"><input type="text" class="form-control" aria-label="Recipient’s username with two button addons"${ssrRenderAttr("value", inputVal.value)}><button class="btn btn-outline-secondary" type="button">Button</button><button class="btn btn-outline-primary" type="button">Button</button></div><!--]-->`);
		};
	}
};
var _sfc_setup$14 = _sfc_main$14.setup;
_sfc_main$14.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/text-input/group-button.vue");
	return _sfc_setup$14 ? _sfc_setup$14(props, ctx) : void 0;
};
// src/docs/forms/text-input/group-many.vue
var _sfc_main$13 = {
	__name: "group-many",
	__ssrInlineRender: true,
	setup(__props) {
		const fistname = ref("");
		const lastname = ref("");
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "input-group" }, _attrs))}><span class="input-group-text">First and last name</span><input type="text" aria-label="First name" class="form-control"${ssrRenderAttr("value", fistname.value)}><input type="text" aria-label="Last name" class="form-control"${ssrRenderAttr("value", lastname.value)}></div>`);
		};
	}
};
var _sfc_setup$13 = _sfc_main$13.setup;
_sfc_main$13.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/text-input/group-many.vue");
	return _sfc_setup$13 ? _sfc_setup$13(props, ctx) : void 0;
};
// src/docs/forms/text-input/group-dropdown.vue
var _sfc_main$12 = {
	__name: "group-dropdown",
	__ssrInlineRender: true,
	setup(__props) {
		const inputVal = ref("");
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BvDropdown = resolveComponent("BvDropdown");
			_push(`<!--[--><div class="input-group mb-3">`);
			_push(ssrRenderComponent(_component_BvDropdown, { "toggle-class": "btn btn-outline-secondary dropdown-toggle rounded-end-0" }, {
				toggle: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`Dropdown`);
					else return [createTextVNode("Dropdown")];
				}),
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<button type="button" class="dropdown-item"${_scopeId}>Action</button><button type="button" class="dropdown-item"${_scopeId}>Another action</button><button type="button" class="dropdown-item"${_scopeId}>Something else here</button><hr class="dropdown-divider"${_scopeId}><button type="button" class="dropdown-item"${_scopeId}>Separated link</button>`);
					else return [
						createVNode("button", {
							type: "button",
							class: "dropdown-item"
						}, "Action"),
						createVNode("button", {
							type: "button",
							class: "dropdown-item"
						}, "Another action"),
						createVNode("button", {
							type: "button",
							class: "dropdown-item"
						}, "Something else here"),
						createVNode("hr", { class: "dropdown-divider" }),
						createVNode("button", {
							type: "button",
							class: "dropdown-item"
						}, "Separated link")
					];
				}),
				_: 1
			}, _parent));
			_push(`<input type="text" class="form-control" aria-label="Text input with dropdown button"${ssrRenderAttr("value", inputVal.value)}></div><div class="input-group mb-3"><input type="text" class="form-control" aria-label="Text input with dropdown button"${ssrRenderAttr("value", inputVal.value)}>`);
			_push(ssrRenderComponent(_component_BvDropdown, {
				"toggle-class": "btn btn-outline-secondary dropdown-toggle",
				placement: "bottom-end"
			}, {
				toggle: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`Dropdown`);
					else return [createTextVNode("Dropdown")];
				}),
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<button type="button" class="dropdown-item"${_scopeId}>Action</button><button type="button" class="dropdown-item"${_scopeId}>Another action</button><button type="button" class="dropdown-item"${_scopeId}>Something else here</button><hr class="dropdown-divider"${_scopeId}><button type="button" class="dropdown-item"${_scopeId}>Separated link</button>`);
					else return [
						createVNode("button", {
							type: "button",
							class: "dropdown-item"
						}, "Action"),
						createVNode("button", {
							type: "button",
							class: "dropdown-item"
						}, "Another action"),
						createVNode("button", {
							type: "button",
							class: "dropdown-item"
						}, "Something else here"),
						createVNode("hr", { class: "dropdown-divider" }),
						createVNode("button", {
							type: "button",
							class: "dropdown-item"
						}, "Separated link")
					];
				}),
				_: 1
			}, _parent));
			_push(`</div><div class="input-group mb-3"><button type="button" class="btn btn-outline-secondary">Action</button>`);
			_push(ssrRenderComponent(_component_BvDropdown, { "toggle-class": "btn btn-outline-secondary dropdown-toggle dropdown-toggle-split rounded-end-0" }, {
				toggle: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<span class="visually-hidden"${_scopeId}>Toggle Dropdown</span>`);
					else return [createVNode("span", { class: "visually-hidden" }, "Toggle Dropdown")];
				}),
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<button type="button" class="dropdown-item"${_scopeId}>Action</button><button type="button" class="dropdown-item"${_scopeId}>Another action</button><button type="button" class="dropdown-item"${_scopeId}>Something else here</button><hr class="dropdown-divider"${_scopeId}><button type="button" class="dropdown-item"${_scopeId}>Separated link</button>`);
					else return [
						createVNode("button", {
							type: "button",
							class: "dropdown-item"
						}, "Action"),
						createVNode("button", {
							type: "button",
							class: "dropdown-item"
						}, "Another action"),
						createVNode("button", {
							type: "button",
							class: "dropdown-item"
						}, "Something else here"),
						createVNode("hr", { class: "dropdown-divider" }),
						createVNode("button", {
							type: "button",
							class: "dropdown-item"
						}, "Separated link")
					];
				}),
				_: 1
			}, _parent));
			_push(`<input type="text" class="form-control" aria-label="Text input with segmented dropdown button"${ssrRenderAttr("value", inputVal.value)}></div><div class="input-group"><input type="text" class="form-control" aria-label="Text input with segmented dropdown button"${ssrRenderAttr("value", inputVal.value)}><button type="button" class="btn btn-outline-secondary">Action</button>`);
			_push(ssrRenderComponent(_component_BvDropdown, {
				"toggle-class": "btn btn-outline-secondary dropdown-toggle dropdown-toggle-split",
				placement: "bottom-end"
			}, {
				toggle: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<span class="visually-hidden"${_scopeId}>Toggle Dropdown</span>`);
					else return [createVNode("span", { class: "visually-hidden" }, "Toggle Dropdown")];
				}),
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<button type="button" class="dropdown-item"${_scopeId}>Action</button><button type="button" class="dropdown-item"${_scopeId}>Another action</button><button type="button" class="dropdown-item"${_scopeId}>Something else here</button><hr class="dropdown-divider"${_scopeId}><button type="button" class="dropdown-item"${_scopeId}>Separated link</button>`);
					else return [
						createVNode("button", {
							type: "button",
							class: "dropdown-item"
						}, "Action"),
						createVNode("button", {
							type: "button",
							class: "dropdown-item"
						}, "Another action"),
						createVNode("button", {
							type: "button",
							class: "dropdown-item"
						}, "Something else here"),
						createVNode("hr", { class: "dropdown-divider" }),
						createVNode("button", {
							type: "button",
							class: "dropdown-item"
						}, "Separated link")
					];
				}),
				_: 1
			}, _parent));
			_push(`</div><!--]-->`);
		};
	}
};
var _sfc_setup$12 = _sfc_main$12.setup;
_sfc_main$12.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/text-input/group-dropdown.vue");
	return _sfc_setup$12 ? _sfc_setup$12(props, ctx) : void 0;
};
// src/docs/forms/text-input/group-check-radio.vue
var _sfc_main$11 = {
	__name: "group-check-radio",
	__ssrInlineRender: true,
	setup(__props) {
		const checkVal = ref(false);
		const radioVal = ref("");
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[--><div class="input-group mb-3"><div class="input-group-text"><input class="form-check-input mt-0" type="checkbox" aria-label="Checkbox for following text input"${ssrRenderDynamicModel("checkbox", checkVal.value, void 0)}></div><input type="text" class="form-control" aria-label="Text input with checkbox"></div><div class="input-group"><div class="input-group-text"><input class="form-check-input mt-0" type="radio" value="One" aria-label="Radio button for following text input"${ssrIncludeBooleanAttr(ssrLooseEqual(radioVal.value, "One")) ? " checked" : ""}></div><input type="text" class="form-control" aria-label="Text input with radio button"></div><!--]-->`);
		};
	}
};
var _sfc_setup$11 = _sfc_main$11.setup;
_sfc_main$11.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/text-input/group-check-radio.vue");
	return _sfc_setup$11 ? _sfc_setup$11(props, ctx) : void 0;
};
// src/docs/forms/text-input/group-size.vue
var _sfc_main$10 = {
	__name: "group-size",
	__ssrInlineRender: true,
	setup(__props) {
		const inputVal = ref("");
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[--><div class="input-group input-group-sm mb-3"><span class="input-group-text" id="inputGroup-sizing-sm">Small</span><input type="text" class="form-control" aria-label="Sizing example input" aria-describedby="inputGroup-sizing-sm"${ssrRenderAttr("value", inputVal.value)}></div><div class="input-group mb-3"><span class="input-group-text" id="inputGroup-sizing-default">Default</span><input type="text" class="form-control" aria-label="Sizing example input" aria-describedby="inputGroup-sizing-default"${ssrRenderAttr("value", inputVal.value)}></div><div class="input-group input-group-lg"><span class="input-group-text" id="inputGroup-sizing-lg">Large</span><input type="text" class="form-control" aria-label="Sizing example input" aria-describedby="inputGroup-sizing-lg"${ssrRenderAttr("value", inputVal.value)}></div><!--]-->`);
		};
	}
};
var _sfc_setup$10 = _sfc_main$10.setup;
_sfc_main$10.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/text-input/group-size.vue");
	return _sfc_setup$10 ? _sfc_setup$10(props, ctx) : void 0;
};
// src/docs/forms/text-input/input-len-limit.vue
var _sfc_main$9 = {
	__name: "input-len-limit",
	__ssrInlineRender: true,
	setup(__props) {
		const title1 = ref("Hello");
		const title2 = ref("😀😁");
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[--><div class="input-group mb-3"><input type="text" class="form-control border-end-0" maxlength="30" placeholder="Please input"${ssrRenderAttr("value", title1.value)}><span class="input-group-text bg-transparent text-body-secondary" style="font-size:0.875rem;">${ssrInterpolate(title1.value.length)}/30</span></div><div><input type="text" class="form-control" maxlength="30" placeholder="Please input"${ssrRenderAttr("value", title2.value)}><div class="form-text text-end text-body-secondary">${ssrInterpolate(title2.value.length)}/30</div></div><!--]-->`);
		};
	}
};
var _sfc_setup$9 = _sfc_main$9.setup;
_sfc_main$9.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/text-input/input-len-limit.vue");
	return _sfc_setup$9 ? _sfc_setup$9(props, ctx) : void 0;
};
// src/docs/forms/text-input/datalist.vue
var _sfc_main$8 = {
	__name: "datalist",
	__ssrInlineRender: true,
	setup(__props) {
		const inputVal = ref("");
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[--><label for="exampleDataList" class="form-label">Datalist example</label><input class="form-control" list="datalistOptions" id="exampleDataList" placeholder="Type to search..."${ssrRenderAttr("value", inputVal.value)}><datalist id="datalistOptions"><option value="San Francisco"></option><option value="New York"></option><option value="Seattle"></option><option value="Los Angeles"></option><option value="Chicago"></option></datalist><!--]-->`);
		};
	}
};
var _sfc_setup$8 = _sfc_main$8.setup;
_sfc_main$8.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/text-input/datalist.vue");
	return _sfc_setup$8 ? _sfc_setup$8(props, ctx) : void 0;
};
// ~icons/bi/lock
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
		d: "M8 0a4 4 0 0 1 4 4v2.05a2.5 2.5 0 0 1 2 2.45v5a2.5 2.5 0 0 1-2.5 2.5h-7A2.5 2.5 0 0 1 2 13.5v-5a2.5 2.5 0 0 1 2-2.45V4a4 4 0 0 1 4-4M4.5 7A1.5 1.5 0 0 0 3 8.5v5A1.5 1.5 0 0 0 4.5 15h7a1.5 1.5 0 0 0 1.5-1.5v-5A1.5 1.5 0 0 0 11.5 7zM8 1a3 3 0 0 0-3 3v2h6V4a3 3 0 0 0-3-3"
	}, null, -1)])]);
}
var lock_default = markRaw({
	name: "bi-lock",
	render
});
// src/docs/forms/text-input/password.vue
var _sfc_main$7 = {
	__name: "password",
	__ssrInlineRender: true,
	setup(__props) {
		const password = ref("");
		return (_ctx, _push, _parent, _attrs) => {
			const _component_bi_lock = lock_default;
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "row g-3" }, _attrs))}><div class="col-sm-4"><input type="password" class="form-control" autocomplete="current-password" placeholder="Please input password"${ssrRenderAttr("value", password.value)}></div><div class="col-sm-4"><div class="input-group"><span class="input-group-text">`);
			_push(ssrRenderComponent(_component_bi_lock, null, null, _parent));
			_push(`</span><input type="password" class="form-control" autocomplete="new-password" placeholder="Please input password"${ssrRenderAttr("value", password.value)}></div></div><div class="col-sm-4"><div class="form-floating"><input type="password" class="form-control" autocomplete="one-time-code" id="floatingPassword" placeholder="Please input password"${ssrRenderAttr("value", password.value)}><label for="floatingPassword">Password</label></div></div></div>`);
		};
	}
};
var _sfc_setup$7 = _sfc_main$7.setup;
_sfc_main$7.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/text-input/password.vue");
	return _sfc_setup$7 ? _sfc_setup$7(props, ctx) : void 0;
};
// src/docs/forms/text-input/number.vue
var _sfc_main$6 = {
	__name: "number",
	__ssrInlineRender: true,
	setup(__props) {
		const number = ref(null);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "row g-3" }, _attrs))}><div class="col-sm-4"><input type="number" class="form-control" placeholder="Please input number"${ssrRenderAttr("value", number.value)}></div><div class="col-sm-4"><input type="number" class="form-control border-primary" placeholder="Please input number"${ssrRenderAttr("value", number.value)}></div></div>`);
		};
	}
};
var _sfc_setup$6 = _sfc_main$6.setup;
_sfc_main$6.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/text-input/number.vue");
	return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
// src/docs/forms/text-input/date.vue
var _sfc_main$5 = {
	__name: "date",
	__ssrInlineRender: true,
	setup(__props) {
		const date = ref("");
		return (_ctx, _push, _parent, _attrs) => {
			const _component_bi_x_lg = x_lg_default;
			_push(`<!--[--><div class="row g-3 mb-3"><div class="col-sm-4"><input type="date" class="form-control" min="2026-12-30" max="2028-02-15"${ssrRenderAttr("value", date.value)}></div><div class="col-sm-4"><div class="input-group"><input type="date" class="form-control" min="2026-12-30" max="2028-02-15"${ssrRenderAttr("value", date.value)}><button class="btn btn-secondary" type="button">`);
			_push(ssrRenderComponent(_component_bi_x_lg, null, null, _parent));
			_push(`</button></div></div></div><output>Value : ${ssrInterpolate(date.value)}</output><!--]-->`);
		};
	}
};
var _sfc_setup$5 = _sfc_main$5.setup;
_sfc_main$5.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/text-input/date.vue");
	return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
// src/docs/forms/text-input/time.vue
var _sfc_main$4 = {
	__name: "time",
	__ssrInlineRender: true,
	setup(__props) {
		const time = ref("");
		return (_ctx, _push, _parent, _attrs) => {
			const _component_bi_x_lg = x_lg_default;
			_push(`<!--[--><div class="row g-3 mb-3"><div class="col-sm-4"><input type="time" class="form-control"${ssrRenderAttr("value", time.value)}></div><div class="col-sm-4"><div class="input-group"><input type="time" class="form-control"${ssrRenderAttr("value", time.value)}><button class="btn btn-secondary" type="button">`);
			_push(ssrRenderComponent(_component_bi_x_lg, null, null, _parent));
			_push(`</button></div></div></div><output>Value : ${ssrInterpolate(time.value)}</output><!--]-->`);
		};
	}
};
var _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/text-input/time.vue");
	return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
// src/docs/forms/text-input/email.vue
var _sfc_main$3 = {
	__name: "email",
	__ssrInlineRender: true,
	setup(__props) {
		const email = ref("");
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "row" }, _attrs))}><div class="col-sm-4"><input type="email" class="form-control" placeholder="Please input email"${ssrRenderAttr("value", email.value)}></div></div>`);
		};
	}
};
var _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/text-input/email.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
// src/docs/forms/text-input/tel.vue
var _sfc_main$2 = {
	__name: "tel",
	__ssrInlineRender: true,
	setup(__props) {
		const tel = ref("");
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "row" }, _attrs))}><div class="col-sm-4"><input type="tel" class="form-control" placeholder="Please input tel"${ssrRenderAttr("value", tel.value)}></div></div>`);
		};
	}
};
var _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/text-input/tel.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
// src/docs/forms/text-input/search.vue
var _sfc_main$1 = {
	__name: "search",
	__ssrInlineRender: true,
	setup(__props) {
		const keyword = ref("");
		return (_ctx, _push, _parent, _attrs) => {
			const _component_bi_search = search_default$1;
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "row g-3" }, _attrs))}><div class="col-sm-4"><input type="search" class="form-control" enterkeyhint="search" placeholder="Please input keyword" maxlength="20"${ssrRenderAttr("value", keyword.value)}></div><div class="col-sm-4"><form><div class="input-group"><input type="search" class="form-control" enterkeyhint="search" placeholder="Please input keyword" maxlength="20"${ssrRenderAttr("value", keyword.value)}><button class="btn btn-primary" type="submit">`);
			_push(ssrRenderComponent(_component_bi_search, null, null, _parent));
			_push(`</button></div></form></div></div>`);
		};
	}
};
var _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/text-input/search.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
// src/docs/forms/text-input/basic-usage.vue?raw
var basic_usage_default = "<template>\r\n  <input type=\"text\" class=\"form-control\" placeholder=\"Please input\" v-model=\"username\" />\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst username = ref('');\r\n<\/script>\r\n";
// src/docs/forms/text-input/with-label.vue?raw
var with_label_default = "<template>\r\n  <div class=\"mb-3\">\r\n    <label for=\"username\" class=\"form-label\">Username</label>\r\n    <input id=\"username\" type=\"text\" class=\"form-control\" placeholder=\"form-label\" v-model=\"username\" />\r\n  </div>\r\n\r\n  <div class=\"row mb-3\">\r\n    <label for=\"colFormLabelSm\" class=\"col-sm-2 col-form-label col-form-label-sm\">Username</label>\r\n    <div class=\"col-sm-10\">\r\n      <input id=\"colFormLabelSm\" type=\"text\" class=\"form-control form-control-sm\" placeholder=\"col-form-label-sm\" v-model=\"username\" />\r\n    </div>\r\n  </div>\r\n\r\n  <div class=\"row mb-3\">\r\n    <label for=\"colFormLabel\" class=\"col-sm-2 col-form-label\">Username</label>\r\n    <div class=\"col-sm-10\">\r\n      <input id=\"colFormLabel\" type=\"text\" class=\"form-control\" placeholder=\"col-form-label\" v-model=\"username\" />\r\n    </div>\r\n  </div>\r\n\r\n  <div class=\"row mb-3\">\r\n    <label for=\"colFormLabelLg\" class=\"col-sm-2 col-form-label col-form-label-lg\">Username</label>\r\n    <div class=\"col-sm-10\">\r\n      <input id=\"colFormLabelLg\" type=\"text\" class=\"form-control form-control-lg\" placeholder=\"col-form-label-lg\" v-model=\"username\" />\r\n    </div>\r\n  </div>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst username = ref('');\r\n<\/script>\r\n";
// src/docs/forms/text-input/float-label.vue?raw
var float_label_default = "<template>\r\n  <div class=\"form-floating\">\r\n    <input type=\"text\" class=\"form-control\" id=\"floatingInput\" placeholder=\"Username\" v-model=\"username\" />\r\n    <label for=\"floatingInput\">Username</label>\r\n  </div>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst username = ref('');\r\n<\/script>\r\n";
// src/docs/forms/text-input/size.vue?raw
var size_default = "<template>\r\n  <div class=\"vstack gap-3\">\r\n    <input class=\"form-control form-control-lg\" type=\"text\" placeholder=\".form-control-lg\" v-model=\"name\" />\r\n    <input class=\"form-control\" type=\"text\" placeholder=\"Default input\" v-model=\"name\" />\r\n    <input class=\"form-control form-control-sm\" type=\"text\" placeholder=\".form-control-sm\" v-model=\"name\" />\r\n  </div>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst name = ref('');\r\n<\/script>\r\n";
// src/docs/forms/text-input/text-tip.vue?raw
var text_tip_default = "<template>\r\n  <label for=\"inputPassword\" class=\"form-label\">Password</label>\r\n  <input type=\"password\" id=\"inputPassword\" class=\"form-control\" aria-describedby=\"passwordHelpBlock\" v-model=\"password\" />\r\n  <div id=\"passwordHelpBlock\" class=\"form-text\">\r\n    Your password must be 8-20 characters long, contain letters and numbers, and must not contain spaces, special characters, or emoji.\r\n  </div>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst password = ref('');\r\n<\/script>\r\n";
// src/docs/forms/text-input/disabled-status.vue?raw
var disabled_status_default = "<template>\r\n  <div class=\"vstack gap-3\">\r\n    <input class=\"form-control\" type=\"text\" placeholder=\"Please input\" disabled v-model=\"inputVal1\" />\r\n    <input class=\"form-control\" type=\"text\" placeholder=\"Please input\" disabled readonly v-model=\"inputVal2\" />\r\n  </div>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst inputVal1 = ref('Disabled input');\r\nconst inputVal2 = ref('Disabled readonly input');\r\n<\/script>\r\n";
// src/docs/forms/text-input/readonly-status.vue?raw
var readonly_status_default = "<template>\r\n  <input class=\"form-control\" type=\"text\" placeholder=\"Please input\" readonly v-model=\"inputVal\" />\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst inputVal = ref('Readonly input here...');\r\n<\/script>\r\n";
// src/docs/forms/text-input/readonly-text.vue?raw
var readonly_text_default = "<template>\r\n  <div class=\"row mb-3\">\r\n    <label for=\"staticUsername\" class=\"col-sm-2 col-form-label\">Username</label>\r\n    <div class=\"col-sm-10\">\r\n      <input type=\"text\" readonly class=\"form-control-plaintext\" id=\"staticUsername\" v-model=\"username\" />\r\n    </div>\r\n  </div>\r\n  <div class=\"row mb-3\">\r\n    <label for=\"inputAddress\" class=\"col-sm-2 col-form-label\">Address</label>\r\n    <div class=\"col-sm-10\">\r\n      <input type=\"text\" class=\"form-control\" id=\"inputAddress\" v-model=\"address\" />\r\n    </div>\r\n  </div>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst username = ref('demo@example.com');\r\nconst address = ref('');\r\n<\/script>\r\n";
// src/docs/forms/text-input/group-text.vue?raw
var group_text_default = "<template>\r\n  <div class=\"input-group mb-3\">\r\n    <span class=\"input-group-text\" id=\"addon1\">@</span>\r\n    <input type=\"text\" class=\"form-control\" placeholder=\"Username\" aria-label=\"Username\" aria-describedby=\"addon1\" v-model=\"username\" />\r\n  </div>\r\n\r\n  <div class=\"input-group mb-3\">\r\n    <input type=\"text\" class=\"form-control\" placeholder=\"username\" aria-label=\"username\" aria-describedby=\"addon2\" v-model=\"username\" />\r\n    <span class=\"input-group-text\" id=\"addon2\">@example.com</span>\r\n  </div>\r\n\r\n  <div class=\"mb-3\">\r\n    <label for=\"basic-url\" class=\"form-label\">Your vanity URL</label>\r\n    <div class=\"input-group\">\r\n      <span class=\"input-group-text\" id=\"addon3\">https://example.com/users/</span>\r\n      <input type=\"text\" class=\"form-control\" id=\"basic-url\" aria-describedby=\"addon3 addon4\" v-model=\"url\" />\r\n    </div>\r\n    <div class=\"form-text\" id=\"addon4\">Example help text goes outside the input group.</div>\r\n  </div>\r\n\r\n  <div class=\"input-group mb-3\">\r\n    <span class=\"input-group-text\">$</span>\r\n    <input type=\"text\" class=\"form-control\" aria-label=\"Amount (to the nearest dollar)\" v-model=\"dollar\" />\r\n    <span class=\"input-group-text\">.00</span>\r\n  </div>\r\n\r\n  <div class=\"input-group mb-3\">\r\n    <span class=\"input-group-text\">@</span>\r\n    <div class=\"form-floating\">\r\n      <input type=\"text\" class=\"form-control\" id=\"floatingInputAddon\" placeholder=\"Username\" v-model=\"username\" />\r\n      <label for=\"floatingInputAddon\">Username</label>\r\n    </div>\r\n  </div>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst username = ref('');\r\nconst url = ref('');\r\nconst dollar = ref('');\r\n<\/script>\r\n";
// src/docs/forms/text-input/group-button.vue?raw
var group_button_default = "<template>\r\n  <div class=\"input-group mb-3\">\r\n    <button class=\"btn btn-outline-secondary\" type=\"button\" id=\"addon1\">Button</button>\r\n    <input type=\"text\" class=\"form-control\" aria-label=\"Example text with button addon\" aria-describedby=\"addon1\" v-model=\"inputVal\" />\r\n  </div>\r\n\r\n  <div class=\"input-group mb-3\">\r\n    <input type=\"text\" class=\"form-control\" aria-label=\"Recipient’s username\" v-model=\"inputVal\" />\r\n    <button class=\"btn btn-outline-primary\" type=\"button\" @click=\"inputVal = ''\"><bi-x-lg /></button>\r\n  </div>\r\n\r\n  <div class=\"input-group mb-3\">\r\n    <button class=\"btn btn-outline-secondary\" type=\"button\">Button</button>\r\n    <button class=\"btn btn-outline-secondary\" type=\"button\">Button</button>\r\n    <input type=\"text\" class=\"form-control\" aria-label=\"Example text with two button addons\" v-model=\"inputVal\" />\r\n  </div>\r\n\r\n  <div class=\"input-group\">\r\n    <input type=\"text\" class=\"form-control\" aria-label=\"Recipient’s username with two button addons\" v-model=\"inputVal\" />\r\n    <button class=\"btn btn-outline-secondary\" type=\"button\">Button</button>\r\n    <button class=\"btn btn-outline-primary\" type=\"button\">Button</button>\r\n  </div>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst inputVal = ref('');\r\n<\/script>\r\n";
// src/docs/forms/text-input/group-many.vue?raw
var group_many_default = "<template>\r\n  <div class=\"input-group\">\r\n    <span class=\"input-group-text\">First and last name</span>\r\n    <input type=\"text\" aria-label=\"First name\" class=\"form-control\" v-model=\"fistname\" />\r\n    <input type=\"text\" aria-label=\"Last name\" class=\"form-control\" v-model=\"lastname\" />\r\n  </div>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\nconst fistname = ref('');\r\nconst lastname = ref('');\r\n<\/script>\r\n";
// src/docs/forms/text-input/group-dropdown.vue?raw
var group_dropdown_default = "<template>\r\n  <div class=\"input-group mb-3\">\r\n    <BvDropdown toggle-class=\"btn btn-outline-secondary dropdown-toggle rounded-end-0\">\r\n      <template #toggle>Dropdown</template>\r\n      <button type=\"button\" class=\"dropdown-item\">Action</button>\r\n      <button type=\"button\" class=\"dropdown-item\">Another action</button>\r\n      <button type=\"button\" class=\"dropdown-item\">Something else here</button>\r\n      <hr class=\"dropdown-divider\" />\r\n      <button type=\"button\" class=\"dropdown-item\">Separated link</button>\r\n    </BvDropdown>\r\n    <input type=\"text\" class=\"form-control\" aria-label=\"Text input with dropdown button\" v-model=\"inputVal\" />\r\n  </div>\r\n\r\n  <div class=\"input-group mb-3\">\r\n    <input type=\"text\" class=\"form-control\" aria-label=\"Text input with dropdown button\" v-model=\"inputVal\" />\r\n    <BvDropdown toggle-class=\"btn btn-outline-secondary dropdown-toggle\" placement=\"bottom-end\">\r\n      <template #toggle>Dropdown</template>\r\n      <button type=\"button\" class=\"dropdown-item\">Action</button>\r\n      <button type=\"button\" class=\"dropdown-item\">Another action</button>\r\n      <button type=\"button\" class=\"dropdown-item\">Something else here</button>\r\n      <hr class=\"dropdown-divider\" />\r\n      <button type=\"button\" class=\"dropdown-item\">Separated link</button>\r\n    </BvDropdown>\r\n  </div>\r\n\r\n  <div class=\"input-group mb-3\">\r\n    <button type=\"button\" class=\"btn btn-outline-secondary\">Action</button>\r\n    <BvDropdown toggle-class=\"btn btn-outline-secondary dropdown-toggle dropdown-toggle-split rounded-end-0\">\r\n      <template #toggle>\r\n        <span class=\"visually-hidden\">Toggle Dropdown</span>\r\n      </template>\r\n      <button type=\"button\" class=\"dropdown-item\">Action</button>\r\n      <button type=\"button\" class=\"dropdown-item\">Another action</button>\r\n      <button type=\"button\" class=\"dropdown-item\">Something else here</button>\r\n      <hr class=\"dropdown-divider\" />\r\n      <button type=\"button\" class=\"dropdown-item\">Separated link</button>\r\n    </BvDropdown>\r\n    <input type=\"text\" class=\"form-control\" aria-label=\"Text input with segmented dropdown button\" v-model=\"inputVal\" />\r\n  </div>\r\n\r\n  <div class=\"input-group\">\r\n    <input type=\"text\" class=\"form-control\" aria-label=\"Text input with segmented dropdown button\" v-model=\"inputVal\" />\r\n    <button type=\"button\" class=\"btn btn-outline-secondary\">Action</button>\r\n    <BvDropdown toggle-class=\"btn btn-outline-secondary dropdown-toggle dropdown-toggle-split\" placement=\"bottom-end\">\r\n      <template #toggle>\r\n        <span class=\"visually-hidden\">Toggle Dropdown</span>\r\n      </template>\r\n      <button type=\"button\" class=\"dropdown-item\">Action</button>\r\n      <button type=\"button\" class=\"dropdown-item\">Another action</button>\r\n      <button type=\"button\" class=\"dropdown-item\">Something else here</button>\r\n      <hr class=\"dropdown-divider\" />\r\n      <button type=\"button\" class=\"dropdown-item\">Separated link</button>\r\n    </BvDropdown>\r\n  </div>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst inputVal = ref('');\r\n<\/script>\r\n";
// src/docs/forms/text-input/group-check-radio.vue?raw
var group_check_radio_default = "<template>\r\n  <div class=\"input-group mb-3\">\r\n    <div class=\"input-group-text\">\r\n      <input class=\"form-check-input mt-0\" type=\"checkbox\" aria-label=\"Checkbox for following text input\" v-model=\"checkVal\" />\r\n    </div>\r\n    <input type=\"text\" class=\"form-control\" aria-label=\"Text input with checkbox\" />\r\n  </div>\r\n\r\n  <div class=\"input-group\">\r\n    <div class=\"input-group-text\">\r\n      <input class=\"form-check-input mt-0\" type=\"radio\" value=\"One\" aria-label=\"Radio button for following text input\" v-model=\"radioVal\" />\r\n    </div>\r\n    <input type=\"text\" class=\"form-control\" aria-label=\"Text input with radio button\" />\r\n  </div>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst checkVal = ref(false);\r\nconst radioVal = ref('');\r\n<\/script>\r\n";
// src/docs/forms/text-input/group-size.vue?raw
var group_size_default = "<template>\r\n  <div class=\"input-group input-group-sm mb-3\">\r\n    <span class=\"input-group-text\" id=\"inputGroup-sizing-sm\">Small</span>\r\n    <input type=\"text\" class=\"form-control\" aria-label=\"Sizing example input\" aria-describedby=\"inputGroup-sizing-sm\" v-model=\"inputVal\" />\r\n  </div>\r\n\r\n  <div class=\"input-group mb-3\">\r\n    <span class=\"input-group-text\" id=\"inputGroup-sizing-default\">Default</span>\r\n    <input type=\"text\" class=\"form-control\" aria-label=\"Sizing example input\" aria-describedby=\"inputGroup-sizing-default\" v-model=\"inputVal\" />\r\n  </div>\r\n\r\n  <div class=\"input-group input-group-lg\">\r\n    <span class=\"input-group-text\" id=\"inputGroup-sizing-lg\">Large</span>\r\n    <input type=\"text\" class=\"form-control\" aria-label=\"Sizing example input\" aria-describedby=\"inputGroup-sizing-lg\" v-model=\"inputVal\" />\r\n  </div>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst inputVal = ref('');\r\n<\/script>\r\n";
// src/docs/forms/text-input/input-len-limit.vue?raw
var input_len_limit_default = "<template>\r\n  <div class=\"input-group mb-3\">\r\n    <input type=\"text\" class=\"form-control border-end-0\" maxlength=\"30\" placeholder=\"Please input\" v-model=\"title1\" />\r\n    <span class=\"input-group-text bg-transparent text-body-secondary\" style=\"font-size: 0.875rem\">{{ title1.length }}/30</span>\r\n  </div>\r\n\r\n  <div>\r\n    <input type=\"text\" class=\"form-control\" maxlength=\"30\" placeholder=\"Please input\" v-model=\"title2\" />\r\n    <div class=\"form-text text-end text-body-secondary\">{{ title2.length }}/30</div>\r\n  </div>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\nconst title1 = ref('Hello');\r\nconst title2 = ref('😀😁');\r\n<\/script>\r\n";
// src/docs/forms/text-input/datalist.vue?raw
var datalist_default = "<template>\r\n  <label for=\"exampleDataList\" class=\"form-label\">Datalist example</label>\r\n  <input class=\"form-control\" list=\"datalistOptions\" id=\"exampleDataList\" placeholder=\"Type to search...\" v-model=\"inputVal\" />\r\n  <datalist id=\"datalistOptions\">\r\n    <option value=\"San Francisco\" />\r\n    <option value=\"New York\" />\r\n    <option value=\"Seattle\" />\r\n    <option value=\"Los Angeles\" />\r\n    <option value=\"Chicago\" />\r\n  </datalist>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst inputVal = ref('');\r\n<\/script>\r\n";
// src/docs/forms/text-input/password.vue?raw
var password_default = "<template>\r\n  <div class=\"row g-3\">\r\n    <div class=\"col-sm-4\">\r\n      <input type=\"password\" class=\"form-control\" autocomplete=\"current-password\" placeholder=\"Please input password\" v-model=\"password\" />\r\n    </div>\r\n    <div class=\"col-sm-4\">\r\n      <div class=\"input-group\">\r\n        <span class=\"input-group-text\"><bi-lock /></span>\r\n        <input type=\"password\" class=\"form-control\" autocomplete=\"new-password\" placeholder=\"Please input password\" v-model=\"password\" />\r\n      </div>\r\n    </div>\r\n    <div class=\"col-sm-4\">\r\n      <div class=\"form-floating\">\r\n        <input type=\"password\" class=\"form-control\" autocomplete=\"one-time-code\" id=\"floatingPassword\" placeholder=\"Please input password\" v-model=\"password\" />\r\n        <label for=\"floatingPassword\">Password</label>\r\n      </div>\r\n    </div>\r\n  </div>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst password = ref('');\r\n<\/script>\r\n";
// src/docs/forms/text-input/number.vue?raw
var number_default = "<template>\r\n  <div class=\"row g-3\">\r\n    <div class=\"col-sm-4\">\r\n      <input type=\"number\" class=\"form-control\" placeholder=\"Please input number\" v-model=\"number\" />\r\n    </div>\r\n    <div class=\"col-sm-4\">\r\n      <input type=\"number\" class=\"form-control border-primary\" placeholder=\"Please input number\" v-model=\"number\" />\r\n    </div>\r\n  </div>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst number = ref(null);\r\n<\/script>\r\n";
// src/docs/forms/text-input/date.vue?raw
var date_default = "<template>\r\n  <div class=\"row g-3 mb-3\">\r\n    <div class=\"col-sm-4\">\r\n      <input type=\"date\" class=\"form-control\" min=\"2026-12-30\" max=\"2028-02-15\" v-model=\"date\" />\r\n    </div>\r\n    <div class=\"col-sm-4\">\r\n      <div class=\"input-group\">\r\n        <input type=\"date\" class=\"form-control\" min=\"2026-12-30\" max=\"2028-02-15\" v-model=\"date\" />\r\n        <button class=\"btn btn-secondary\" type=\"button\" @click=\"date = ''\"><bi-x-lg /></button>\r\n      </div>\r\n    </div>\r\n  </div>\r\n\r\n  <output>Value : {{ date }}</output>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst date = ref('');\r\n<\/script>\r\n";
// src/docs/forms/text-input/time.vue?raw
var time_default = "<template>\r\n  <div class=\"row g-3 mb-3\">\r\n    <div class=\"col-sm-4\">\r\n      <input type=\"time\" class=\"form-control\" v-model=\"time\" />\r\n    </div>\r\n    <div class=\"col-sm-4\">\r\n      <div class=\"input-group\">\r\n        <input type=\"time\" class=\"form-control\" v-model=\"time\" />\r\n        <button class=\"btn btn-secondary\" type=\"button\" @click=\"time = ''\"><bi-x-lg /></button>\r\n      </div>\r\n    </div>\r\n  </div>\r\n  <output>Value : {{ time }}</output>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst time = ref('');\r\n<\/script>\r\n";
// src/docs/forms/text-input/email.vue?raw
var email_default = "<template>\r\n  <div class=\"row\">\r\n    <div class=\"col-sm-4\">\r\n      <input type=\"email\" class=\"form-control\" placeholder=\"Please input email\" v-model=\"email\" />\r\n    </div>\r\n  </div>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst email = ref('');\r\n<\/script>\r\n";
// src/docs/forms/text-input/tel.vue?raw
var tel_default = "<template>\r\n  <div class=\"row\">\r\n    <div class=\"col-sm-4\">\r\n      <input type=\"tel\" class=\"form-control\" placeholder=\"Please input tel\" v-model=\"tel\" />\r\n    </div>\r\n  </div>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst tel = ref('');\r\n<\/script>\r\n";
// src/docs/forms/text-input/search.vue?raw
var search_default = "<template>\r\n  <div class=\"row g-3\">\r\n    <div class=\"col-sm-4\">\r\n      <input\r\n        type=\"search\"\r\n        class=\"form-control\"\r\n        enterkeyhint=\"search\"\r\n        placeholder=\"Please input keyword\"\r\n        maxlength=\"20\"\r\n        v-model.trim=\"keyword\"\r\n        @keydown.enter=\"handleSearch\"\r\n      />\r\n    </div>\r\n    <div class=\"col-sm-4\">\r\n      <form @submit.prevent=\"handleSearch\">\r\n        <div class=\"input-group\">\r\n          <input type=\"search\" class=\"form-control\" enterkeyhint=\"search\" placeholder=\"Please input keyword\" maxlength=\"20\" v-model.trim=\"keyword\" />\r\n          <button class=\"btn btn-primary\" type=\"submit\"><bi-search /></button>\r\n        </div>\r\n      </form>\r\n    </div>\r\n  </div>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\nimport { alertMessage } from 'bootstrap-vue-top';\r\n\r\nconst keyword = ref('');\r\n\r\nfunction handleSearch() {\r\n  if (!keyword.value) return;\r\n  alertMessage({ message: 'Search ......' });\r\n}\r\n<\/script>\r\n";
// src/docs/forms/text-input/index.vue
var title = "单行输入框";
var description = "浏览器原生提供的单行输入控件，支持文本、密码、数字、日期、时间、邮箱、电话和搜索等类型，适用于收集短文本信息。";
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
			_push(`<!--[--><article class="docs-content"><h1>${ssrInterpolate(title)}</h1><p class="lead">${ssrInterpolate(description)}</p><div class="docs-callout docs-callout-info"> 单行输入框基于 <a href="https://bootstrap-zh.cn/docs/5.3/forms/form-control">Bootstrap 表单控件</a>。以下示例使用原生 <code>&lt;input&gt;</code> 元素，配合 Bootstrap 样式类与 Vue 的 <code>v-model</code> 实现，原生属性与 Bootstrap 类名均可直接使用。 </div><h2 id="basic-usage">基础用法<a class="anchor-link" href="#basic-usage" aria-label="基础用法"></a></h2><p> 使用原生 <code>&lt;input type=&quot;text&quot;&gt;</code> 元素并添加 <code>.form-control</code> 样式类，通过 <code>v-model</code> 双向绑定输入值。密码、数字、日期、时间、邮箱、电话和搜索等其他类型见下文对应章节。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$23, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$24, { code: unref(basic_usage_default) }, null, _parent));
			_push(`<h2 id="with-label">普通标签<a class="anchor-link" href="#with-label" aria-label="普通标签"></a></h2><p> 使用 <code>&lt;label&gt;</code> 的 <code>for</code> 属性关联输入框的 <code>id</code>，既能提升可访问性，也能在点击标签时聚焦输入框。示例包含基础标签、水平排列的表单标签（<code>.col-form-label</code>），以及配合 <code>.form-control-sm</code>、<code>.form-control-lg</code> 和 <code>.col-form-label-sm</code>、<code>.col-form-label-lg</code> 使用的小、大尺寸组合。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$22, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$24, { code: unref(with_label_default) }, null, _parent));
			_push(`<h2 id="float-label">浮动标签<a class="anchor-link" href="#float-label" aria-label="浮动标签"></a></h2><p> 将 <code>&lt;input&gt;</code> 和 <code>&lt;label&gt;</code> 放在 <code>.form-floating</code> 容器中即可启用浮动标签。输入框必须具有非空的 <code>placeholder</code> 属性，<strong>并且必须放在 <code>&lt;label&gt;</code> 前面</strong>。更多示例见 <a href="https://bootstrap-zh.cn/docs/5.3/forms/floating-labels/">Bootstrap 浮动标签</a>。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$21, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$24, { code: unref(float_label_default) }, null, _parent));
			_push(`<h2 id="size">尺寸<a class="anchor-link" href="#size" aria-label="尺寸"></a></h2><p>使用 <code>.form-control-lg</code> 和 <code>.form-control-sm</code> 调整输入框的高度、内边距和字号；不添加尺寸类时为默认大小。</p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$20, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$24, { code: unref(size_default) }, null, _parent));
			_push(`<h2 id="text-tip">文本提示<a class="anchor-link" href="#text-tip" aria-label="文本提示"></a></h2><p> 输入框下方的文本提示可以使用 <code>.form-text</code> 设置样式。如果使用块级元素，则会添加上外边距，以便与上方的输入框之间留出间距。示例中的密码框通过 <code>aria-describedby</code> 关联到下方的提示文本。 </p><div class="docs-callout docs-callout-warning"><strong>无障碍提示：</strong>应使用 <code>aria-describedby</code> 属性，将文本提示的 <code>id</code> 关联到它所属的表单控件。这能确保屏幕阅读器等辅助技术在用户聚焦或进入控件时朗读该提示。 </div><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$19, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$24, { code: unref(text_tip_default) }, null, _parent));
			_push(`<h2 id="disabled-status">禁用状态<a class="anchor-link" href="#disabled-status" aria-label="禁用状态"></a></h2><p> 在输入框上添加 <code>disabled</code> 布尔属性可使其显示为灰色、移除指针事件并阻止聚焦，其值也不会随表单提交。示例包含仅设置 <code>disabled</code> 的输入框，以及同时设置 <code>disabled</code> 和 <code>readonly</code> 的写法。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$18, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$24, { code: unref(disabled_status_default) }, null, _parent));
			_push(`<h2 id="readonly-status">只读状态<a class="anchor-link" href="#readonly-status" aria-label="只读状态"></a></h2><p> 在输入框上添加 <code>readonly</code> 布尔属性可阻止用户修改输入框的值，但值仍会随表单提交。<code>readonly</code> 输入框仍然可以聚焦和选中，而 <code>disabled</code> 输入框则不能。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$17, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$24, { code: unref(readonly_status_default) }, null, _parent));
			_push(`<h2 id="readonly-text">只读纯文本<a class="anchor-link" href="#readonly-text" aria-label="只读纯文本"></a></h2><p> 如果你希望表单中的 <code>&lt;input readonly&gt;</code> 元素以纯文本样式显示，请将 <code>.form-control</code> 替换为 <code>.form-control-plaintext</code>，以移除默认的表单字段样式并保留正确的 <code>margin</code> 和 <code>padding</code>。示例上方是只读纯文本用户名，下方是普通可编辑的地址输入框，便于对比两者的布局与样式。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$16, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$24, { code: unref(readonly_text_default) }, null, _parent));
			_push(`<h2 id="group">组合型输入框<a class="anchor-link" href="#group" aria-label="组合型输入框"></a></h2><p> 通过在输入框的左侧或右侧添加文本、按钮或按钮组来扩展输入框，多个附加项和输入框需放在同一个 <code>.input-group</code> 中。更多示例见 <a href="https://bootstrap-zh.cn/docs/5.3/forms/input-group/">Bootstrap 输入框组</a>。 </p><h3 id="group-text">文本附加项<a class="anchor-link" href="#group-text" aria-label="文本附加项"></a></h3><p> 将文本放入 <code>.input-group-text</code> 即可作为附加项，可以只放在输入框左侧或右侧，也可以同时在两侧放置。示例还展示了在输入框组外使用 <code>.form-text</code> 显示帮助文本，以及将附加项与 <code>.form-floating</code> 浮动标签组合使用。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$15, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$24, { code: unref(group_text_default) }, null, _parent));
			_push(`<h3 id="group-button">按钮附加项<a class="anchor-link" href="#group-button" aria-label="按钮附加项"></a></h3><p> 将按钮放入输入框组即可作为附加项，按钮可以位于输入框左侧或右侧，也可以在同一侧放置多个按钮。示例中右侧带有清除图标的按钮会在点击时将输入框的绑定值清空。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$14, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$24, { code: unref(group_button_default) }, null, _parent));
			_push(`<h3 id="group-many">多个输入框<a class="anchor-link" href="#group-many" aria-label="多个输入框"></a></h3><p> 在同一个 <code>.input-group</code> 中放入多个 <code>.form-control</code>，即可将多个输入框组合在一起。示例以一个文本附加项配合“名”和“姓”两个输入框，每个输入框都通过 <code>aria-label</code> 说明用途。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$13, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$24, { code: unref(group_many_default) }, null, _parent));
			_push(`<h3 id="group-dropdown">下拉菜单附加项<a class="anchor-link" href="#group-dropdown" aria-label="下拉菜单附加项"></a></h3><p> 使用 <code>BvDropdown</code> 组件可以在输入框左侧或右侧添加下拉菜单，并通过 <code>toggle-class</code> 保留按钮样式；右侧按钮通过 <code>placement=&quot;bottom-end&quot;</code> 让菜单右对齐。也可以将普通按钮与添加了 <code>.dropdown-toggle-split</code> 样式的 <code>BvDropdown</code> 组合成分段式按钮，放在输入框的任一侧。位于输入框左侧的按钮需要添加 <code>.rounded-end-0</code>，原因如下。 </p><div class="docs-callout docs-callout-warning"><strong class="d-block mb-1">为什么左侧下拉按钮要添加 <code>.rounded-end-0</code>？</strong><p class="mb-0"> Bootstrap 的 <code>.input-group</code> 依赖子元素的位置选择器（如 <code>:first-child</code>、<code>:last-child</code>、<code>:nth-last-child(n+3)</code>）自动分配各控件的左右圆角，并对 <code>.dropdown-toggle</code>、<code>.dropdown-menu</code> 设置了单独的匹配条件；当输入框组带有 <code>.has-validation</code> 时，所需的兄弟节点数量还会增加。由于 <code>BvDropdown</code> 不使用 <code>.dropdown</code> 包裹层，组件结构（例如菜单是否作为兄弟节点渲染）以及校验反馈元素都会影响兄弟节点的数量与位置，这些位置选择器可能无法命中，导致按钮右侧仍保留圆角，与后面的输入框拼接时出现圆角缝隙或边框重叠。 </p><p class="mt-2 mb-0"> 在左侧下拉按钮（包括分段按钮中的下拉切换按钮）的 <code>toggle-class</code> 中显式添加 Bootstrap 工具类 <code>.rounded-end-0</code>，即可强制移除按钮右侧圆角，使其与右侧输入框无缝衔接。右侧按钮本身就位于输入框组末尾，应保留右侧圆角，因此不需要添加该工具类。 </p></div><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$12, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$24, { code: unref(group_dropdown_default) }, null, _parent));
			_push(`<h3 id="group-check-radio">复选框和单选框<a class="anchor-link" href="#group-check-radio" aria-label="复选框和单选框"></a></h3><p> 在 <code>.input-group-text</code> 中放置复选框或单选框，即可将其作为输入框组的附加项。当附加项中没有可见文本时，建议为 <code>.form-check-input</code> 添加 <code>.mt-0</code>，以避免垂直对齐偏移。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$11, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$24, { code: unref(group_check_radio_default) }, null, _parent));
			_push(`<h3 id="group-size">组合型尺寸<a class="anchor-link" href="#group-size" aria-label="组合型尺寸"></a></h3><p> 将 <code>.input-group-sm</code> 或 <code>.input-group-lg</code> 添加到 <code>.input-group</code> 本身，组内的输入框和附加项会自动调整尺寸，无需在每个元素上重复设置尺寸类；不添加时为默认尺寸。 </p><p><strong>不支持仅对输入框组中的单个元素设置尺寸。</strong></p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$10, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$24, { code: unref(group_size_default) }, null, _parent));
			_push(`<h2 id="input-len-limit">输入长度限制<a class="anchor-link" href="#input-len-limit" aria-label="输入长度限制"></a></h2><p> 通过 <code>maxlength</code> 属性设置最大输入长度。示例使用 <code>v-model</code> 绑定文本，并通过字符串的 <code>length</code> 实时显示已输入字数，分别演示了在输入框组内显示计数，以及在输入框下方以 <code>.form-text</code> 右对齐显示计数两种样式。两个输入框共用同一个绑定值，因此内容和计数会保持同步。 </p><p class="small text-body-secondary"><code>maxlength</code> 由浏览器限制用户的输入长度，但仍应在服务端校验最终提交的数据；另外 <code>length</code> 按 UTF-16 码元计数，部分字符（如 emoji）会占用两个长度。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$9, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$24, { code: unref(input_len_limit_default) }, null, _parent));
			_push(`<h2 id="datalist">数据列表 datalist<a class="anchor-link" href="#datalist" aria-label="数据列表 datalist"></a></h2><p> 通过输入框的 <code>list</code> 属性关联 <code>&lt;datalist&gt;</code> 的 <code>id</code>，即可为输入框提供一组可自动完成或供选择的 <code>&lt;option&gt;</code> 建议。与 <code>&lt;select&gt;</code> 不同，<code>&lt;datalist&gt;</code> 只提供建议，用户仍然可以输入列表之外的值。虽然大多数浏览器和操作系统都提供了一定支持，但下拉菜单的样式和交互并不一致。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$8, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$24, { code: unref(datalist_default) }, null, _parent));
			_push(`<h2 id="password">密码输入<a class="anchor-link" href="#password" aria-label="密码输入"></a></h2><p><code>&lt;input type=&quot;password&quot;&gt;</code> 用于输入密码等敏感信息。它提供视觉遮蔽（字符显示为圆点或星号），但<strong>不提供任何实质性的安全保护</strong>——值在 DOM 中仍是明文，传输安全依赖 HTTPS。 </p><p><code>autocomplete</code> 属性直接影响密码管理器的识别与填充行为，常见取值如下：</p><div class="table-responsive"><table class="table"><thead><tr><th>场景</th><th>推荐值</th><th>描述</th></tr></thead><tbody><tr><td>登录时的当前密码</td><td><code>current-password</code></td><td>用于填写已有账号的密码，便于密码管理器自动填充已保存的凭据。用错会导致密码管理器无法正确识别字段。</td></tr><tr><td>注册时的新密码</td><td><code>new-password</code></td><td>用于注册或修改密码，密码管理器可据此提供生成强密码的建议，而不是自动填充旧密码。</td></tr><tr><td>一次性验证码</td><td><code>one-time-code</code></td><td> 用于一次性验证码（如短信验证码），移动端可在键盘或自动填充栏中直接建议收到的验证码，减少手动切换应用复制粘贴的麻烦。通常用于验证码输入框，也可以用于密码框。 </td></tr></tbody></table></div><p> 示例分别以基础输入框、带锁图标的输入框组和浮动标签三种布局，演示了 <code>current-password</code>、<code>new-password</code> 和 <code>one-time-code</code> 的用法。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$7, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$24, { code: unref(password_default) }, null, _parent));
			_push(`<h2 id="number">数字输入<a class="anchor-link" href="#number" aria-label="数字输入"></a></h2><p><code>&lt;input type=&quot;number&quot;&gt;</code> 用于输入数字，浏览器通常会提供步进按钮，移动端则倾向于唤起数字键盘。示例通过 <code>v-model</code> 绑定数值，并分别展示默认样式与添加 <code>.border-primary</code> 自定义边框颜色的效果。 </p><p class="small text-body-secondary"><strong>注意：</strong>不同浏览器对数字输入的步进、限制和小数输入表现存在差异，<code>min</code>、<code>max</code>、<code>step</code> 等属性仅提供客户端约束，始终应在服务端校验提交的值。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$6, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$24, { code: unref(number_default) }, null, _parent));
			_push(`<h2 id="date">日期输入<a class="anchor-link" href="#date" aria-label="日期输入"></a></h2><p><code>&lt;input type=&quot;date&quot;&gt;</code> 提供浏览器原生的日期选择器，绑定值的格式为 <code>YYYY-MM-DD</code>。示例通过 <code>min</code> 和 <code>max</code> 限制可选日期范围，并展示两种布局：独立日期输入框，以及右侧带有清除按钮的输入框组——点击按钮会将绑定值置空。下方 <code>&lt;output&gt;</code> 实时显示当前值；两个输入框共用同一个绑定值。 </p><p class="small text-body-secondary"><strong>注意：</strong>原生日期控件的界面和交互因浏览器与操作系统而异，<code>min</code> / <code>max</code> 仅提供客户端约束，始终应在服务端再次校验日期范围。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$5, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$24, { code: unref(date_default) }, null, _parent));
			_push(`<h2 id="time">时间输入<a class="anchor-link" href="#time" aria-label="时间输入"></a></h2><p><code>&lt;input type=&quot;time&quot;&gt;</code> 提供浏览器原生的时间选择器，绑定值通常为 <code>HH:mm</code>（设置秒或小数秒时可能包含秒）。示例展示独立时间输入框，以及右侧带有清除按钮的输入框组——点击按钮会将绑定值置空，下方 <code>&lt;output&gt;</code> 实时显示当前值；两个输入框共用同一个绑定值。 </p><p class="small text-body-secondary"><strong>注意：</strong>原生时间控件的界面和精度因浏览器、操作系统而异，且 <code>min</code>、<code>max</code>、<code>step</code> 等属性在不同设备上的支持度不同，使用前请做好目标浏览器测试，并始终在服务端校验。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$4, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$24, { code: unref(time_default) }, null, _parent));
			_push(`<h2 id="email">邮件输入<a class="anchor-link" href="#email" aria-label="邮件输入"></a></h2><p><code>&lt;input type=&quot;email&quot;&gt;</code> 用于输入电子邮箱地址。在移动设备上，它通常会唤起带有 <code>@</code> 键优化的键盘，便于快速输入。示例使用 <code>.form-control</code> 与 <code>v-model</code> 绑定邮箱值。 </p><p class="small text-body-secondary"><strong>注意：</strong>浏览器的原生校验只会检查邮箱格式是否基本符合要求，不会验证地址是否真实存在，始终应在服务端校验。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$3, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$24, { code: unref(email_default) }, null, _parent));
			_push(`<h2 id="tel">电话输入<a class="anchor-link" href="#tel" aria-label="电话输入"></a></h2><p><code>&lt;input type=&quot;tel&quot;&gt;</code> 用于输入电话号码。它的主要价值在于移动端唤起便于输入号码的键盘，以及配合 <code>autocomplete</code> 实现自动填充；但浏览器不会像处理 <code>email</code> 那样校验其格式，因为各国电话号码格式差异很大。示例使用 <code>.form-control</code> 与 <code>v-model</code> 绑定号码。 </p><p class="small text-body-secondary"><strong>注意：</strong>始终应在服务端校验电话号码是否有效，如有需要可结合 <code>pattern</code> 属性做简单的客户端格式限制。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$2, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$24, { code: unref(tel_default) }, null, _parent));
			_push(`<h2 id="search">搜索词输入<a class="anchor-link" href="#search" aria-label="搜索词输入"></a></h2><p><code>&lt;input type=&quot;search&quot;&gt;</code> 用于输入搜索关键词。示例展示两种提交方式：第一种直接监听输入框的 <code>Enter</code> 键（<code>@keydown.enter</code>），第二种将输入框与提交按钮放入 <code>&lt;form&gt;</code>，通过表单的 <code>submit</code> 事件处理。两个输入框都设置了 <code>enterkeyhint=&quot;search&quot;</code>，提示移动端键盘将回车键显示为“搜索”，并使用 <code>v-model.trim</code> 自动去除首尾空白；<code>handleSearch</code> 会在关键词非空时调用 <code>alertMessage</code> 弹出提示，用于演示搜索动作。 </p><p>与 <code>type=&quot;text&quot;</code> 相比，主要差异有两点：</p><ul><li>浏览器可能会显示内置的清除按钮，点击即可立即清空搜索词；在部分浏览器（如 Chrome）中按 <kbd>Esc</kbd> 键也可清除。</li><li>浏览器倾向于保存用户在该站点输入过的搜索历史，并在后续输入时作为自动完成建议展示。</li></ul><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$24, { code: unref(search_default) }, null, _parent));
			_push(ssrRenderComponent(_sfc_main$25, null, null, _parent));
			_push(`</article><nav${ssrRenderAttrs(mergeProps({
				class: "docs-toc",
				"aria-label": "本页目录"
			}, ssrGetDirectiveProps(_ctx, _directive_scrollspy)))}><ul><li><a href="#basic-usage">基础用法</a></li><li><a href="#with-label">普通标签</a></li><li><a href="#float-label">浮动标签</a></li><li><a href="#size">尺寸</a></li><li><a href="#text-tip">文本提示</a></li><li><a href="#disabled-status">禁用状态</a></li><li><a href="#readonly-status">只读状态</a></li><li><a href="#readonly-text">只读纯文本</a></li><li><a href="#group">组合型输入框</a><ul><li><a href="#group-text">文本附加项</a></li><li><a href="#group-button">按钮附加项</a></li><li><a href="#group-many">多个输入框</a></li><li><a href="#group-dropdown">下拉菜单附加项</a></li><li><a href="#group-check-radio">复选框和单选框</a></li><li><a href="#group-size">组合型尺寸</a></li></ul></li><li><a href="#input-len-limit">输入长度限制</a></li><li><a href="#datalist">数据列表 datalist</a></li><li><a href="#password">密码输入</a></li><li><a href="#number">数字输入</a></li><li><a href="#date">日期输入</a></li><li><a href="#time">时间输入</a></li><li><a href="#email">邮件输入</a></li><li><a href="#tel">电话输入</a></li><li><a href="#search">搜索词输入</a></li></ul></nav><!--]-->`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/text-input/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export { _sfc_main as default };
