import { createBlock, createVNode, mergeProps, openBlock, ref, resolveComponent, resolveDirective, toDisplayString, unref, useSSRContext, withCtx, withModifiers } from "vue";
import { ssrGetDirectiveProps, ssrInterpolate, ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { a as alertMessage, u as data_default } from "../main.mjs";
import { orderBy } from "es-toolkit";
import { n as _sfc_main$21, t as _sfc_main$22 } from "./DocsPager-BIdC0rtp.js";
import { useSeoMeta } from "@unhead/vue";
// src/docs/components/table/basic-usage.vue
var _sfc_main$20 = {
	__name: "basic-usage",
	__ssrInlineRender: true,
	setup(__props) {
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
			const _component_BvTable = resolveComponent("BvTable");
			const _component_BvTableCol = resolveComponent("BvTableCol");
			_push(ssrRenderComponent(_component_BvTable, mergeProps({ data: tableData }, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(_component_BvTableCol, {
							header: "#",
							type: "index"
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_component_BvTableCol, {
							header: "Name",
							width: "100px"
						}, {
							body: withCtx((slotProps, _push, _parent, _scopeId) => {
								if (_push) _push(`<a href="#" class="link-body-emphasis link-offset-2"${_scopeId}>${ssrInterpolate(slotProps.item.name)}</a>`);
								else return [createVNode("a", {
									href: "#",
									class: "link-body-emphasis link-offset-2",
									onClick: withModifiers(($event) => unref(alertMessage)({ message: "row-" + slotProps.index }), ["prevent"])
								}, toDisplayString(slotProps.item.name), 9, ["onClick"])];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(_component_BvTableCol, {
							header: "Address",
							field: "address"
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_component_BvTableCol, { header: "Operation" }, {
							body: withCtx(({ item }, _push, _parent, _scopeId) => {
								if (_push) _push(`<div class="hstack gap-3 flex-wrap"${_scopeId}><button type="button" class="btn btn-link p-0 text-decoration-none"${_scopeId}>编辑</button><button type="button" class="btn btn-link p-0 text-decoration-none"${_scopeId}>删除</button></div>`);
								else return [createVNode("div", { class: "hstack gap-3 flex-wrap" }, [createVNode("button", {
									type: "button",
									class: "btn btn-link p-0 text-decoration-none",
									onClick: ($event) => unref(alertMessage)({
										type: "success",
										message: item.code
									})
								}, "编辑", 8, ["onClick"]), createVNode("button", {
									type: "button",
									class: "btn btn-link p-0 text-decoration-none",
									onClick: ($event) => unref(alertMessage)({
										type: "danger",
										message: item.code
									})
								}, "删除", 8, ["onClick"])])];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [
						createVNode(_component_BvTableCol, {
							header: "#",
							type: "index"
						}),
						createVNode(_component_BvTableCol, {
							header: "Name",
							width: "100px"
						}, {
							body: withCtx((slotProps) => [createVNode("a", {
								href: "#",
								class: "link-body-emphasis link-offset-2",
								onClick: withModifiers(($event) => unref(alertMessage)({ message: "row-" + slotProps.index }), ["prevent"])
							}, toDisplayString(slotProps.item.name), 9, ["onClick"])]),
							_: 1
						}),
						createVNode(_component_BvTableCol, {
							header: "Address",
							field: "address"
						}),
						createVNode(_component_BvTableCol, { header: "Operation" }, {
							body: withCtx(({ item }) => [createVNode("div", { class: "hstack gap-3 flex-wrap" }, [createVNode("button", {
								type: "button",
								class: "btn btn-link p-0 text-decoration-none",
								onClick: ($event) => unref(alertMessage)({
									type: "success",
									message: item.code
								})
							}, "编辑", 8, ["onClick"]), createVNode("button", {
								type: "button",
								class: "btn btn-link p-0 text-decoration-none",
								onClick: ($event) => unref(alertMessage)({
									type: "danger",
									message: item.code
								})
							}, "删除", 8, ["onClick"])])]),
							_: 1
						})
					];
				}),
				_: 1
			}, _parent));
		};
	}
};
var _sfc_setup$20 = _sfc_main$20.setup;
_sfc_main$20.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/table/basic-usage.vue");
	return _sfc_setup$20 ? _sfc_setup$20(props, ctx) : void 0;
};
// src/docs/components/table/bordered-color.vue
var _sfc_main$19 = {
	__name: "bordered-color",
	__ssrInlineRender: true,
	setup(__props) {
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
			const _component_BvTable = resolveComponent("BvTable");
			const _component_BvTableCol = resolveComponent("BvTableCol");
			_push(ssrRenderComponent(_component_BvTable, mergeProps({
				data: tableData,
				"table-class": "table-bordered border-primary"
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(_component_BvTableCol, {
							header: "Code",
							field: "code"
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_component_BvTableCol, {
							header: "Name",
							field: "name"
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_component_BvTableCol, {
							header: "Address",
							field: "address"
						}, null, _parent, _scopeId));
					} else return [
						createVNode(_component_BvTableCol, {
							header: "Code",
							field: "code"
						}),
						createVNode(_component_BvTableCol, {
							header: "Name",
							field: "name"
						}),
						createVNode(_component_BvTableCol, {
							header: "Address",
							field: "address"
						})
					];
				}),
				_: 1
			}, _parent));
		};
	}
};
var _sfc_setup$19 = _sfc_main$19.setup;
_sfc_main$19.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/table/bordered-color.vue");
	return _sfc_setup$19 ? _sfc_setup$19(props, ctx) : void 0;
};
// src/docs/components/table/bordered.vue
var _sfc_main$18 = {
	__name: "bordered",
	__ssrInlineRender: true,
	setup(__props) {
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
			const _component_BvTable = resolveComponent("BvTable");
			const _component_BvTableCol = resolveComponent("BvTableCol");
			_push(ssrRenderComponent(_component_BvTable, mergeProps({
				data: tableData,
				"table-class": "table-bordered"
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(_component_BvTableCol, {
							header: "Code",
							field: "code"
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_component_BvTableCol, {
							header: "Name",
							field: "name"
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_component_BvTableCol, {
							header: "Address",
							field: "address"
						}, null, _parent, _scopeId));
					} else return [
						createVNode(_component_BvTableCol, {
							header: "Code",
							field: "code"
						}),
						createVNode(_component_BvTableCol, {
							header: "Name",
							field: "name"
						}),
						createVNode(_component_BvTableCol, {
							header: "Address",
							field: "address"
						})
					];
				}),
				_: 1
			}, _parent));
		};
	}
};
var _sfc_setup$18 = _sfc_main$18.setup;
_sfc_main$18.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/table/bordered.vue");
	return _sfc_setup$18 ? _sfc_setup$18(props, ctx) : void 0;
};
// src/docs/components/table/borderless.vue
var _sfc_main$17 = {
	__name: "borderless",
	__ssrInlineRender: true,
	setup(__props) {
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
			const _component_BvTable = resolveComponent("BvTable");
			const _component_BvTableCol = resolveComponent("BvTableCol");
			_push(ssrRenderComponent(_component_BvTable, mergeProps({
				data: tableData,
				"table-class": "table-borderless"
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(_component_BvTableCol, {
							header: "Code",
							field: "code"
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_component_BvTableCol, {
							header: "Name",
							field: "name"
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_component_BvTableCol, {
							header: "Address",
							field: "address"
						}, null, _parent, _scopeId));
					} else return [
						createVNode(_component_BvTableCol, {
							header: "Code",
							field: "code"
						}),
						createVNode(_component_BvTableCol, {
							header: "Name",
							field: "name"
						}),
						createVNode(_component_BvTableCol, {
							header: "Address",
							field: "address"
						})
					];
				}),
				_: 1
			}, _parent));
		};
	}
};
var _sfc_setup$17 = _sfc_main$17.setup;
_sfc_main$17.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/table/borderless.vue");
	return _sfc_setup$17 ? _sfc_setup$17(props, ctx) : void 0;
};
// src/docs/components/table/checkbox-row.vue
var _sfc_main$16 = {
	__name: "checkbox-row",
	__ssrInlineRender: true,
	setup(__props) {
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
		const tableCheckboxRef = ref(null);
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BvTable = resolveComponent("BvTable");
			const _component_BvTableCol = resolveComponent("BvTableCol");
			_push(`<!--[-->`);
			_push(ssrRenderComponent(_component_BvTable, {
				ref_key: "tableCheckboxRef",
				ref: tableCheckboxRef,
				data: tableData,
				"table-class": "table-hover"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(_component_BvTableCol, {
							type: "checkbox",
							field: "code"
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_component_BvTableCol, {
							header: "Code",
							field: "code"
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_component_BvTableCol, {
							header: "Name",
							field: "name"
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_component_BvTableCol, {
							header: "Address",
							field: "address"
						}, null, _parent, _scopeId));
					} else return [
						createVNode(_component_BvTableCol, {
							type: "checkbox",
							field: "code"
						}),
						createVNode(_component_BvTableCol, {
							header: "Code",
							field: "code"
						}),
						createVNode(_component_BvTableCol, {
							header: "Name",
							field: "name"
						}),
						createVNode(_component_BvTableCol, {
							header: "Address",
							field: "address"
						})
					];
				}),
				_: 1
			}, _parent));
			_push(`<div class="hstack gap-3 flex-wrap"><button type="button" class="btn btn-outline-primary">getCheckboxSelectedKeys</button><button type="button" class="btn btn-outline-primary">setCheckboxSelectedKeys</button></div><!--]-->`);
		};
	}
};
var _sfc_setup$16 = _sfc_main$16.setup;
_sfc_main$16.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/table/checkbox-row.vue");
	return _sfc_setup$16 ? _sfc_setup$16(props, ctx) : void 0;
};
// src/docs/components/table/content-truncate.vue
var _sfc_main$15 = {
	__name: "content-truncate",
	__ssrInlineRender: true,
	setup(__props) {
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
			const _component_BvTable = resolveComponent("BvTable");
			const _component_BvTableCol = resolveComponent("BvTableCol");
			const _component_BvTooltip = resolveComponent("BvTooltip");
			_push(ssrRenderComponent(_component_BvTable, mergeProps({ data: tableData }, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(_component_BvTableCol, {
							header: "Code",
							field: "code"
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_component_BvTableCol, {
							header: "Name",
							field: "name"
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_component_BvTableCol, { header: "Address" }, {
							body: withCtx(({ item }, _push, _parent, _scopeId) => {
								if (_push) _push(ssrRenderComponent(_component_BvTooltip, { content: item.address }, {
									default: withCtx((_, _push, _parent, _scopeId) => {
										if (_push) _push(`<span class="text-truncate d-inline-block" style="width:8rem;"${_scopeId}>${ssrInterpolate(item.address)}</span>`);
										else return [createVNode("span", {
											class: "text-truncate d-inline-block",
											style: { "width": "8rem" }
										}, toDisplayString(item.address), 1)];
									}),
									_: 2
								}, _parent, _scopeId));
								else return [createVNode(_component_BvTooltip, { content: item.address }, {
									default: withCtx(() => [createVNode("span", {
										class: "text-truncate d-inline-block",
										style: { "width": "8rem" }
									}, toDisplayString(item.address), 1)]),
									_: 2
								}, 1032, ["content"])];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [
						createVNode(_component_BvTableCol, {
							header: "Code",
							field: "code"
						}),
						createVNode(_component_BvTableCol, {
							header: "Name",
							field: "name"
						}),
						createVNode(_component_BvTableCol, { header: "Address" }, {
							body: withCtx(({ item }) => [createVNode(_component_BvTooltip, { content: item.address }, {
								default: withCtx(() => [createVNode("span", {
									class: "text-truncate d-inline-block",
									style: { "width": "8rem" }
								}, toDisplayString(item.address), 1)]),
								_: 2
							}, 1032, ["content"])]),
							_: 1
						})
					];
				}),
				_: 1
			}, _parent));
		};
	}
};
var _sfc_setup$15 = _sfc_main$15.setup;
_sfc_main$15.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/table/content-truncate.vue");
	return _sfc_setup$15 ? _sfc_setup$15(props, ctx) : void 0;
};
// src/docs/components/table/data-sort.vue
var _sfc_main$14 = {
	__name: "data-sort",
	__ssrInlineRender: true,
	setup(__props) {
		const loading = ref(false);
		const sortData = [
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
		const tableData = ref(sortData);
		function handleSortChange(field, order) {
			console.log(field);
			console.log(order);
			loading.value = true;
			setTimeout(() => {
				if (order !== null) tableData.value = orderBy(sortData, [field], [order]);
				else tableData.value = sortData;
				loading.value = false;
			}, 1e3);
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_bv_loading = resolveComponent("bv-loading");
			const _component_BvTable = resolveComponent("BvTable");
			const _component_BvTableCol = resolveComponent("BvTableCol");
			_push(ssrRenderComponent(_component_bv_loading, mergeProps({ loading: loading.value }, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(ssrRenderComponent(_component_BvTable, {
						data: tableData.value,
						onSortChange: handleSortChange
					}, {
						default: withCtx((_, _push, _parent, _scopeId) => {
							if (_push) {
								_push(ssrRenderComponent(_component_BvTableCol, {
									header: "Code",
									field: "code",
									sortable: "local"
								}, null, _parent, _scopeId));
								_push(ssrRenderComponent(_component_BvTableCol, {
									header: "Name",
									field: "name",
									sortable: "remote"
								}, null, _parent, _scopeId));
								_push(ssrRenderComponent(_component_BvTableCol, {
									header: "Address",
									field: "address"
								}, null, _parent, _scopeId));
							} else return [
								createVNode(_component_BvTableCol, {
									header: "Code",
									field: "code",
									sortable: "local"
								}),
								createVNode(_component_BvTableCol, {
									header: "Name",
									field: "name",
									sortable: "remote"
								}),
								createVNode(_component_BvTableCol, {
									header: "Address",
									field: "address"
								})
							];
						}),
						_: 1
					}, _parent, _scopeId));
					else return [createVNode(_component_BvTable, {
						data: tableData.value,
						onSortChange: handleSortChange
					}, {
						default: withCtx(() => [
							createVNode(_component_BvTableCol, {
								header: "Code",
								field: "code",
								sortable: "local"
							}),
							createVNode(_component_BvTableCol, {
								header: "Name",
								field: "name",
								sortable: "remote"
							}),
							createVNode(_component_BvTableCol, {
								header: "Address",
								field: "address"
							})
						]),
						_: 1
					}, 8, ["data"])];
				}),
				_: 1
			}, _parent));
		};
	}
};
var _sfc_setup$14 = _sfc_main$14.setup;
_sfc_main$14.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/table/data-sort.vue");
	return _sfc_setup$14 ? _sfc_setup$14(props, ctx) : void 0;
};
// src/docs/components/table/expand-row.vue
var _sfc_main$13 = {
	__name: "expand-row",
	__ssrInlineRender: true,
	setup(__props) {
		const tableExpandData = ref([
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
		]);
		const details = [
			{
				name: "Jerry1",
				state: "California",
				city: "San Francisco"
			},
			{
				name: "Jerry2",
				state: "California",
				city: "San Francisco"
			},
			{
				name: "Jerry3",
				state: "California",
				city: "San Francisco"
			}
		];
		function handleExpand(key) {
			console.log(key);
			setTimeout(() => {
				if (key === 1001) tableExpandData.value[0].details = details;
				else if (key === 1002) tableExpandData.value[1].details = details;
				else if (key === 1003) tableExpandData.value[2].details = details;
			}, 1e3);
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BvTable = resolveComponent("BvTable");
			const _component_BvTableCol = resolveComponent("BvTableCol");
			_push(ssrRenderComponent(_component_BvTable, mergeProps({
				data: tableExpandData.value,
				onExpandChange: handleExpand
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(_component_BvTableCol, {
							type: "expand",
							field: "code"
						}, {
							body: withCtx(({ item }, _push, _parent, _scopeId) => {
								if (_push) {
									if (item.details) {
										_push(`<div${_scopeId}>`);
										_push(ssrRenderComponent(_component_BvTable, {
											data: item.details,
											caption: `${item.name} details:`,
											"table-class": "caption-top table-bordered table-hover border-info"
										}, {
											default: withCtx((_, _push, _parent, _scopeId) => {
												if (_push) {
													_push(ssrRenderComponent(_component_BvTableCol, {
														header: "#",
														type: "index"
													}, null, _parent, _scopeId));
													_push(ssrRenderComponent(_component_BvTableCol, {
														header: "Name",
														field: "name"
													}, null, _parent, _scopeId));
													_push(ssrRenderComponent(_component_BvTableCol, {
														header: "State",
														field: "state"
													}, null, _parent, _scopeId));
													_push(ssrRenderComponent(_component_BvTableCol, {
														header: "City",
														field: "city"
													}, null, _parent, _scopeId));
												} else return [
													createVNode(_component_BvTableCol, {
														header: "#",
														type: "index"
													}),
													createVNode(_component_BvTableCol, {
														header: "Name",
														field: "name"
													}),
													createVNode(_component_BvTableCol, {
														header: "State",
														field: "state"
													}),
													createVNode(_component_BvTableCol, {
														header: "City",
														field: "city"
													})
												];
											}),
											_: 2
										}, _parent, _scopeId));
										_push(`</div>`);
									} else _push(`<div class="spinner-border" role="status"${_scopeId}><span class="visually-hidden"${_scopeId}>Loading...</span></div>`);
								} else return [item.details ? (openBlock(), createBlock("div", { key: 0 }, [createVNode(_component_BvTable, {
									data: item.details,
									caption: `${item.name} details:`,
									"table-class": "caption-top table-bordered table-hover border-info"
								}, {
									default: withCtx(() => [
										createVNode(_component_BvTableCol, {
											header: "#",
											type: "index"
										}),
										createVNode(_component_BvTableCol, {
											header: "Name",
											field: "name"
										}),
										createVNode(_component_BvTableCol, {
											header: "State",
											field: "state"
										}),
										createVNode(_component_BvTableCol, {
											header: "City",
											field: "city"
										})
									]),
									_: 1
								}, 8, ["data", "caption"])])) : (openBlock(), createBlock("div", {
									key: 1,
									class: "spinner-border",
									role: "status"
								}, [createVNode("span", { class: "visually-hidden" }, "Loading...")]))];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(_component_BvTableCol, {
							header: "Code",
							field: "code"
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_component_BvTableCol, {
							header: "Name",
							field: "name"
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_component_BvTableCol, {
							header: "Address",
							field: "address"
						}, null, _parent, _scopeId));
					} else return [
						createVNode(_component_BvTableCol, {
							type: "expand",
							field: "code"
						}, {
							body: withCtx(({ item }) => [item.details ? (openBlock(), createBlock("div", { key: 0 }, [createVNode(_component_BvTable, {
								data: item.details,
								caption: `${item.name} details:`,
								"table-class": "caption-top table-bordered table-hover border-info"
							}, {
								default: withCtx(() => [
									createVNode(_component_BvTableCol, {
										header: "#",
										type: "index"
									}),
									createVNode(_component_BvTableCol, {
										header: "Name",
										field: "name"
									}),
									createVNode(_component_BvTableCol, {
										header: "State",
										field: "state"
									}),
									createVNode(_component_BvTableCol, {
										header: "City",
										field: "city"
									})
								]),
								_: 1
							}, 8, ["data", "caption"])])) : (openBlock(), createBlock("div", {
								key: 1,
								class: "spinner-border",
								role: "status"
							}, [createVNode("span", { class: "visually-hidden" }, "Loading...")]))]),
							_: 1
						}),
						createVNode(_component_BvTableCol, {
							header: "Code",
							field: "code"
						}),
						createVNode(_component_BvTableCol, {
							header: "Name",
							field: "name"
						}),
						createVNode(_component_BvTableCol, {
							header: "Address",
							field: "address"
						})
					];
				}),
				_: 1
			}, _parent));
		};
	}
};
var _sfc_setup$13 = _sfc_main$13.setup;
_sfc_main$13.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/table/expand-row.vue");
	return _sfc_setup$13 ? _sfc_setup$13(props, ctx) : void 0;
};
// src/docs/components/table/group-divider.vue
var _sfc_main$12 = {
	__name: "group-divider",
	__ssrInlineRender: true,
	setup(__props) {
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
			const _component_BvTable = resolveComponent("BvTable");
			const _component_BvTableCol = resolveComponent("BvTableCol");
			_push(ssrRenderComponent(_component_BvTable, mergeProps({
				data: tableData,
				"tfoot-data": [
					"-",
					"-",
					239
				],
				"thead-class": "table-group-divider",
				"tbody-class": "table-group-divider",
				"tfoot-class": "table-group-divider"
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(_component_BvTableCol, {
							header: "Code",
							field: "code"
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_component_BvTableCol, {
							header: "Name",
							field: "name"
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_component_BvTableCol, {
							header: "Address",
							field: "address"
						}, null, _parent, _scopeId));
					} else return [
						createVNode(_component_BvTableCol, {
							header: "Code",
							field: "code"
						}),
						createVNode(_component_BvTableCol, {
							header: "Name",
							field: "name"
						}),
						createVNode(_component_BvTableCol, {
							header: "Address",
							field: "address"
						})
					];
				}),
				_: 1
			}, _parent));
		};
	}
};
var _sfc_setup$12 = _sfc_main$12.setup;
_sfc_main$12.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/table/group-divider.vue");
	return _sfc_setup$12 ? _sfc_setup$12(props, ctx) : void 0;
};
// src/docs/components/table/hover-rows.vue
var _sfc_main$11 = {
	__name: "hover-rows",
	__ssrInlineRender: true,
	setup(__props) {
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
			const _component_BvTable = resolveComponent("BvTable");
			const _component_BvTableCol = resolveComponent("BvTableCol");
			_push(ssrRenderComponent(_component_BvTable, mergeProps({
				data: tableData,
				"table-class": "table-hover"
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(_component_BvTableCol, {
							header: "Code",
							field: "code"
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_component_BvTableCol, {
							header: "Name",
							field: "name"
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_component_BvTableCol, {
							header: "Address",
							field: "address"
						}, null, _parent, _scopeId));
					} else return [
						createVNode(_component_BvTableCol, {
							header: "Code",
							field: "code"
						}),
						createVNode(_component_BvTableCol, {
							header: "Name",
							field: "name"
						}),
						createVNode(_component_BvTableCol, {
							header: "Address",
							field: "address"
						})
					];
				}),
				_: 1
			}, _parent));
		};
	}
};
var _sfc_setup$11 = _sfc_main$11.setup;
_sfc_main$11.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/table/hover-rows.vue");
	return _sfc_setup$11 ? _sfc_setup$11(props, ctx) : void 0;
};
// src/docs/components/table/radio-row.vue
var _sfc_main$10 = {
	__name: "radio-row",
	__ssrInlineRender: true,
	setup(__props) {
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
		const tableRadioRef = ref(null);
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BvTable = resolveComponent("BvTable");
			const _component_BvTableCol = resolveComponent("BvTableCol");
			_push(`<!--[-->`);
			_push(ssrRenderComponent(_component_BvTable, {
				ref_key: "tableRadioRef",
				ref: tableRadioRef,
				data: tableData,
				"table-class": "table-hover"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(_component_BvTableCol, {
							type: "radio",
							field: "code"
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_component_BvTableCol, {
							header: "Code",
							field: "code"
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_component_BvTableCol, {
							header: "Name",
							field: "name"
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_component_BvTableCol, {
							header: "Address",
							field: "address"
						}, null, _parent, _scopeId));
					} else return [
						createVNode(_component_BvTableCol, {
							type: "radio",
							field: "code"
						}),
						createVNode(_component_BvTableCol, {
							header: "Code",
							field: "code"
						}),
						createVNode(_component_BvTableCol, {
							header: "Name",
							field: "name"
						}),
						createVNode(_component_BvTableCol, {
							header: "Address",
							field: "address"
						})
					];
				}),
				_: 1
			}, _parent));
			_push(`<div class="hstack gap-3 flex-wrap"><button type="button" class="btn btn-outline-primary">getRadioSelectedKey</button><button type="button" class="btn btn-outline-primary">setRadioSelectedKey</button></div><!--]-->`);
		};
	}
};
var _sfc_setup$10 = _sfc_main$10.setup;
_sfc_main$10.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/table/radio-row.vue");
	return _sfc_setup$10 ? _sfc_setup$10(props, ctx) : void 0;
};
// src/docs/components/table/small-table.vue
var _sfc_main$9 = {
	__name: "small-table",
	__ssrInlineRender: true,
	setup(__props) {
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
			const _component_BvTable = resolveComponent("BvTable");
			const _component_BvTableCol = resolveComponent("BvTableCol");
			_push(ssrRenderComponent(_component_BvTable, mergeProps({
				data: tableData,
				"table-class": "table-sm"
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(_component_BvTableCol, {
							header: "Code",
							field: "code"
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_component_BvTableCol, {
							header: "Name",
							field: "name"
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_component_BvTableCol, {
							header: "Address",
							field: "address"
						}, null, _parent, _scopeId));
					} else return [
						createVNode(_component_BvTableCol, {
							header: "Code",
							field: "code"
						}),
						createVNode(_component_BvTableCol, {
							header: "Name",
							field: "name"
						}),
						createVNode(_component_BvTableCol, {
							header: "Address",
							field: "address"
						})
					];
				}),
				_: 1
			}, _parent));
		};
	}
};
var _sfc_setup$9 = _sfc_main$9.setup;
_sfc_main$9.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/table/small-table.vue");
	return _sfc_setup$9 ? _sfc_setup$9(props, ctx) : void 0;
};
// src/docs/components/table/striped-columns.vue
var _sfc_main$8 = {
	__name: "striped-columns",
	__ssrInlineRender: true,
	setup(__props) {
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
			const _component_BvTable = resolveComponent("BvTable");
			const _component_BvTableCol = resolveComponent("BvTableCol");
			_push(ssrRenderComponent(_component_BvTable, mergeProps({
				data: tableData,
				"table-class": "table-striped-columns"
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(_component_BvTableCol, {
							header: "Code",
							field: "code"
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_component_BvTableCol, {
							header: "Name",
							field: "name"
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_component_BvTableCol, {
							header: "Address",
							field: "address"
						}, null, _parent, _scopeId));
					} else return [
						createVNode(_component_BvTableCol, {
							header: "Code",
							field: "code"
						}),
						createVNode(_component_BvTableCol, {
							header: "Name",
							field: "name"
						}),
						createVNode(_component_BvTableCol, {
							header: "Address",
							field: "address"
						})
					];
				}),
				_: 1
			}, _parent));
		};
	}
};
var _sfc_setup$8 = _sfc_main$8.setup;
_sfc_main$8.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/table/striped-columns.vue");
	return _sfc_setup$8 ? _sfc_setup$8(props, ctx) : void 0;
};
// src/docs/components/table/striped-rows.vue
var _sfc_main$7 = {
	__name: "striped-rows",
	__ssrInlineRender: true,
	setup(__props) {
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
			const _component_BvTable = resolveComponent("BvTable");
			const _component_BvTableCol = resolveComponent("BvTableCol");
			_push(ssrRenderComponent(_component_BvTable, mergeProps({
				data: tableData,
				"table-class": "table-striped"
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(_component_BvTableCol, {
							header: "Code",
							field: "code"
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_component_BvTableCol, {
							header: "Name",
							field: "name"
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_component_BvTableCol, {
							header: "Address",
							field: "address"
						}, null, _parent, _scopeId));
					} else return [
						createVNode(_component_BvTableCol, {
							header: "Code",
							field: "code"
						}),
						createVNode(_component_BvTableCol, {
							header: "Name",
							field: "name"
						}),
						createVNode(_component_BvTableCol, {
							header: "Address",
							field: "address"
						})
					];
				}),
				_: 1
			}, _parent));
		};
	}
};
var _sfc_setup$7 = _sfc_main$7.setup;
_sfc_main$7.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/table/striped-rows.vue");
	return _sfc_setup$7 ? _sfc_setup$7(props, ctx) : void 0;
};
// src/docs/components/table/table-caption.vue
var _sfc_main$6 = {
	__name: "table-caption",
	__ssrInlineRender: true,
	setup(__props) {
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
			const _component_BvTable = resolveComponent("BvTable");
			const _component_BvTableCol = resolveComponent("BvTableCol");
			_push(`<!--[-->`);
			_push(ssrRenderComponent(_component_BvTable, {
				data: tableData,
				caption: "List of users"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(_component_BvTableCol, {
							header: "Code",
							field: "code"
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_component_BvTableCol, {
							header: "Name",
							field: "name"
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_component_BvTableCol, {
							header: "Address",
							field: "address"
						}, null, _parent, _scopeId));
					} else return [
						createVNode(_component_BvTableCol, {
							header: "Code",
							field: "code"
						}),
						createVNode(_component_BvTableCol, {
							header: "Name",
							field: "name"
						}),
						createVNode(_component_BvTableCol, {
							header: "Address",
							field: "address"
						})
					];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_BvTable, {
				data: tableData,
				caption: "List of users",
				"table-class": "caption-top"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(_component_BvTableCol, {
							header: "Code",
							field: "code"
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_component_BvTableCol, {
							header: "Name",
							field: "name"
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_component_BvTableCol, {
							header: "Address",
							field: "address"
						}, null, _parent, _scopeId));
					} else return [
						createVNode(_component_BvTableCol, {
							header: "Code",
							field: "code"
						}),
						createVNode(_component_BvTableCol, {
							header: "Name",
							field: "name"
						}),
						createVNode(_component_BvTableCol, {
							header: "Address",
							field: "address"
						})
					];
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
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/table/table-caption.vue");
	return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
// src/docs/components/table/tfoot-data.vue
var _sfc_main$5 = {
	__name: "tfoot-data",
	__ssrInlineRender: true,
	setup(__props) {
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
			const _component_BvTable = resolveComponent("BvTable");
			const _component_BvTableCol = resolveComponent("BvTableCol");
			_push(ssrRenderComponent(_component_BvTable, mergeProps({
				data: tableData,
				"tfoot-data": [
					"-",
					"-",
					239
				],
				"tfoot-class": "table-info"
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(_component_BvTableCol, {
							header: "Code",
							field: "code"
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_component_BvTableCol, {
							header: "Name",
							field: "name"
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_component_BvTableCol, {
							header: "Address",
							field: "address"
						}, null, _parent, _scopeId));
					} else return [
						createVNode(_component_BvTableCol, {
							header: "Code",
							field: "code"
						}),
						createVNode(_component_BvTableCol, {
							header: "Name",
							field: "name"
						}),
						createVNode(_component_BvTableCol, {
							header: "Address",
							field: "address"
						})
					];
				}),
				_: 1
			}, _parent));
		};
	}
};
var _sfc_setup$5 = _sfc_main$5.setup;
_sfc_main$5.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/table/tfoot-data.vue");
	return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
// src/docs/components/table/thead-fixed.vue
var _sfc_main$4 = {
	__name: "thead-fixed",
	__ssrInlineRender: true,
	setup(__props) {
		const tableData10 = [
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
			},
			{
				code: 1004,
				name: "Kris4",
				address: "Honghu City, Hubei Province, China"
			},
			{
				code: 1005,
				name: "Kris5",
				address: "Honghu City, Hubei Province, China"
			},
			{
				code: 1006,
				name: "Kris6",
				address: "Honghu City, Hubei Province, China"
			},
			{
				code: 1007,
				name: "Kris7",
				address: "Honghu City, Hubei Province, China"
			},
			{
				code: 1008,
				name: "Kris8",
				address: "Honghu City, Hubei Province, China"
			},
			{
				code: 1009,
				name: "Kris9",
				address: "Honghu City, Hubei Province, China"
			},
			{
				code: 1010,
				name: "Kris10",
				address: "Honghu City, Hubei Province, China"
			}
		];
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BvTable = resolveComponent("BvTable");
			const _component_BvTableCol = resolveComponent("BvTableCol");
			_push(`<div${ssrRenderAttrs(mergeProps({
				class: "overflow-y-auto",
				style: { "height": "200px" }
			}, _attrs))}>`);
			_push(ssrRenderComponent(_component_BvTable, {
				data: tableData10,
				"thead-class": "table-info position-sticky top-0"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(_component_BvTableCol, {
							header: "Code",
							field: "code"
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_component_BvTableCol, {
							header: "Name",
							field: "name"
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_component_BvTableCol, {
							header: "Address",
							field: "address"
						}, null, _parent, _scopeId));
					} else return [
						createVNode(_component_BvTableCol, {
							header: "Code",
							field: "code"
						}),
						createVNode(_component_BvTableCol, {
							header: "Name",
							field: "name"
						}),
						createVNode(_component_BvTableCol, {
							header: "Address",
							field: "address"
						})
					];
				}),
				_: 1
			}, _parent));
			_push(`</div>`);
		};
	}
};
var _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/table/thead-fixed.vue");
	return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
