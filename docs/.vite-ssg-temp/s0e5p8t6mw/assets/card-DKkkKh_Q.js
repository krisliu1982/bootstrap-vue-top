import { mergeProps, resolveDirective, unref, useSSRContext } from "vue";
import { ssrGetDirectiveProps, ssrInterpolate, ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { c as _plugin_vue_export_helper_default, u as data_default } from "../main.mjs";
import { n as _sfc_main$14, t as _sfc_main$15 } from "./DocsPager-BIdC0rtp.js";
import { useSeoMeta } from "@unhead/vue";
// src/docs/components/card/background-colors.vue
var _sfc_main$13 = {};
function _sfc_ssrRender$12(_ctx, _push, _parent, _attrs) {
	_push(`<!--[--><div class="card text-bg-primary mb-3" style="max-width:18rem;"><div class="card-header">Header</div><div class="card-body"><h5 class="card-title">primary card title</h5><p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p></div></div><div class="card text-bg-secondary mb-3" style="max-width:18rem;"><div class="card-header">Header</div><div class="card-body"><h5 class="card-title">secondary card title</h5><p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p></div></div><div class="card text-bg-success mb-3" style="max-width:18rem;"><div class="card-header">Header</div><div class="card-body"><h5 class="card-title">success card title</h5><p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p></div></div><div class="card text-bg-danger mb-3" style="max-width:18rem;"><div class="card-header">Header</div><div class="card-body"><h5 class="card-title">danger card title</h5><p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p></div></div><div class="card text-bg-warning mb-3" style="max-width:18rem;"><div class="card-header">Header</div><div class="card-body"><h5 class="card-title">warning card title</h5><p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p></div></div><div class="card text-bg-info mb-3" style="max-width:18rem;"><div class="card-header">Header</div><div class="card-body"><h5 class="card-title">info card title</h5><p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p></div></div><div class="card text-bg-light mb-3" style="max-width:18rem;"><div class="card-header">Header</div><div class="card-body"><h5 class="card-title">light card title</h5><p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p></div></div><div class="card text-bg-dark mb-3" style="max-width:18rem;"><div class="card-header">Header</div><div class="card-body"><h5 class="card-title">dark card title</h5><p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p></div></div><!--]-->`);
}
var _sfc_setup$13 = _sfc_main$13.setup;
_sfc_main$13.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/card/background-colors.vue");
	return _sfc_setup$13 ? _sfc_setup$13(props, ctx) : void 0;
};
var background_colors_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$13, [["ssrRender", _sfc_ssrRender$12]]);
// src/docs/components/card/basic-usage.vue
var _sfc_main$12 = {};
function _sfc_ssrRender$11(_ctx, _push, _parent, _attrs) {
	_push(`<div${ssrRenderAttrs(mergeProps({ class: "d-flex gap-3 flex-wrap align-items-start" }, _attrs))}><div class="card" style="width:18rem;"><img src="https://picsum.photos/id/110/400/200" class="card-img-top" alt="picsum image"><div class="card-body"><h5 class="card-title">Card title</h5><p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p><a href="#" class="btn btn-primary">Go somewhere</a></div></div><div class="card" style="width:18rem;"><div class="card-body"><h5 class="card-title">Card title</h5><h6 class="card-subtitle mb-2 text-body-secondary">Card subtitle</h6><p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p><a href="#" class="card-link">Card link</a><a href="#" class="card-link">Another link</a></div></div><div class="card" style="width:18rem;"><img src="https://picsum.photos/id/110/400/200" class="card-img-top" alt="picsum image"><div class="card-body"><h5 class="card-title">Card title</h5><p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p></div><ul class="list-group list-group-flush"><li class="list-group-item">An item</li><li class="list-group-item">A second item</li><li class="list-group-item">A third item</li></ul><div class="card-body"><a href="#" class="card-link">Card link</a><a href="#" class="card-link">Another link</a></div></div><div class="card"><div class="card-header">Featured</div><div class="card-body"><h5 class="card-title">Special title treatment</h5><p class="card-text">With supporting text below as a natural lead-in to additional content.</p><a href="#" class="btn btn-primary">Go somewhere</a></div><div class="card-footer text-body-secondary">2 days ago</div></div></div>`);
}
var _sfc_setup$12 = _sfc_main$12.setup;
_sfc_main$12.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/card/basic-usage.vue");
	return _sfc_setup$12 ? _sfc_setup$12(props, ctx) : void 0;
};
var basic_usage_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$12, [["ssrRender", _sfc_ssrRender$11]]);
// src/docs/components/card/borders.vue
var _sfc_main$11 = {};
function _sfc_ssrRender$10(_ctx, _push, _parent, _attrs) {
	_push(`<!--[--><div class="card border-primary mb-3" style="max-width:18rem;"><div class="card-header">Header</div><div class="card-body text-primary"><h5 class="card-title">primary card title</h5><p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p></div></div><div class="card border-secondary mb-3" style="max-width:18rem;"><div class="card-header">Header</div><div class="card-body text-secondary"><h5 class="card-title">secondary card title</h5><p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p></div></div><div class="card border-success mb-3" style="max-width:18rem;"><div class="card-header">Header</div><div class="card-body text-success"><h5 class="card-title">success card title</h5><p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p></div></div><div class="card border-danger mb-3" style="max-width:18rem;"><div class="card-header">Header</div><div class="card-body text-danger"><h5 class="card-title">danger card title</h5><p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p></div></div><div class="card border-warning mb-3" style="max-width:18rem;"><div class="card-header">Header</div><div class="card-body"><h5 class="card-title">warning card title</h5><p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p></div></div><div class="card border-info mb-3" style="max-width:18rem;"><div class="card-header">Header</div><div class="card-body"><h5 class="card-title">info card title</h5><p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p></div></div><div class="card border-light mb-3" style="max-width:18rem;"><div class="card-header">Header</div><div class="card-body"><h5 class="card-title">light card title</h5><p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p></div></div><div class="card border-dark mb-3" style="max-width:18rem;"><div class="card-header">Header</div><div class="card-body"><h5 class="card-title">dark card title</h5><p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p></div></div><!--]-->`);
}
var _sfc_setup$11 = _sfc_main$11.setup;
_sfc_main$11.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/card/borders.vue");
	return _sfc_setup$11 ? _sfc_setup$11(props, ctx) : void 0;
};
var borders_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$11, [["ssrRender", _sfc_ssrRender$10]]);
// src/docs/components/card/card-groups.vue
var _sfc_main$10 = {};
function _sfc_ssrRender$9(_ctx, _push, _parent, _attrs) {
	_push(`<div${ssrRenderAttrs(mergeProps({ class: "card-group" }, _attrs))}><div class="card"><img src="https://picsum.photos/id/110/400/200" class="card-img-top" alt="picsum image"><div class="card-body"><h5 class="card-title">Card title</h5><p class="card-text"> This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer. </p></div><div class="card-footer"><small class="text-body-secondary">Last updated 3 mins ago</small></div></div><div class="card"><img src="https://picsum.photos/id/110/400/200" class="card-img-top" alt="picsum image"><div class="card-body"><h5 class="card-title">Card title</h5><p class="card-text">This card has supporting text below as a natural lead-in to additional content.</p></div><div class="card-footer"><small class="text-body-secondary">Last updated 3 mins ago</small></div></div><div class="card"><img src="https://picsum.photos/id/110/400/200" class="card-img-top" alt="picsum image"><div class="card-body"><h5 class="card-title">Card title</h5><p class="card-text"> This is a wider card with supporting text below as a natural lead-in to additional content. This card has even longer content than the first to show that equal height action. </p></div><div class="card-footer"><small class="text-body-secondary">Last updated 3 mins ago</small></div></div></div>`);
}
var _sfc_setup$10 = _sfc_main$10.setup;
_sfc_main$10.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/card/card-groups.vue");
	return _sfc_setup$10 ? _sfc_setup$10(props, ctx) : void 0;
};
var card_groups_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$10, [["ssrRender", _sfc_ssrRender$9]]);
// src/docs/components/card/equal-height-cards.vue
var _sfc_main$9 = {};
function _sfc_ssrRender$8(_ctx, _push, _parent, _attrs) {
	_push(`<div${ssrRenderAttrs(mergeProps({ class: "row row-cols-1 row-cols-md-3 g-4" }, _attrs))}><div class="col"><div class="card h-100"><img src="https://picsum.photos/id/110/400/200" class="card-img-top" alt="picsum image"><div class="card-body"><h5 class="card-title">Card title</h5><p class="card-text"> This is a longer card with supporting text below as a natural lead-in to additional content. This content is a little bit longer. </p></div></div></div><div class="col"><div class="card h-100"><img src="https://picsum.photos/id/110/400/200" class="card-img-top" alt="picsum image"><div class="card-body"><h5 class="card-title">Card title</h5><p class="card-text">This is a short card.</p></div></div></div><div class="col"><div class="card h-100"><img src="https://picsum.photos/id/110/400/200" class="card-img-top" alt="picsum image"><div class="card-body"><h5 class="card-title">Card title</h5><p class="card-text">This is a longer card with supporting text below as a natural lead-in to additional content.</p></div></div></div><div class="col"><div class="card h-100"><img src="https://picsum.photos/id/110/400/200" class="card-img-top" alt="picsum image"><div class="card-body"><h5 class="card-title">Card title</h5><p class="card-text"> This is a longer card with supporting text below as a natural lead-in to additional content. This content is a little bit longer. </p></div></div></div></div>`);
}
var _sfc_setup$9 = _sfc_main$9.setup;
_sfc_main$9.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/card/equal-height-cards.vue");
	return _sfc_setup$9 ? _sfc_setup$9(props, ctx) : void 0;
};
var equal_height_cards_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$9, [["ssrRender", _sfc_ssrRender$8]]);
// src/docs/components/card/grid-cards.vue
var _sfc_main$8 = {};
function _sfc_ssrRender$7(_ctx, _push, _parent, _attrs) {
	_push(`<div${ssrRenderAttrs(mergeProps({ class: "row row-cols-1 row-cols-md-3 g-4" }, _attrs))}><div class="col"><div class="card"><img src="https://picsum.photos/id/110/400/200" class="card-img-top" alt="picsum image"><div class="card-body"><h5 class="card-title">Card title</h5><p class="card-text"> This is a longer card with supporting text below as a natural lead-in to additional content. This content is a little bit longer. </p></div></div></div><div class="col"><div class="card"><img src="https://picsum.photos/id/110/400/200" class="card-img-top" alt="picsum image"><div class="card-body"><h5 class="card-title">Card title</h5><p class="card-text"> This is a longer card with supporting text below as a natural lead-in to additional content. This content is a little bit longer. </p></div></div></div><div class="col"><div class="card"><img src="https://picsum.photos/id/110/400/200" class="card-img-top" alt="picsum image"><div class="card-body"><h5 class="card-title">Card title</h5><p class="card-text">This is a longer card with supporting text below as a natural lead-in to additional content.</p></div></div></div><div class="col"><div class="card"><img src="https://picsum.photos/id/110/400/200" class="card-img-top" alt="picsum image"><div class="card-body"><h5 class="card-title">Card title</h5><p class="card-text"> This is a longer card with supporting text below as a natural lead-in to additional content. This content is a little bit longer. </p></div></div></div></div>`);
}
var _sfc_setup$8 = _sfc_main$8.setup;
_sfc_main$8.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/card/grid-cards.vue");
	return _sfc_setup$8 ? _sfc_setup$8(props, ctx) : void 0;
};
var grid_cards_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$8, [["ssrRender", _sfc_ssrRender$7]]);
// src/docs/components/card/horizontal.vue
var _sfc_main$7 = {};
function _sfc_ssrRender$6(_ctx, _push, _parent, _attrs) {
	_push(`<div${ssrRenderAttrs(mergeProps({
		class: "card mb-3",
		style: { "max-width": "540px" }
	}, _attrs))}><div class="row g-0"><div class="col-md-4"><img src="https://picsum.photos/id/110/400/400" class="img-fluid rounded-start" alt="picsum image"></div><div class="col-md-8"><div class="card-body"><h5 class="card-title">Card title</h5><p class="card-text"> This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer. </p><p class="card-text"><small class="text-body-secondary">Last updated 3 mins ago</small></p></div></div></div></div>`);
}
var _sfc_setup$7 = _sfc_main$7.setup;
_sfc_main$7.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/card/horizontal.vue");
	return _sfc_setup$7 ? _sfc_setup$7(props, ctx) : void 0;
};
var horizontal_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$7, [["ssrRender", _sfc_ssrRender$6]]);
// src/docs/components/card/image-caps.vue
var _sfc_main$6 = {};
function _sfc_ssrRender$5(_ctx, _push, _parent, _attrs) {
	_push(`<!--[--><div class="card mb-3"><img src="https://picsum.photos/id/112/800/400" class="card-img-top" alt="picsum image"><div class="card-body"><h5 class="card-title">Card title</h5><p class="card-text">This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.</p><p class="card-text"><small class="text-body-secondary">Last updated 3 mins ago</small></p></div></div><div class="card"><div class="card-body"><h5 class="card-title">Card title</h5><p class="card-text">This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.</p><p class="card-text"><small class="text-body-secondary">Last updated 3 mins ago</small></p></div><img src="https://picsum.photos/id/112/800/400" class="card-img-bottom" alt="picsum image"></div><!--]-->`);
}
var _sfc_setup$6 = _sfc_main$6.setup;
_sfc_main$6.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/card/image-caps.vue");
	return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