// src/docs/components/table/vertical-align.vue
var _sfc_main$3 = {
	__name: "vertical-align",
	__ssrInlineRender: true,
	setup(__props) {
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
			const _component_BvTable = resolveComponent("BvTable");
			const _component_BvTableCol = resolveComponent("BvTableCol");
			_push(ssrRenderComponent(_component_BvTable, mergeProps({
				data: tableData,
				"table-class": "align-middle"
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(_component_BvTableCol, {
							header: "Code",
							field: "code"
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_component_BvTableCol, {
							header: "Name",
							field: "name"
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_component_BvTableCol, {
							header: "Address",
							field: "address",
							width: "200px"
						}, null, _parent, _scopeId));
					} else return [
						createVNode(_component_BvTableCol, {
							header: "Code",
							field: "code"
						}),
						createVNode(_component_BvTableCol, {
							header: "Name",
							field: "name"
						}),
						createVNode(_component_BvTableCol, {
							header: "Address",
							field: "address",
							width: "200px"
						})
					];
				}),
				_: 1
			}, _parent));
		};
	}
};
var _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/table/vertical-align.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
// src/docs/components/table/x-auto.vue
var _sfc_main$2 = {
	__name: "x-auto",
	__ssrInlineRender: true,
	setup(__props) {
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
			const _component_BvTable = resolveComponent("BvTable");
			const _component_BvTableCol = resolveComponent("BvTableCol");
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "table-responsive" }, _attrs))}>`);
			_push(ssrRenderComponent(_component_BvTable, {
				data: tableData,
				style: { "min-width": "2000px" }
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(_component_BvTableCol, {
							header: "Code",
							field: "code"
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_component_BvTableCol, {
							header: "Name",
							field: "name"
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_component_BvTableCol, {
							header: "Address",
							field: "address"
						}, null, _parent, _scopeId));
					} else return [
						createVNode(_component_BvTableCol, {
							header: "Code",
							field: "code"
						}),
						createVNode(_component_BvTableCol, {
							header: "Name",
							field: "name"
						}),
						createVNode(_component_BvTableCol, {
							header: "Address",
							field: "address"
						})
					];
				}),
				_: 1
			}, _parent));
			_push(`</div>`);
		};
	}
};
var _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/table/x-auto.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
// src/docs/components/table/optional-color.vue
var _sfc_main$1 = {
	__name: "optional-color",
	__ssrInlineRender: true,
	setup(__props) {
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
			},
			{
				code: 1004,
				name: "Kris4",
				address: "Honghu City, Hubei Province, China"
			},
			{
				code: 1005,
				name: "Kris5",
				address: "Honghu City, Hubei Province, China"
			},
			{
				code: 1006,
				name: "Kris6",
				address: "Honghu City, Hubei Province, China"
			},
			{
				code: 1007,
				name: "Kris7",
				address: "Honghu City, Hubei Province, China"
			},
			{
				code: 1008,
				name: "Kris8",
				address: "Honghu City, Hubei Province, China"
			},
			{
				code: 1009,
				name: "Kris9",
				address: "Honghu City, Hubei Province, China"
			},
			{
				code: 1010,
				name: "Kris10",
				address: "Honghu City, Hubei Province, China"
			},
			{
				code: 1011,
				name: "Kris11",
				address: "Honghu City, Hubei Province, China"
			}
		];
		function tbodyTrClass(item) {
			if (item.code === 1001) return "table-primary";
			else if (item.code === 1002) return "table-secondary";
			else if (item.code === 1003) return "table-success";
			else if (item.code === 1004) return "table-danger";
			else if (item.code === 1005) return "table-warning";
			else if (item.code === 1006) return "table-info";
			else if (item.code === 1007) return "table-light";
			else if (item.code === 1008) return "table-dark";
			else if (item.code === 1009) return "table-active";
			else return null;
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BvTable = resolveComponent("BvTable");
			const _component_BvTableCol = resolveComponent("BvTableCol");
			_push(ssrRenderComponent(_component_BvTable, mergeProps({
				data: tableData,
				"tfoot-data": [
					"-",
					"-",
					259
				],
				"table-class": "table-light",
				"thead-class": "table-secondary",
				"tbody-tr-class": tbodyTrClass,
				"tfoot-class": "table-primary"
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(_component_BvTableCol, {
							header: "Code",
							field: "code"
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_component_BvTableCol, {
							header: "Name",
							field: "name"
						}, null, _parent, _scopeId));
						_push(ssrRenderComponent(_component_BvTableCol, {
							header: "Address",
							field: "address"
						}, null, _parent, _scopeId));
					} else return [
						createVNode(_component_BvTableCol, {
							header: "Code",
							field: "code"
						}),
						createVNode(_component_BvTableCol, {
							header: "Name",
							field: "name"
						}),
						createVNode(_component_BvTableCol, {
							header: "Address",
							field: "address"
						})
					];
				}),
				_: 1
			}, _parent));
		};
	}
};
var _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/table/optional-color.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
// src/docs/components/table/basic-usage.vue?raw
var basic_usage_default = "<template>\r\n  <BvTable :data=\"tableData\">\r\n    <BvTableCol header=\"#\" type=\"index\" />\r\n    <BvTableCol header=\"Name\" width=\"100px\">\r\n      <template #body=\"slotProps\">\r\n        <a href=\"#\" class=\"link-body-emphasis link-offset-2\" @click.prevent=\"alertMessage({ message: 'row-' + slotProps.index })\">\r\n          {{ slotProps.item.name }}\r\n        </a>\r\n      </template>\r\n    </BvTableCol>\r\n    <BvTableCol header=\"Address\" field=\"address\" />\r\n    <BvTableCol header=\"Operation\">\r\n      <template #body=\"{ item }\">\r\n        <div class=\"hstack gap-3 flex-wrap\">\r\n          <button type=\"button\" class=\"btn btn-link p-0 text-decoration-none\" @click=\"alertMessage({ type: 'success', message: item.code })\">编辑</button>\r\n          <button type=\"button\" class=\"btn btn-link p-0 text-decoration-none\" @click=\"alertMessage({ type: 'danger', message: item.code })\">删除</button>\r\n        </div>\r\n      </template>\r\n    </BvTableCol>\r\n  </BvTable>\r\n</template>\r\n\r\n<script setup>\r\nimport { alertMessage } from 'bootstrap-vue-top';\r\n\r\nconst tableData = [\r\n  { code: 1001, name: 'Kris1', address: 'Honghu City, Hubei Province, China' },\r\n  { code: 1002, name: 'Kris2', address: 'Honghu City, Hubei Province, China' },\r\n  { code: 1003, name: 'Kris3', address: 'Honghu City, Hubei Province, China' }\r\n];\r\n<\/script>\r\n";
// src/docs/components/table/bordered-color.vue?raw
var bordered_color_default = "<template>\r\n  <BvTable :data=\"tableData\" table-class=\"table-bordered border-primary\">\r\n    <BvTableCol header=\"Code\" field=\"code\" />\r\n    <BvTableCol header=\"Name\" field=\"name\" />\r\n    <BvTableCol header=\"Address\" field=\"address\" />\r\n  </BvTable>\r\n</template>\r\n\r\n<script setup>\r\nconst tableData = [\r\n  { code: 1001, name: 'Kris1', address: 'Honghu City, Hubei Province, China' },\r\n  { code: 1002, name: 'Kris2', address: 'Honghu City, Hubei Province, China' },\r\n  { code: 1003, name: 'Kris3', address: 'Honghu City, Hubei Province, China' }\r\n];\r\n<\/script>\r\n";
// src/docs/components/table/bordered.vue?raw
var bordered_default = "<template>\r\n  <BvTable :data=\"tableData\" table-class=\"table-bordered\">\r\n    <BvTableCol header=\"Code\" field=\"code\" />\r\n    <BvTableCol header=\"Name\" field=\"name\" />\r\n    <BvTableCol header=\"Address\" field=\"address\" />\r\n  </BvTable>\r\n</template>\r\n\r\n<script setup>\r\nconst tableData = [\r\n  { code: 1001, name: 'Kris1', address: 'Honghu City, Hubei Province, China' },\r\n  { code: 1002, name: 'Kris2', address: 'Honghu City, Hubei Province, China' },\r\n  { code: 1003, name: 'Kris3', address: 'Honghu City, Hubei Province, China' }\r\n];\r\n<\/script>\r\n";
// src/docs/components/table/borderless.vue?raw
var borderless_default = "<template>\r\n  <BvTable :data=\"tableData\" table-class=\"table-borderless\">\r\n    <BvTableCol header=\"Code\" field=\"code\" />\r\n    <BvTableCol header=\"Name\" field=\"name\" />\r\n    <BvTableCol header=\"Address\" field=\"address\" />\r\n  </BvTable>\r\n</template>\r\n\r\n<script setup>\r\nconst tableData = [\r\n  { code: 1001, name: 'Kris1', address: 'Honghu City, Hubei Province, China' },\r\n  { code: 1002, name: 'Kris2', address: 'Honghu City, Hubei Province, China' },\r\n  { code: 1003, name: 'Kris3', address: 'Honghu City, Hubei Province, China' }\r\n];\r\n<\/script>\r\n";
// src/docs/components/table/checkbox-row.vue?raw
var checkbox_row_default = "<template>\r\n  <BvTable ref=\"tableCheckboxRef\" :data=\"tableData\" table-class=\"table-hover\">\r\n    <BvTableCol type=\"checkbox\" field=\"code\" />\r\n    <BvTableCol header=\"Code\" field=\"code\" />\r\n    <BvTableCol header=\"Name\" field=\"name\" />\r\n    <BvTableCol header=\"Address\" field=\"address\" />\r\n  </BvTable>\r\n\r\n  <div class=\"hstack gap-3 flex-wrap\">\r\n    <button type=\"button\" class=\"btn btn-outline-primary\" @click=\"handleGetCheckbox\">getCheckboxSelectedKeys</button>\r\n    <button type=\"button\" class=\"btn btn-outline-primary\" @click=\"handleSetCheckbox\">setCheckboxSelectedKeys</button>\r\n  </div>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\nimport { alertMessage } from 'bootstrap-vue-top';\r\n\r\nconst tableData = [\r\n  { code: 1001, name: 'Kris1', address: 'Honghu City, Hubei Province, China' },\r\n  { code: 1002, name: 'Kris2', address: 'Honghu City, Hubei Province, China' },\r\n  { code: 1003, name: 'Kris3', address: 'Honghu City, Hubei Province, China' }\r\n];\r\nconst tableCheckboxRef = ref(null);\r\n\r\nfunction handleGetCheckbox() {\r\n  const keys = tableCheckboxRef.value.getCheckboxSelectedKeys();\r\n  if (keys.length === 0) {\r\n    alertMessage({ type: 'warning', message: '没有表格行被选择' });\r\n  } else {\r\n    alertMessage({ message: `被选表格行 ${keys.join(',')}` });\r\n  }\r\n}\r\n\r\nfunction handleSetCheckbox() {\r\n  tableCheckboxRef.value.setCheckboxSelectedKeys([]);\r\n}\r\n<\/script>\r\n";
// src/docs/components/table/content-truncate.vue?raw
var content_truncate_default = "<template>\r\n  <BvTable :data=\"tableData\">\r\n    <BvTableCol header=\"Code\" field=\"code\" />\r\n    <BvTableCol header=\"Name\" field=\"name\" />\r\n    <BvTableCol header=\"Address\">\r\n      <template #body=\"{ item }\">\r\n        <BvTooltip :content=\"item.address\">\r\n          <span class=\"text-truncate d-inline-block\" style=\"width: 8rem\">{{ item.address }}</span>\r\n        </BvTooltip>\r\n      </template>\r\n    </BvTableCol>\r\n  </BvTable>\r\n</template>\r\n\r\n<script setup>\r\nconst tableData = [\r\n  { code: 1001, name: 'Kris1', address: 'Honghu City, Hubei Province, China' },\r\n  { code: 1002, name: 'Kris2', address: 'Honghu City, Hubei Province, China' },\r\n  { code: 1003, name: 'Kris3', address: 'Honghu City, Hubei Province, China' }\r\n];\r\n<\/script>\r\n";
// src/docs/components/table/data-sort.vue?raw
var data_sort_default = "<template>\r\n  <bv-loading :loading=\"loading\">\r\n    <BvTable :data=\"tableData\" @sort-change=\"handleSortChange\">\r\n      <BvTableCol header=\"Code\" field=\"code\" sortable=\"local\" />\r\n      <BvTableCol header=\"Name\" field=\"name\" sortable=\"remote\" />\r\n      <BvTableCol header=\"Address\" field=\"address\" />\r\n    </BvTable>\r\n  </bv-loading>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\nimport { orderBy } from 'es-toolkit';\r\n\r\nconst loading = ref(false);\r\nconst sortData = [\r\n  { code: 1001, name: 'Kris1', address: 'Honghu City, Hubei Province, China' },\r\n  { code: 1002, name: 'Kris2', address: 'Honghu City, Hubei Province, China' },\r\n  { code: 1003, name: 'Kris3', address: 'Honghu City, Hubei Province, China' }\r\n];\r\nconst tableData = ref(sortData);\r\nfunction handleSortChange(field, order) {\r\n  console.log(field); //当前排序的字段名\r\n  console.log(order); //排序顺序asc,desc,null\r\n\r\n  loading.value = true;\r\n  setTimeout(() => {\r\n    if (order !== null) {\r\n      tableData.value = orderBy(sortData, [field], [order]);\r\n    } else {\r\n      tableData.value = sortData;\r\n    }\r\n    loading.value = false;\r\n  }, 1000);\r\n}\r\n<\/script>\r\n";
// src/docs/components/table/expand-row.vue?raw
var expand_row_default = "<template>\r\n  <BvTable :data=\"tableExpandData\" @expand-change=\"handleExpand\">\r\n    <BvTableCol type=\"expand\" field=\"code\">\r\n      <template #body=\"{ item }\">\r\n        <div v-if=\"item.details\">\r\n          <BvTable :data=\"item.details\" :caption=\"`${item.name} details:`\" table-class=\"caption-top table-bordered table-hover border-info\">\r\n            <BvTableCol header=\"#\" type=\"index\" />\r\n            <BvTableCol header=\"Name\" field=\"name\" />\r\n            <BvTableCol header=\"State\" field=\"state\" />\r\n            <BvTableCol header=\"City\" field=\"city\" />\r\n          </BvTable>\r\n        </div>\r\n        <div v-else class=\"spinner-border\" role=\"status\">\r\n          <span class=\"visually-hidden\">Loading...</span>\r\n        </div>\r\n      </template>\r\n    </BvTableCol>\r\n    <BvTableCol header=\"Code\" field=\"code\" />\r\n    <BvTableCol header=\"Name\" field=\"name\" />\r\n    <BvTableCol header=\"Address\" field=\"address\" />\r\n  </BvTable>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst tableExpandData = ref([\r\n  { code: 1001, name: 'Kris1', address: 'Honghu City, Hubei Province, China' },\r\n  { code: 1002, name: 'Kris2', address: 'Honghu City, Hubei Province, China' },\r\n  { code: 1003, name: 'Kris3', address: 'Honghu City, Hubei Province, China' }\r\n]);\r\nconst details = [\r\n  { name: 'Jerry1', state: 'California', city: 'San Francisco' },\r\n  { name: 'Jerry2', state: 'California', city: 'San Francisco' },\r\n  { name: 'Jerry3', state: 'California', city: 'San Francisco' }\r\n];\r\n\r\nfunction handleExpand(key) {\r\n  console.log(key); //行数据的唯一标识\r\n  setTimeout(() => {\r\n    if (key === 1001) {\r\n      tableExpandData.value[0].details = details;\r\n    } else if (key === 1002) {\r\n      tableExpandData.value[1].details = details;\r\n    } else if (key === 1003) {\r\n      tableExpandData.value[2].details = details;\r\n    }\r\n  }, 1000);\r\n}\r\n<\/script>\r\n";
// src/docs/components/table/group-divider.vue?raw
var group_divider_default = "<template>\r\n  <BvTable\r\n    :data=\"tableData\"\r\n    :tfoot-data=\"['-', '-', 239]\"\r\n    thead-class=\"table-group-divider\"\r\n    tbody-class=\"table-group-divider\"\r\n    tfoot-class=\"table-group-divider\"\r\n  >\r\n    <BvTableCol header=\"Code\" field=\"code\" />\r\n    <BvTableCol header=\"Name\" field=\"name\" />\r\n    <BvTableCol header=\"Address\" field=\"address\" />\r\n  </BvTable>\r\n</template>\r\n\r\n<script setup>\r\nconst tableData = [\r\n  { code: 1001, name: 'Kris1', address: 'Honghu City, Hubei Province, China' },\r\n  { code: 1002, name: 'Kris2', address: 'Honghu City, Hubei Province, China' },\r\n  { code: 1003, name: 'Kris3', address: 'Honghu City, Hubei Province, China' }\r\n];\r\n<\/script>\r\n";
// src/docs/components/table/hover-rows.vue?raw
var hover_rows_default = "<template>\r\n  <BvTable :data=\"tableData\" table-class=\"table-hover\">\r\n    <BvTableCol header=\"Code\" field=\"code\" />\r\n    <BvTableCol header=\"Name\" field=\"name\" />\r\n    <BvTableCol header=\"Address\" field=\"address\" />\r\n  </BvTable>\r\n</template>\r\n\r\n<script setup>\r\nconst tableData = [\r\n  { code: 1001, name: 'Kris1', address: 'Honghu City, Hubei Province, China' },\r\n  { code: 1002, name: 'Kris2', address: 'Honghu City, Hubei Province, China' },\r\n  { code: 1003, name: 'Kris3', address: 'Honghu City, Hubei Province, China' }\r\n];\r\n<\/script>\r\n";
// src/docs/components/table/radio-row.vue?raw
var radio_row_default = "<template>\r\n  <BvTable ref=\"tableRadioRef\" :data=\"tableData\" table-class=\"table-hover\">\r\n    <BvTableCol type=\"radio\" field=\"code\" />\r\n    <BvTableCol header=\"Code\" field=\"code\" />\r\n    <BvTableCol header=\"Name\" field=\"name\" />\r\n    <BvTableCol header=\"Address\" field=\"address\" />\r\n  </BvTable>\r\n\r\n  <div class=\"hstack gap-3 flex-wrap\">\r\n    <button type=\"button\" class=\"btn btn-outline-primary\" @click=\"handleGetRadio\">getRadioSelectedKey</button>\r\n    <button type=\"button\" class=\"btn btn-outline-primary\" @click=\"handleSetRadio\">setRadioSelectedKey</button>\r\n  </div>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\nimport { alertMessage } from 'bootstrap-vue-top';\r\n\r\nconst tableData = [\r\n  { code: 1001, name: 'Kris1', address: 'Honghu City, Hubei Province, China' },\r\n  { code: 1002, name: 'Kris2', address: 'Honghu City, Hubei Province, China' },\r\n  { code: 1003, name: 'Kris3', address: 'Honghu City, Hubei Province, China' }\r\n];\r\n\r\nconst tableRadioRef = ref(null);\r\n\r\nfunction handleGetRadio() {\r\n  const key = tableRadioRef.value.getRadioSelectedKey();\r\n  if (key === null) {\r\n    alertMessage({ type: 'warning', message: '没有表格行被选择' });\r\n  } else {\r\n    alertMessage({ message: `被选表格行 ${key}` });\r\n  }\r\n}\r\n\r\nfunction handleSetRadio() {\r\n  tableRadioRef.value.setRadioSelectedKey(null);\r\n}\r\n<\/script>\r\n";
// src/docs/components/table/small-table.vue?raw
var small_table_default = "<template>\r\n  <BvTable :data=\"tableData\" table-class=\"table-sm\">\r\n    <BvTableCol header=\"Code\" field=\"code\" />\r\n    <BvTableCol header=\"Name\" field=\"name\" />\r\n    <BvTableCol header=\"Address\" field=\"address\" />\r\n  </BvTable>\r\n</template>\r\n\r\n<script setup>\r\nconst tableData = [\r\n  { code: 1001, name: 'Kris1', address: 'Honghu City, Hubei Province, China' },\r\n  { code: 1002, name: 'Kris2', address: 'Honghu City, Hubei Province, China' },\r\n  { code: 1003, name: 'Kris3', address: 'Honghu City, Hubei Province, China' }\r\n];\r\n<\/script>\r\n";
// src/docs/components/table/striped-columns.vue?raw
var striped_columns_default = "<template>\r\n  <BvTable :data=\"tableData\" table-class=\"table-striped-columns\">\r\n    <BvTableCol header=\"Code\" field=\"code\" />\r\n    <BvTableCol header=\"Name\" field=\"name\" />\r\n    <BvTableCol header=\"Address\" field=\"address\" />\r\n  </BvTable>\r\n</template>\r\n\r\n<script setup>\r\nconst tableData = [\r\n  { code: 1001, name: 'Kris1', address: 'Honghu City, Hubei Province, China' },\r\n  { code: 1002, name: 'Kris2', address: 'Honghu City, Hubei Province, China' },\r\n  { code: 1003, name: 'Kris3', address: 'Honghu City, Hubei Province, China' }\r\n];\r\n<\/script>\r\n";
// src/docs/components/table/striped-rows.vue?raw
var striped_rows_default = "<template>\r\n  <BvTable :data=\"tableData\" table-class=\"table-striped\">\r\n    <BvTableCol header=\"Code\" field=\"code\" />\r\n    <BvTableCol header=\"Name\" field=\"name\" />\r\n    <BvTableCol header=\"Address\" field=\"address\" />\r\n  </BvTable>\r\n</template>\r\n\r\n<script setup>\r\nconst tableData = [\r\n  { code: 1001, name: 'Kris1', address: 'Honghu City, Hubei Province, China' },\r\n  { code: 1002, name: 'Kris2', address: 'Honghu City, Hubei Province, China' },\r\n  { code: 1003, name: 'Kris3', address: 'Honghu City, Hubei Province, China' }\r\n];\r\n<\/script>\r\n";
// src/docs/components/table/table-caption.vue?raw
var table_caption_default = "<template>\r\n  <BvTable :data=\"tableData\" caption=\"List of users\">\r\n    <BvTableCol header=\"Code\" field=\"code\" />\r\n    <BvTableCol header=\"Name\" field=\"name\" />\r\n    <BvTableCol header=\"Address\" field=\"address\" />\r\n  </BvTable>\r\n\r\n  <BvTable :data=\"tableData\" caption=\"List of users\" table-class=\"caption-top\">\r\n    <BvTableCol header=\"Code\" field=\"code\" />\r\n    <BvTableCol header=\"Name\" field=\"name\" />\r\n    <BvTableCol header=\"Address\" field=\"address\" />\r\n  </BvTable>\r\n</template>\r\n\r\n<script setup>\r\nconst tableData = [\r\n  { code: 1001, name: 'Kris1', address: 'Honghu City, Hubei Province, China' },\r\n  { code: 1002, name: 'Kris2', address: 'Honghu City, Hubei Province, China' },\r\n  { code: 1003, name: 'Kris3', address: 'Honghu City, Hubei Province, China' }\r\n];\r\n<\/script>\r\n";
// src/docs/components/table/tfoot-data.vue?raw
var tfoot_data_default = "<template>\r\n  <BvTable :data=\"tableData\" :tfoot-data=\"['-', '-', 239]\" tfoot-class=\"table-info\">\r\n    <BvTableCol header=\"Code\" field=\"code\" />\r\n    <BvTableCol header=\"Name\" field=\"name\" />\r\n    <BvTableCol header=\"Address\" field=\"address\" />\r\n  </BvTable>\r\n</template>\r\n\r\n<script setup>\r\nconst tableData = [\r\n  { code: 1001, name: 'Kris1', address: 'Honghu City, Hubei Province, China' },\r\n  { code: 1002, name: 'Kris2', address: 'Honghu City, Hubei Province, China' },\r\n  { code: 1003, name: 'Kris3', address: 'Honghu City, Hubei Province, China' }\r\n];\r\n<\/script>\r\n";
// src/docs/components/table/thead-fixed.vue?raw
var thead_fixed_default = "<template>\r\n  <div class=\"overflow-y-auto\" style=\"height: 200px\">\r\n    <BvTable :data=\"tableData10\" thead-class=\"table-info position-sticky top-0\">\r\n      <BvTableCol header=\"Code\" field=\"code\" />\r\n      <BvTableCol header=\"Name\" field=\"name\" />\r\n      <BvTableCol header=\"Address\" field=\"address\" />\r\n    </BvTable>\r\n  </div>\r\n</template>\r\n\r\n<script setup>\r\nconst tableData10 = [\r\n  { code: 1001, name: 'Kris1', address: 'Honghu City, Hubei Province, China' },\r\n  { code: 1002, name: 'Kris2', address: 'Honghu City, Hubei Province, China' },\r\n  { code: 1003, name: 'Kris3', address: 'Honghu City, Hubei Province, China' },\r\n  { code: 1004, name: 'Kris4', address: 'Honghu City, Hubei Province, China' },\r\n  { code: 1005, name: 'Kris5', address: 'Honghu City, Hubei Province, China' },\r\n  { code: 1006, name: 'Kris6', address: 'Honghu City, Hubei Province, China' },\r\n  { code: 1007, name: 'Kris7', address: 'Honghu City, Hubei Province, China' },\r\n  { code: 1008, name: 'Kris8', address: 'Honghu City, Hubei Province, China' },\r\n  { code: 1009, name: 'Kris9', address: 'Honghu City, Hubei Province, China' },\r\n  { code: 1010, name: 'Kris10', address: 'Honghu City, Hubei Province, China' }\r\n];\r\n<\/script>\r\n";
// src/docs/components/table/vertical-align.vue?raw
var vertical_align_default = "<template>\r\n  <BvTable :data=\"tableData\" table-class=\"align-middle\">\r\n    <BvTableCol header=\"Code\" field=\"code\" />\r\n    <BvTableCol header=\"Name\" field=\"name\" />\r\n    <BvTableCol header=\"Address\" field=\"address\" width=\"200px\" />\r\n  </BvTable>\r\n</template>\r\n\r\n<script setup>\r\nconst tableData = [\r\n  { code: 1001, name: 'Kris1', address: 'Honghu City, Hubei Province, China' },\r\n  { code: 1002, name: 'Kris2', address: 'Honghu City, Hubei Province, China' },\r\n  { code: 1003, name: 'Kris3', address: 'Honghu City, Hubei Province, China' }\r\n];\r\n<\/script>\r\n";
// src/docs/components/table/x-auto.vue?raw
var x_auto_default = "<template>\r\n  <div class=\"table-responsive\">\r\n    <BvTable :data=\"tableData\" style=\"min-width: 2000px\">\r\n      <BvTableCol header=\"Code\" field=\"code\" />\r\n      <BvTableCol header=\"Name\" field=\"name\" />\r\n      <BvTableCol header=\"Address\" field=\"address\" />\r\n    </BvTable>\r\n  </div>\r\n</template>\r\n\r\n<script setup>\r\nconst tableData = [\r\n  { code: 1001, name: 'Kris1', address: 'Honghu City, Hubei Province, China' },\r\n  { code: 1002, name: 'Kris2', address: 'Honghu City, Hubei Province, China' },\r\n  { code: 1003, name: 'Kris3', address: 'Honghu City, Hubei Province, China' }\r\n];\r\n<\/script>\r\n";
// src/docs/components/table/optional-color.vue?raw
var optional_color_default = "<template>\r\n  <BvTable\r\n    :data=\"tableData\"\r\n    :tfoot-data=\"['-', '-', 259]\"\r\n    table-class=\"table-light\"\r\n    thead-class=\"table-secondary\"\r\n    :tbody-tr-class=\"tbodyTrClass\"\r\n    tfoot-class=\"table-primary\"\r\n  >\r\n    <BvTableCol header=\"Code\" field=\"code\" />\r\n    <BvTableCol header=\"Name\" field=\"name\" />\r\n    <BvTableCol header=\"Address\" field=\"address\" />\r\n  </BvTable>\r\n</template>\r\n\r\n<script setup>\r\nconst tableData = [\r\n  { code: 1001, name: 'Kris1', address: 'Honghu City, Hubei Province, China' },\r\n  { code: 1002, name: 'Kris2', address: 'Honghu City, Hubei Province, China' },\r\n  { code: 1003, name: 'Kris3', address: 'Honghu City, Hubei Province, China' },\r\n  { code: 1004, name: 'Kris4', address: 'Honghu City, Hubei Province, China' },\r\n  { code: 1005, name: 'Kris5', address: 'Honghu City, Hubei Province, China' },\r\n  { code: 1006, name: 'Kris6', address: 'Honghu City, Hubei Province, China' },\r\n  { code: 1007, name: 'Kris7', address: 'Honghu City, Hubei Province, China' },\r\n  { code: 1008, name: 'Kris8', address: 'Honghu City, Hubei Province, China' },\r\n  { code: 1009, name: 'Kris9', address: 'Honghu City, Hubei Province, China' },\r\n  { code: 1010, name: 'Kris10', address: 'Honghu City, Hubei Province, China' },\r\n  { code: 1011, name: 'Kris11', address: 'Honghu City, Hubei Province, China' }\r\n];\r\n\r\nfunction tbodyTrClass(item) {\r\n  if (item.code === 1001) {\r\n    return 'table-primary';\r\n  } else if (item.code === 1002) {\r\n    return 'table-secondary';\r\n  } else if (item.code === 1003) {\r\n    return 'table-success';\r\n  } else if (item.code === 1004) {\r\n    return 'table-danger';\r\n  } else if (item.code === 1005) {\r\n    return 'table-warning';\r\n  } else if (item.code === 1006) {\r\n    return 'table-info';\r\n  } else if (item.code === 1007) {\r\n    return 'table-light';\r\n  } else if (item.code === 1008) {\r\n    return 'table-dark';\r\n  } else if (item.code === 1009) {\r\n    return 'table-active';\r\n  } else {\r\n    return null;\r\n  }\r\n}\r\n<\/script>\r\n";
// src/docs/components/table/index.vue
var _sfc_main = {
	__name: "index",
	__ssrInlineRender: true,
	setup(__props) {
		useSeoMeta({
			title: `表格 - BootstrapVueTop v${data_default.docVersion}`,
			description: "用于展示表格数据。可对数据进行排序、内容截断、扩展行或其他自定义操作。"
		});
		return (_ctx, _push, _parent, _attrs) => {
			const _directive_scrollspy = resolveDirective("scrollspy");
			_push(`<!--[--><article class="docs-content"><h1>表格</h1><p class="lead">用于展示表格数据。可对数据进行排序、内容截断、扩展行或其他自定义操作。</p><p class="lead">了解 Bootstrap Table CSS 组件请阅读 <a href="https://bootstrap-zh.cn/docs/5.3/content/tables">Bootstrap Table</a>。</p><h2 id="basic-usage">基础用法<a class="anchor-link" href="#basic-usage" aria-label="基础用法"></a></h2><p> 在 <code>BvTable</code>组件中，通过 <code>data</code> 属性设置表格数据。在 <code>BvTableCol</code> 组件中，通过 <code>field</code> 属性设置对应对象中的字段名即可填入数据，通过 <code>header</code> 属性定义表格的列名，通过 <code>width</code> 属性定义列宽。 </p><p>在列中可以通过模板自定义的显示内容，通过 <code>slotProps</code> 可以获得行数据（<code>item</code>）和行序号（<code>index</code>）。</p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$20, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$21, { code: unref(basic_usage_default) }, null, _parent));
			_push(`<h2 id="optional-color">可选颜色<a class="anchor-link" href="#optional-color" aria-label="可选颜色"></a></h2><p>通过 <code>table-class、thead-class、tbody-tr-class、tfoot-class</code> 属性分别为表格、表头、表格行、表尾做颜色调整。</p><p> 预设 <code>.table-primary | .table-secondary | .table-success | .table-danger | .table-warning | .table-info | .table-light | .table-dark | .table-active</code> 样式类供选择。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$21, { code: unref(optional_color_default) }, null, _parent));
			_push(`<h2 id="tfoot-data">表尾数据<a class="anchor-link" href="#tfoot-data" aria-label="表尾数据"></a></h2><p>通过 <code>tfoot-data</code> 属性设置表尾数据，类型为数组、长度与列数量保持一致。</p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$5, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$21, { code: unref(tfoot_data_default) }, null, _parent));
			_push(`<h2 id="group-divider">分组分割线<a class="anchor-link" href="#group-divider" aria-label="分组分割线"></a></h2><p>使用 <code>.table-group-divider</code> 为表头、表体、表尾添加更粗的边框，并使其颜色更深。</p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$12, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$21, { code: unref(group_divider_default) }, null, _parent));
			_push(`<h2 id="striped-rows">斑马行<a class="anchor-link" href="#striped-rows" aria-label="斑马行"></a></h2><p>使用 <code>.table-striped</code> 样式类 为表格行添加斑马线效果。</p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$7, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$21, { code: unref(striped_rows_default) }, null, _parent));
			_push(`<h2 id="striped-columns">斑马列<a class="anchor-link" href="#striped-columns" aria-label="斑马列"></a></h2><p>使用 <code>.table-striped-columns</code> 样式类为表格列添加斑马线条纹效果。</p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$8, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$21, { code: unref(striped_columns_default) }, null, _parent));
			_push(`<h2 id="hover-rows">可悬停行<a class="anchor-link" href="#hover-rows" aria-label="可悬停行"></a></h2><p>使用 <code>.table-hover</code> 样式类为表格行上启用悬停状态。</p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$11, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$21, { code: unref(hover_rows_default) }, null, _parent));
			_push(`<h2 id="bordered">带边框<a class="anchor-link" href="#bordered" aria-label="带边框"></a></h2><p>使用 <code>.table-bordered</code> 样式类为表格单元格的四周添加边框。</p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$18, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$21, { code: unref(bordered_default) }, null, _parent));
			_push(`<p><a href="https://bootstrap-zh.cn/docs/5.3/utilities/borders#border-color">Border color utilities</a> 工具类可用于更改边框颜色:</p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$19, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$21, { code: unref(bordered_color_default) }, null, _parent));
			_push(`<h2 id="borderless">无边框<a class="anchor-link" href="#borderless" aria-label="无边框"></a></h2><p>使用 <code>.table-borderless</code> 样式类去掉表格单元格边框。</p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$17, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$21, { code: unref(borderless_default) }, null, _parent));
			_push(`<h2 id="small-table">小型表格<a class="anchor-link" href="#small-table" aria-label="小型表格"></a></h2><p>使用 <code>.table-sm</code> 样式类可以使表格更加紧凑。</p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$9, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$21, { code: unref(small_table_default) }, null, _parent));
			_push(`<h2 id="checkbox-row">多选行<a class="anchor-link" href="#checkbox-row" aria-label="多选行"></a></h2><p>添加一个 <code>type=&quot;checkbox&quot;</code> 列 ，设置 <code>field</code> 属性为数据行唯一标识属性。</p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$16, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$21, { code: unref(checkbox_row_default) }, null, _parent));
			_push(`<h2 id="radio-row">单选行<a class="anchor-link" href="#radio-row" aria-label="单选行"></a></h2><p>添加一个 <code>type=&quot;radio&quot;</code> 列 ，设置 <code>field</code> 属性为数据行唯一标识属性。</p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$10, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$21, { code: unref(radio_row_default) }, null, _parent));
			_push(`<h2 id="expand-row">扩展行<a class="anchor-link" href="#expand-row" aria-label="扩展行"></a></h2><p>添加一个 <code>type=&quot;expand&quot;</code> 列 ，设置 <code>field</code> 属性为数据行唯一标识属性。行展开时，触发 <code>expand-change</code> 事件。</p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$13, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$21, { code: unref(expand_row_default) }, null, _parent));
			_push(`<h2 id="content-truncate">内容截断<a class="anchor-link" href="#content-truncate" aria-label="内容截断"></a></h2><p> 添加 <a href="https://bootstrap-zh.cn/docs/5.3/helpers/text-truncation">.text-truncate</a> 样式类 。截断内容可以使用 <code>BvTooltip</code> 组件显示完整内容。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$15, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$21, { code: unref(content_truncate_default) }, null, _parent));
			_push(`<h2 id="thead-fixed">表头固定<a class="anchor-link" href="#thead-fixed" aria-label="表头固定"></a></h2><p> 表格外包裹一个 <code>&lt;div class=&quot;overflow-y-auto&quot;&gt;</code> 元素，为该 div 元素设置固定高度。同时添加 <code>.position-sticky</code> 和 <code>.top-0</code> 样式类到表格 <code>thead-class</code> 属性 。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$4, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$21, { code: unref(thead_fixed_default) }, null, _parent));
			_push(`<h2 id="x-auto">横向滚动<a class="anchor-link" href="#x-auto" aria-label="横向滚动"></a></h2><p>表格外包裹一个 <code>&lt;div class=&quot;table-responsive&quot;&gt;</code> 元素。</p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$2, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$21, { code: unref(x_auto_default) }, null, _parent));
			_push(`<h2 id="data-sort">数据排序<a class="anchor-link" href="#data-sort" aria-label="数据排序"></a></h2><p> 在表格列中，设置 <code>sortable</code> 属性为 <code>local</code> 即可实现本地排序。如果需远程排序，设置 <code>sortable</code> 属性为 <code>remote</code>，同时在表格上监听 <code>sort-change</code> 事件，在事件回调函数中可以获取当前排序的字段名和排序顺序，从而向接口请求排序后的表格数据。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$14, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$21, { code: unref(data_sort_default) }, null, _parent));
			_push(`<h2 id="table-caption">表格标题<a class="anchor-link" href="#table-caption" aria-label="表格标题"></a></h2><p> 表格 Caption 的作用类似于表格的标题。它帮助使用屏幕阅读器的用户找到表格，了解表格的内容，并决定是否要阅读它。Caption 默认在表格底部，如果置于表格上部，添加 <code>.caption-top</code> 样式类到 <code>table-class</code> 属性上。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$6, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$21, { code: unref(table_caption_default) }, null, _parent));
			_push(`<h2 id="vertical-align">垂直对齐<a class="anchor-link" href="#vertical-align" aria-label="垂直对齐"></a></h2><p> 添加 <code>.align-middle</code> 样式类到 <code>table-class</code> 属性上。 如有需要，可使用 <a href="https://bootstrap-zh.cn/docs/5.3/utilities/vertical-align">vertical-align</a> 工具类来重新对齐。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$3, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$21, { code: unref(vertical_align_default) }, null, _parent));
			_push(ssrRenderComponent(_sfc_main$22, null, null, _parent));
			_push(`</article><nav${ssrRenderAttrs(mergeProps({
				class: "docs-toc",
				"aria-label": "本页目录"
			}, ssrGetDirectiveProps(_ctx, _directive_scrollspy)))}><ul><li><a href="#basic-usage">基础用法</a></li><li><a href="#optional-color">可选颜色</a></li><li><a href="#tfoot-data">表尾数据</a></li><li><a href="#group-divider">分组分割线</a></li><li><a href="#striped-rows">斑马行</a></li><li><a href="#striped-columns">斑马列</a></li><li><a href="#hover-rows">可悬停行</a></li><li><a href="#bordered">带边框</a></li><li><a href="#borderless">无边框</a></li><li><a href="#small-table">小型表格</a></li><li><a href="#checkbox-row">多选行</a></li><li><a href="#radio-row">单选行</a></li><li><a href="#expand-row">扩展行</a></li><li><a href="#content-truncate">内容截断</a></li><li><a href="#thead-fixed">表头固定</a></li><li><a href="#x-auto">横向滚动</a></li><li><a href="#data-sort">数据排序</a></li><li><a href="#table-caption">表格标题</a></li><li><a href="#vertical-align">垂直对齐</a></li></ul></nav><!--]-->`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/table/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export { _sfc_main as default };