var image_caps_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$6, [["ssrRender", _sfc_ssrRender$5]]);
// src/docs/components/card/image-overlays.vue
var _sfc_main$5 = {};
function _sfc_ssrRender$4(_ctx, _push, _parent, _attrs) {
	_push(`<div${ssrRenderAttrs(mergeProps({ class: "card text-bg-dark" }, _attrs))}><img src="https://picsum.photos/id/112/800/400" class="card-img" alt="picsum image"><div class="card-img-overlay"><h5 class="card-title">Card title</h5><p class="card-text">This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.</p><p class="card-text"><small>Last updated 3 mins ago</small></p></div></div>`);
}
var _sfc_setup$5 = _sfc_main$5.setup;
_sfc_main$5.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/card/image-overlays.vue");
	return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
var image_overlays_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$5, [["ssrRender", _sfc_ssrRender$4]]);
// src/docs/components/card/mixed-styles.vue
var _sfc_main$4 = {};
function _sfc_ssrRender$3(_ctx, _push, _parent, _attrs) {
	_push(`<div${ssrRenderAttrs(mergeProps({
		class: "card border-success mb-3",
		style: { "max-width": "18rem" }
	}, _attrs))}><div class="card-header bg-transparent border-success">Header</div><div class="card-body text-success"><h5 class="card-title">Success card title</h5><p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p></div><div class="card-footer bg-transparent border-success">Footer</div></div>`);
}
var _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/card/mixed-styles.vue");
	return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
var mixed_styles_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$4, [["ssrRender", _sfc_ssrRender$3]]);
// src/docs/components/card/navigation.vue
var _sfc_main$3 = {};
function _sfc_ssrRender$2(_ctx, _push, _parent, _attrs) {
	_push(`<div${ssrRenderAttrs(mergeProps({ class: "card text-center" }, _attrs))}><div class="card-header"><ul class="nav nav-tabs card-header-tabs"><li class="nav-item"><a class="nav-link active" aria-current="true" href="#">Active</a></li><li class="nav-item"><a class="nav-link" href="#">Link</a></li><li class="nav-item"><a class="nav-link disabled" aria-disabled="true">Disabled</a></li></ul></div><div class="card-body"><h5 class="card-title">Special title treatment</h5><p class="card-text">With supporting text below as a natural lead-in to additional content.</p><a href="#" class="btn btn-primary">Go somewhere</a></div></div>`);
}
var _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/card/navigation.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var navigation_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$3, [["ssrRender", _sfc_ssrRender$2]]);
// src/docs/components/card/sizing.vue
var _sfc_main$2 = {};
function _sfc_ssrRender$1(_ctx, _push, _parent, _attrs) {
	_push(`<div${ssrRenderAttrs(mergeProps({ class: "row" }, _attrs))}><div class="col-sm-6 mb-3 mb-sm-0"><div class="card"><div class="card-body"><h5 class="card-title">Special title treatment</h5><p class="card-text">With supporting text below as a natural lead-in to additional content.</p><a href="#" class="btn btn-primary">Go somewhere</a></div></div></div><div class="col-sm-6"><div class="card"><div class="card-body"><h5 class="card-title">Special title treatment</h5><p class="card-text">With supporting text below as a natural lead-in to additional content.</p><a href="#" class="btn btn-primary">Go somewhere</a></div></div></div></div>`);
}
var _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/card/sizing.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var sizing_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$2, [["ssrRender", _sfc_ssrRender$1]]);
// src/docs/components/card/text-alignment.vue
var _sfc_main$1 = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
	_push(`<!--[--><div class="card mb-3" style="width:18rem;"><div class="card-body"><h5 class="card-title">Special title treatment</h5><p class="card-text">With supporting text below as a natural lead-in to additional content.</p><a href="#" class="btn btn-primary">Go somewhere</a></div></div><div class="card text-center mb-3" style="width:18rem;"><div class="card-body"><h5 class="card-title">Special title treatment</h5><p class="card-text">With supporting text below as a natural lead-in to additional content.</p><a href="#" class="btn btn-primary">Go somewhere</a></div></div><div class="card text-end" style="width:18rem;"><div class="card-body"><h5 class="card-title">Special title treatment</h5><p class="card-text">With supporting text below as a natural lead-in to additional content.</p><a href="#" class="btn btn-primary">Go somewhere</a></div></div><!--]-->`);
}
var _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/card/text-alignment.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var text_alignment_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$1, [["ssrRender", _sfc_ssrRender]]);
// src/docs/components/card/background-colors.vue?raw
var background_colors_default = "<template>\r\n  <div class=\"card text-bg-primary mb-3\" style=\"max-width: 18rem\">\r\n    <div class=\"card-header\">Header</div>\r\n    <div class=\"card-body\">\r\n      <h5 class=\"card-title\">primary card title</h5>\r\n      <p class=\"card-text\">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>\r\n    </div>\r\n  </div>\r\n  <div class=\"card text-bg-secondary mb-3\" style=\"max-width: 18rem\">\r\n    <div class=\"card-header\">Header</div>\r\n    <div class=\"card-body\">\r\n      <h5 class=\"card-title\">secondary card title</h5>\r\n      <p class=\"card-text\">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>\r\n    </div>\r\n  </div>\r\n  <div class=\"card text-bg-success mb-3\" style=\"max-width: 18rem\">\r\n    <div class=\"card-header\">Header</div>\r\n    <div class=\"card-body\">\r\n      <h5 class=\"card-title\">success card title</h5>\r\n      <p class=\"card-text\">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>\r\n    </div>\r\n  </div>\r\n  <div class=\"card text-bg-danger mb-3\" style=\"max-width: 18rem\">\r\n    <div class=\"card-header\">Header</div>\r\n    <div class=\"card-body\">\r\n      <h5 class=\"card-title\">danger card title</h5>\r\n      <p class=\"card-text\">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>\r\n    </div>\r\n  </div>\r\n  <div class=\"card text-bg-warning mb-3\" style=\"max-width: 18rem\">\r\n    <div class=\"card-header\">Header</div>\r\n    <div class=\"card-body\">\r\n      <h5 class=\"card-title\">warning card title</h5>\r\n      <p class=\"card-text\">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>\r\n    </div>\r\n  </div>\r\n  <div class=\"card text-bg-info mb-3\" style=\"max-width: 18rem\">\r\n    <div class=\"card-header\">Header</div>\r\n    <div class=\"card-body\">\r\n      <h5 class=\"card-title\">info card title</h5>\r\n      <p class=\"card-text\">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>\r\n    </div>\r\n  </div>\r\n  <div class=\"card text-bg-light mb-3\" style=\"max-width: 18rem\">\r\n    <div class=\"card-header\">Header</div>\r\n    <div class=\"card-body\">\r\n      <h5 class=\"card-title\">light card title</h5>\r\n      <p class=\"card-text\">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>\r\n    </div>\r\n  </div>\r\n  <div class=\"card text-bg-dark mb-3\" style=\"max-width: 18rem\">\r\n    <div class=\"card-header\">Header</div>\r\n    <div class=\"card-body\">\r\n      <h5 class=\"card-title\">dark card title</h5>\r\n      <p class=\"card-text\">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>\r\n    </div>\r\n  </div>\r\n</template>\r\n";
// src/docs/components/card/basic-usage.vue?raw
var basic_usage_default = "<template>\r\n  <div class=\"d-flex gap-3 flex-wrap align-items-start\">\r\n    <div class=\"card\" style=\"width: 18rem\">\r\n      <img src=\"https://picsum.photos/id/110/400/200\" class=\"card-img-top\" alt=\"picsum image\" />\r\n      <div class=\"card-body\">\r\n        <h5 class=\"card-title\">Card title</h5>\r\n        <p class=\"card-text\">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>\r\n        <a href=\"#\" class=\"btn btn-primary\">Go somewhere</a>\r\n      </div>\r\n    </div>\r\n\r\n    <div class=\"card\" style=\"width: 18rem\">\r\n      <div class=\"card-body\">\r\n        <h5 class=\"card-title\">Card title</h5>\r\n        <h6 class=\"card-subtitle mb-2 text-body-secondary\">Card subtitle</h6>\r\n        <p class=\"card-text\">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>\r\n        <a href=\"#\" class=\"card-link\">Card link</a>\r\n        <a href=\"#\" class=\"card-link\">Another link</a>\r\n      </div>\r\n    </div>\r\n\r\n    <div class=\"card\" style=\"width: 18rem\">\r\n      <img src=\"https://picsum.photos/id/110/400/200\" class=\"card-img-top\" alt=\"picsum image\" />\r\n      <div class=\"card-body\">\r\n        <h5 class=\"card-title\">Card title</h5>\r\n        <p class=\"card-text\">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>\r\n      </div>\r\n      <ul class=\"list-group list-group-flush\">\r\n        <li class=\"list-group-item\">An item</li>\r\n        <li class=\"list-group-item\">A second item</li>\r\n        <li class=\"list-group-item\">A third item</li>\r\n      </ul>\r\n      <div class=\"card-body\">\r\n        <a href=\"#\" class=\"card-link\">Card link</a>\r\n        <a href=\"#\" class=\"card-link\">Another link</a>\r\n      </div>\r\n    </div>\r\n\r\n    <div class=\"card\">\r\n      <div class=\"card-header\">Featured</div>\r\n      <div class=\"card-body\">\r\n        <h5 class=\"card-title\">Special title treatment</h5>\r\n        <p class=\"card-text\">With supporting text below as a natural lead-in to additional content.</p>\r\n        <a href=\"#\" class=\"btn btn-primary\">Go somewhere</a>\r\n      </div>\r\n      <div class=\"card-footer text-body-secondary\">2 days ago</div>\r\n    </div>\r\n  </div>\r\n</template>\r\n";
// src/docs/components/card/borders.vue?raw
var borders_default = "<template>\r\n  <div class=\"card border-primary mb-3\" style=\"max-width: 18rem\">\r\n    <div class=\"card-header\">Header</div>\r\n    <div class=\"card-body text-primary\">\r\n      <h5 class=\"card-title\">primary card title</h5>\r\n      <p class=\"card-text\">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>\r\n    </div>\r\n  </div>\r\n  <div class=\"card border-secondary mb-3\" style=\"max-width: 18rem\">\r\n    <div class=\"card-header\">Header</div>\r\n    <div class=\"card-body text-secondary\">\r\n      <h5 class=\"card-title\">secondary card title</h5>\r\n      <p class=\"card-text\">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>\r\n    </div>\r\n  </div>\r\n  <div class=\"card border-success mb-3\" style=\"max-width: 18rem\">\r\n    <div class=\"card-header\">Header</div>\r\n    <div class=\"card-body text-success\">\r\n      <h5 class=\"card-title\">success card title</h5>\r\n      <p class=\"card-text\">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>\r\n    </div>\r\n  </div>\r\n  <div class=\"card border-danger mb-3\" style=\"max-width: 18rem\">\r\n    <div class=\"card-header\">Header</div>\r\n    <div class=\"card-body text-danger\">\r\n      <h5 class=\"card-title\">danger card title</h5>\r\n      <p class=\"card-text\">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>\r\n    </div>\r\n  </div>\r\n  <div class=\"card border-warning mb-3\" style=\"max-width: 18rem\">\r\n    <div class=\"card-header\">Header</div>\r\n    <div class=\"card-body\">\r\n      <h5 class=\"card-title\">warning card title</h5>\r\n      <p class=\"card-text\">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>\r\n    </div>\r\n  </div>\r\n  <div class=\"card border-info mb-3\" style=\"max-width: 18rem\">\r\n    <div class=\"card-header\">Header</div>\r\n    <div class=\"card-body\">\r\n      <h5 class=\"card-title\">info card title</h5>\r\n      <p class=\"card-text\">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>\r\n    </div>\r\n  </div>\r\n  <div class=\"card border-light mb-3\" style=\"max-width: 18rem\">\r\n    <div class=\"card-header\">Header</div>\r\n    <div class=\"card-body\">\r\n      <h5 class=\"card-title\">light card title</h5>\r\n      <p class=\"card-text\">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>\r\n    </div>\r\n  </div>\r\n  <div class=\"card border-dark mb-3\" style=\"max-width: 18rem\">\r\n    <div class=\"card-header\">Header</div>\r\n    <div class=\"card-body\">\r\n      <h5 class=\"card-title\">dark card title</h5>\r\n      <p class=\"card-text\">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>\r\n    </div>\r\n  </div>\r\n</template>\r\n";
// src/docs/components/card/card-groups.vue?raw
var card_groups_default = "<template>\r\n  <div class=\"card-group\">\r\n    <div class=\"card\">\r\n      <img src=\"https://picsum.photos/id/110/400/200\" class=\"card-img-top\" alt=\"picsum image\" />\r\n      <div class=\"card-body\">\r\n        <h5 class=\"card-title\">Card title</h5>\r\n        <p class=\"card-text\">\r\n          This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.\r\n        </p>\r\n      </div>\r\n      <div class=\"card-footer\">\r\n        <small class=\"text-body-secondary\">Last updated 3 mins ago</small>\r\n      </div>\r\n    </div>\r\n    <div class=\"card\">\r\n      <img src=\"https://picsum.photos/id/110/400/200\" class=\"card-img-top\" alt=\"picsum image\" />\r\n      <div class=\"card-body\">\r\n        <h5 class=\"card-title\">Card title</h5>\r\n        <p class=\"card-text\">This card has supporting text below as a natural lead-in to additional content.</p>\r\n      </div>\r\n      <div class=\"card-footer\">\r\n        <small class=\"text-body-secondary\">Last updated 3 mins ago</small>\r\n      </div>\r\n    </div>\r\n    <div class=\"card\">\r\n      <img src=\"https://picsum.photos/id/110/400/200\" class=\"card-img-top\" alt=\"picsum image\" />\r\n      <div class=\"card-body\">\r\n        <h5 class=\"card-title\">Card title</h5>\r\n        <p class=\"card-text\">\r\n          This is a wider card with supporting text below as a natural lead-in to additional content. This card has even longer content than the first to show\r\n          that equal height action.\r\n        </p>\r\n      </div>\r\n      <div class=\"card-footer\">\r\n        <small class=\"text-body-secondary\">Last updated 3 mins ago</small>\r\n      </div>\r\n    </div>\r\n  </div>\r\n</template>\r\n";
// src/docs/components/card/equal-height-cards.vue?raw
var equal_height_cards_default = "<template>\r\n  <div class=\"row row-cols-1 row-cols-md-3 g-4\">\r\n    <div class=\"col\">\r\n      <div class=\"card h-100\">\r\n        <img src=\"https://picsum.photos/id/110/400/200\" class=\"card-img-top\" alt=\"picsum image\" />\r\n        <div class=\"card-body\">\r\n          <h5 class=\"card-title\">Card title</h5>\r\n          <p class=\"card-text\">\r\n            This is a longer card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.\r\n          </p>\r\n        </div>\r\n      </div>\r\n    </div>\r\n    <div class=\"col\">\r\n      <div class=\"card h-100\">\r\n        <img src=\"https://picsum.photos/id/110/400/200\" class=\"card-img-top\" alt=\"picsum image\" />\r\n        <div class=\"card-body\">\r\n          <h5 class=\"card-title\">Card title</h5>\r\n          <p class=\"card-text\">This is a short card.</p>\r\n        </div>\r\n      </div>\r\n    </div>\r\n    <div class=\"col\">\r\n      <div class=\"card h-100\">\r\n        <img src=\"https://picsum.photos/id/110/400/200\" class=\"card-img-top\" alt=\"picsum image\" />\r\n        <div class=\"card-body\">\r\n          <h5 class=\"card-title\">Card title</h5>\r\n          <p class=\"card-text\">This is a longer card with supporting text below as a natural lead-in to additional content.</p>\r\n        </div>\r\n      </div>\r\n    </div>\r\n    <div class=\"col\">\r\n      <div class=\"card h-100\">\r\n        <img src=\"https://picsum.photos/id/110/400/200\" class=\"card-img-top\" alt=\"picsum image\" />\r\n        <div class=\"card-body\">\r\n          <h5 class=\"card-title\">Card title</h5>\r\n          <p class=\"card-text\">\r\n            This is a longer card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.\r\n          </p>\r\n        </div>\r\n      </div>\r\n    </div>\r\n  </div>\r\n</template>\r\n";
// src/docs/components/card/grid-cards.vue?raw
var grid_cards_default = "<template>\r\n  <div class=\"row row-cols-1 row-cols-md-3 g-4\">\r\n    <div class=\"col\">\r\n      <div class=\"card\">\r\n        <img src=\"https://picsum.photos/id/110/400/200\" class=\"card-img-top\" alt=\"picsum image\" />\r\n        <div class=\"card-body\">\r\n          <h5 class=\"card-title\">Card title</h5>\r\n          <p class=\"card-text\">\r\n            This is a longer card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.\r\n          </p>\r\n        </div>\r\n      </div>\r\n    </div>\r\n    <div class=\"col\">\r\n      <div class=\"card\">\r\n        <img src=\"https://picsum.photos/id/110/400/200\" class=\"card-img-top\" alt=\"picsum image\" />\r\n        <div class=\"card-body\">\r\n          <h5 class=\"card-title\">Card title</h5>\r\n          <p class=\"card-text\">\r\n            This is a longer card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.\r\n          </p>\r\n        </div>\r\n      </div>\r\n    </div>\r\n    <div class=\"col\">\r\n      <div class=\"card\">\r\n        <img src=\"https://picsum.photos/id/110/400/200\" class=\"card-img-top\" alt=\"picsum image\" />\r\n        <div class=\"card-body\">\r\n          <h5 class=\"card-title\">Card title</h5>\r\n          <p class=\"card-text\">This is a longer card with supporting text below as a natural lead-in to additional content.</p>\r\n        </div>\r\n      </div>\r\n    </div>\r\n    <div class=\"col\">\r\n      <div class=\"card\">\r\n        <img src=\"https://picsum.photos/id/110/400/200\" class=\"card-img-top\" alt=\"picsum image\" />\r\n        <div class=\"card-body\">\r\n          <h5 class=\"card-title\">Card title</h5>\r\n          <p class=\"card-text\">\r\n            This is a longer card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.\r\n          </p>\r\n        </div>\r\n      </div>\r\n    </div>\r\n  </div>\r\n</template>\r\n";
// src/docs/components/card/horizontal.vue?raw
var horizontal_default = "<template>\r\n  <div class=\"card mb-3\" style=\"max-width: 540px\">\r\n    <div class=\"row g-0\">\r\n      <div class=\"col-md-4\">\r\n        <img src=\"https://picsum.photos/id/110/400/400\" class=\"img-fluid rounded-start\" alt=\"picsum image\" />\r\n      </div>\r\n      <div class=\"col-md-8\">\r\n        <div class=\"card-body\">\r\n          <h5 class=\"card-title\">Card title</h5>\r\n          <p class=\"card-text\">\r\n            This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.\r\n          </p>\r\n          <p class=\"card-text\"><small class=\"text-body-secondary\">Last updated 3 mins ago</small></p>\r\n        </div>\r\n      </div>\r\n    </div>\r\n  </div>\r\n</template>\r\n";
// src/docs/components/card/image-caps.vue?raw
var image_caps_default = "<template>\r\n  <div class=\"card mb-3\">\r\n    <img src=\"https://picsum.photos/id/112/800/400\" class=\"card-img-top\" alt=\"picsum image\" />\r\n    <div class=\"card-body\">\r\n      <h5 class=\"card-title\">Card title</h5>\r\n      <p class=\"card-text\">This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.</p>\r\n      <p class=\"card-text\"><small class=\"text-body-secondary\">Last updated 3 mins ago</small></p>\r\n    </div>\r\n  </div>\r\n  <div class=\"card\">\r\n    <div class=\"card-body\">\r\n      <h5 class=\"card-title\">Card title</h5>\r\n      <p class=\"card-text\">This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.</p>\r\n      <p class=\"card-text\"><small class=\"text-body-secondary\">Last updated 3 mins ago</small></p>\r\n    </div>\r\n    <img src=\"https://picsum.photos/id/112/800/400\" class=\"card-img-bottom\" alt=\"picsum image\" />\r\n  </div>\r\n</template>\r\n";
// src/docs/components/card/image-overlays.vue?raw
var image_overlays_default = "<template>\r\n  <div class=\"card text-bg-dark\">\r\n    <img src=\"https://picsum.photos/id/112/800/400\" class=\"card-img\" alt=\"picsum image\" />\r\n    <div class=\"card-img-overlay\">\r\n      <h5 class=\"card-title\">Card title</h5>\r\n      <p class=\"card-text\">This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.</p>\r\n      <p class=\"card-text\"><small>Last updated 3 mins ago</small></p>\r\n    </div>\r\n  </div>\r\n</template>\r\n";
// src/docs/components/card/mixed-styles.vue?raw
var mixed_styles_default = "<template>\r\n  <div class=\"card border-success mb-3\" style=\"max-width: 18rem\">\r\n    <div class=\"card-header bg-transparent border-success\">Header</div>\r\n    <div class=\"card-body text-success\">\r\n      <h5 class=\"card-title\">Success card title</h5>\r\n      <p class=\"card-text\">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>\r\n    </div>\r\n    <div class=\"card-footer bg-transparent border-success\">Footer</div>\r\n  </div>\r\n</template>\r\n";
// src/docs/components/card/navigation.vue?raw
var navigation_default = "<template>\r\n  <div class=\"card text-center\">\r\n    <div class=\"card-header\">\r\n      <ul class=\"nav nav-tabs card-header-tabs\">\r\n        <li class=\"nav-item\">\r\n          <a class=\"nav-link active\" aria-current=\"true\" href=\"#\">Active</a>\r\n        </li>\r\n        <li class=\"nav-item\">\r\n          <a class=\"nav-link\" href=\"#\">Link</a>\r\n        </li>\r\n        <li class=\"nav-item\">\r\n          <a class=\"nav-link disabled\" aria-disabled=\"true\">Disabled</a>\r\n        </li>\r\n      </ul>\r\n    </div>\r\n    <div class=\"card-body\">\r\n      <h5 class=\"card-title\">Special title treatment</h5>\r\n      <p class=\"card-text\">With supporting text below as a natural lead-in to additional content.</p>\r\n      <a href=\"#\" class=\"btn btn-primary\">Go somewhere</a>\r\n    </div>\r\n  </div>\r\n</template>\r\n";
// src/docs/components/card/sizing.vue?raw
var sizing_default = "<template>\r\n  <div class=\"row\">\r\n    <div class=\"col-sm-6 mb-3 mb-sm-0\">\r\n      <div class=\"card\">\r\n        <div class=\"card-body\">\r\n          <h5 class=\"card-title\">Special title treatment</h5>\r\n          <p class=\"card-text\">With supporting text below as a natural lead-in to additional content.</p>\r\n          <a href=\"#\" class=\"btn btn-primary\">Go somewhere</a>\r\n        </div>\r\n      </div>\r\n    </div>\r\n    <div class=\"col-sm-6\">\r\n      <div class=\"card\">\r\n        <div class=\"card-body\">\r\n          <h5 class=\"card-title\">Special title treatment</h5>\r\n          <p class=\"card-text\">With supporting text below as a natural lead-in to additional content.</p>\r\n          <a href=\"#\" class=\"btn btn-primary\">Go somewhere</a>\r\n        </div>\r\n      </div>\r\n    </div>\r\n  </div>\r\n</template>\r\n";
// src/docs/components/card/text-alignment.vue?raw
var text_alignment_default = "<template>\r\n  <div class=\"card mb-3\" style=\"width: 18rem\">\r\n    <div class=\"card-body\">\r\n      <h5 class=\"card-title\">Special title treatment</h5>\r\n      <p class=\"card-text\">With supporting text below as a natural lead-in to additional content.</p>\r\n      <a href=\"#\" class=\"btn btn-primary\">Go somewhere</a>\r\n    </div>\r\n  </div>\r\n\r\n  <div class=\"card text-center mb-3\" style=\"width: 18rem\">\r\n    <div class=\"card-body\">\r\n      <h5 class=\"card-title\">Special title treatment</h5>\r\n      <p class=\"card-text\">With supporting text below as a natural lead-in to additional content.</p>\r\n      <a href=\"#\" class=\"btn btn-primary\">Go somewhere</a>\r\n    </div>\r\n  </div>\r\n\r\n  <div class=\"card text-end\" style=\"width: 18rem\">\r\n    <div class=\"card-body\">\r\n      <h5 class=\"card-title\">Special title treatment</h5>\r\n      <p class=\"card-text\">With supporting text below as a natural lead-in to additional content.</p>\r\n      <a href=\"#\" class=\"btn btn-primary\">Go somewhere</a>\r\n    </div>\r\n  </div>\r\n</template>\r\n";
// src/docs/components/card/index.vue
var title = "卡片";
var description = "使用灵活可扩展的 Bootstrap 卡片容器展示内容，探索图片、配色、导航及网格等布局示例。";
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
			_push(`<!--[--><article class="docs-content"><h1>${ssrInterpolate(title)}</h1><p class="lead">${ssrInterpolate(description)}</p><div class="docs-callout docs-callout-info"> 卡片使用 <a href="https://bootstrap-zh.cn/docs/5.3/components/card/">Bootstrap Card</a> 样式，本组件库未对其提供额外的 Vue 封装。 示例使用带 Bootstrap 类名的 HTML，可直接放入 Vue 模板；需要点击交互的按钮、链接或选项卡请结合相应组件或自行处理。 </div><h2 id="basic-usage">基本用法<a class="anchor-link" href="#basic-usage" aria-label="基本用法"></a></h2><p> 使用 <code>.card</code> 包裹内容，通常以 <code>.card-body</code> 承载标题、正文和操作。可以用 <code>.card-title</code>、 <code>.card-subtitle</code> 和 <code>.card-text</code> 组织文字；在正文之外添加 <code>.card-header</code>、<code>.card-footer</code> 或带 <code>.list-group-flush</code> 的列表。示例展示了图片加按钮、仅文字、列表和头尾栏等常见内容。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(basic_usage_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$14, { code: unref(basic_usage_default) }, null, _parent));
			_push(`<h2 id="sizing">尺寸<a class="anchor-link" href="#sizing" aria-label="尺寸"></a></h2><p> 卡片默认占满可用宽度。在容器上设置固定宽度（如 <code>style=&quot;width: 18rem&quot;</code>）或最大宽度，可以限制卡片尺寸。 也可以将卡片放入网格列中，让它随列宽调整；下例在 <code>sm</code> 及以上断点各占半行，小屏则各占一整行。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(sizing_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$14, { code: unref(sizing_default) }, null, _parent));
			_push(`<h2 id="text-alignment">文本对齐<a class="anchor-link" href="#text-alignment" aria-label="文本对齐"></a></h2><p>使用 <code>.text-start</code>、<code>.text-center</code> 或 <code>.text-end</code> 调整卡片内容的对齐方式。下例依次展示默认左对齐、居中和右对齐。</p><div class="docs-example">`);
			_push(ssrRenderComponent(text_alignment_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$14, { code: unref(text_alignment_default) }, null, _parent));
			_push(`<h2 id="navigation">与导航组合<a class="anchor-link" href="#navigation" aria-label="与导航组合"></a></h2><p> 在 <code>.card-header</code> 中使用带 <code>.nav-tabs.card-header-tabs</code> 的导航，即可获得选项卡外观的页眉。为当前项添加 <code>.active</code>，为禁用项使用 <code>.disabled</code> 和 <code>aria-disabled=&quot;true&quot;</code>。本例仅展示选项卡样式，不切换卡片内容。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(navigation_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$14, { code: unref(navigation_default) }, null, _parent));
			_push(`<h2 id="images">图片<a class="anchor-link" href="#images" aria-label="图片"></a></h2><h3 id="image-caps">图片封面<a class="anchor-link" href="#image-caps" aria-label="图片封面"></a></h3><p> 在卡片顶部或底部添加图片：<code>.card-img-top</code> 将图片放在卡片上方，<code>.card-img-bottom</code> 将其放在卡片下方。为图片设置清晰的 <code>alt</code>，以说明其内容。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(image_caps_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$14, { code: unref(image_caps_default) }, null, _parent));
			_push(`<h3 id="image-overlays">图片叠加<a class="anchor-link" href="#image-overlays" aria-label="图片叠加"></a></h3><p> 使用 <code>.card-img</code> 将图片设为卡片背景，再通过 <code>.card-img-overlay</code> 把标题和正文叠加到图片上。 本例还使用 <code>.text-bg-dark</code> 提供深色背景和浅色文字，以便在深色图片上阅读。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(image_overlays_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$14, { code: unref(image_overlays_default) }, null, _parent));
			_push(`<h3 id="horizontal">水平排列<a class="anchor-link" href="#horizontal" aria-label="水平排列"></a></h3><p> 在卡片内使用 <code>.row.g-0</code>，图片列使用 <code>.col-md-4</code>，内容列使用 <code>.col-md-8</code>，即可制作响应式水平卡片。 图片可使用 <code>.img-fluid.rounded-start</code> 自适应列宽并保留左侧圆角。示例通过 <code>max-width: 540px</code> 限制宽度。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(horizontal_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$14, { code: unref(horizontal_default) }, null, _parent));
			_push(`<h2 id="styles">卡片样式<a class="anchor-link" href="#styles" aria-label="卡片样式"></a></h2><h3 id="background-colors">背景颜色<a class="anchor-link" href="#background-colors" aria-label="背景颜色"></a></h3><p> 通过 <code>.text-bg-{context}</code> 设置卡片的背景色和文字颜色。支持 <code>primary | secondary | success | danger | warning | info | light | dark</code> 八种颜色。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(background_colors_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$14, { code: unref(background_colors_default) }, null, _parent));
			_push(`<h3 id="borders">边框<a class="anchor-link" href="#borders" aria-label="边框"></a></h3><p> 使用 <code>.border-{context}</code> 可更改卡片边框颜色，同样支持上述八种颜色。需要同时为文字着色时，可在 <code>.card-body</code> 上使用 <code>.text-{context}</code>；下例中警告、信息和浅色只调整边框，深色等部分示例还会为正文着色。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(borders_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$14, { code: unref(borders_default) }, null, _parent));
			_push(`<h3 id="mixed-styles">混合样式<a class="anchor-link" href="#mixed-styles" aria-label="混合样式"></a></h3><p> 可分别调整卡片、页眉和页脚的边框颜色。本例通过 <code>.bg-transparent</code> 移除页眉与页脚底色，并使用 <code>.border-success</code> 让它们的底边或顶边与卡片边框协调。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(mixed_styles_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$14, { code: unref(mixed_styles_default) }, null, _parent));
			_push(`<h2 id="layouts">卡片布局<a class="anchor-link" href="#layouts" aria-label="卡片布局"></a></h2><h3 id="card-groups">卡片组<a class="anchor-link" href="#card-groups" aria-label="卡片组"></a></h3><p> 将多个 <code>.card</code> 放入 <code>.card-group</code>，可组成外观相连的卡片组。在 <code>sm</code> 及以上断点，卡片会等宽排列、边框合并，并自动等高。本例的正文长度不同，但页脚位于同一水平线上。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(card_groups_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$14, { code: unref(card_groups_default) }, null, _parent));
			_push(`<h3 id="grid-cards">网格卡片<a class="anchor-link" href="#grid-cards" aria-label="网格卡片"></a></h3><p> 使用 <code>.row.row-cols-1.row-cols-md-3.g-4</code>，让卡片在中等及以上断点每行最多显示三列，小屏每次显示一张。 每个卡片由独立的 <code>.col</code> 包裹，因此高度默认随内容变化；如需让同一行的卡片等高，请参见下方示例。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(grid_cards_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$14, { code: unref(grid_cards_default) }, null, _parent));
			_push(`<h3 id="equal-height-cards">等高网格卡片<a class="anchor-link" href="#equal-height-cards" aria-label="等高网格卡片"></a></h3><p>为网格中的每张卡片添加 <code>.h-100</code>，即可让卡片撑满所在列的高度，与同一行的最高卡片一致。下例包含较短的正文，可用它比较添加前后的效果。</p><div class="docs-example">`);
			_push(ssrRenderComponent(equal_height_cards_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$14, { code: unref(equal_height_cards_default) }, null, _parent));
			_push(`<h2 id="api">样式参考<a class="anchor-link" href="#api" aria-label="样式参考"></a></h2><div class="table-responsive"><table class="table"><thead><tr><th>类名或变量</th><th>说明</th></tr></thead><tbody><tr><td><code>.card</code></td><td>创建卡片容器，提供弹性纵向布局、边框和圆角等样式。</td></tr><tr><td><code>.card-body</code></td><td>为卡片内容添加内边距。</td></tr><tr><td><code>.card-title</code>、<code>.card-subtitle</code>、<code>.card-text</code></td><td>设置卡片标题、副标题和正文文本样式。</td></tr><tr><td><code>.card-header</code>、<code>.card-footer</code></td><td>分别添加带分隔线的页眉和页脚。</td></tr><tr><td><code>.card-link</code></td><td>设置卡片内链接样式，并为相邻链接增加间隔。</td></tr><tr><td><code>.card-img-top</code>、<code>.card-img-bottom</code></td><td>在卡片顶部或底部添加图片，宽度铺满并匹配对应角的圆角。</td></tr><tr><td><code>.card-img</code>、<code>.card-img-overlay</code></td><td>分别设置铺满卡片的背景图和叠加内容区域。</td></tr><tr><td><code>.card-group</code></td><td>将卡片组合为外观相连、等宽的卡片组。</td></tr><tr><td><code>--bs-card-spacer-x</code>、<code>--bs-card-spacer-y</code></td><td>设置卡片内容的水平、垂直内边距；也可用其他 <code>--bs-card-*</code> 变量调整颜色、圆角及边框等样式。</td></tr></tbody></table></div><p> 更多样式和用法请阅读 <a href="https://bootstrap-zh.cn/docs/5.3/components/card/">Bootstrap Card 官方文档</a>。 </p>`);
			_push(ssrRenderComponent(_sfc_main$15, null, null, _parent));
			_push(`</article><nav${ssrRenderAttrs(mergeProps({
				class: "docs-toc",
				"aria-label": "本页目录"
			}, ssrGetDirectiveProps(_ctx, _directive_scrollspy)))}><ul><li><a href="#basic-usage">基本用法</a></li><li><a href="#sizing">尺寸</a></li><li><a href="#text-alignment">文本对齐</a></li><li><a href="#navigation">与导航组合</a></li><li><a href="#images">图片</a><ul><li><a href="#image-caps">图片封面</a></li><li><a href="#image-overlays">图片叠加</a></li><li><a href="#horizontal">水平排列</a></li></ul></li><li><a href="#styles">卡片样式</a><ul><li><a href="#background-colors">背景颜色</a></li><li><a href="#borders">边框</a></li><li><a href="#mixed-styles">混合样式</a></li></ul></li><li><a href="#layouts">卡片布局</a><ul><li><a href="#card-groups">卡片组</a></li><li><a href="#grid-cards">网格卡片</a></li><li><a href="#equal-height-cards">等高网格卡片</a></li></ul></li><li><a href="#api">样式参考</a></li></ul></nav><!--]-->`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/card/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export { _sfc_main as default };
