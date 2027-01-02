import { mergeProps, reactive, ref, resolveDirective, unref, useSSRContext } from "vue";
import { ssrGetDirectiveProps, ssrIncludeBooleanAttr, ssrInterpolate, ssrLooseContain, ssrLooseEqual, ssrRenderAttr, ssrRenderAttrs, ssrRenderComponent, ssrRenderDynamicModel } from "vue/server-renderer";
import { c as _plugin_vue_export_helper_default, u as data_default } from "../main.mjs";
import { n as _sfc_main$9, t as _sfc_main$10 } from "./DocsPager-BIdC0rtp.js";
import { useSeoMeta } from "@unhead/vue";
// src/docs/forms/layout/basic-usage.vue
var _sfc_main$8 = {
	__name: "basic-usage",
	__ssrInlineRender: true,
	setup(__props) {
		const form = reactive({
			name: "",
			email: ""
		});
		const message = ref("");
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<form${ssrRenderAttrs(_attrs)}><div class="mb-3"><label for="layoutName" class="form-label">姓名</label><input${ssrRenderAttr("value", form.name)} type="text" class="form-control" id="layoutName" placeholder="请输入姓名"></div><div class="mb-3"><label for="layoutEmail" class="form-label">邮箱</label><input${ssrRenderAttr("value", form.email)} type="email" class="form-control" id="layoutEmail" placeholder="name@example.com"></div><p class="form-text" role="status">${ssrInterpolate(message.value)}</p><button type="submit" class="btn btn-primary">提交</button></form>`);
		};
	}
};
var _sfc_setup$8 = _sfc_main$8.setup;
_sfc_main$8.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/layout/basic-usage.vue");
	return _sfc_setup$8 ? _sfc_setup$8(props, ctx) : void 0;
};
// src/docs/forms/layout/form-grid.vue
var _sfc_main$7 = {
	__name: "form-grid",
	__ssrInlineRender: true,
	setup(__props) {
		const form = reactive({
			firstName: "",
			lastName: "",
			email: "",
			city: "",
			zip: "",
			agree: false
		});
		const message = ref("");
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<form${ssrRenderAttrs(mergeProps({ class: "row g-3" }, _attrs))}><div class="col-md-6"><label for="gridFirstName" class="form-label">名</label><input${ssrRenderAttr("value", form.firstName)} type="text" class="form-control" id="gridFirstName" autocomplete="given-name"></div><div class="col-md-6"><label for="gridLastName" class="form-label">姓</label><input${ssrRenderAttr("value", form.lastName)} type="text" class="form-control" id="gridLastName" autocomplete="family-name"></div><div class="col-md-6"><label for="gridEmail" class="form-label">邮箱</label><input${ssrRenderAttr("value", form.email)} type="email" class="form-control" id="gridEmail" placeholder="name@example.com" autocomplete="email"></div><div class="col-md-4"><label for="gridCity" class="form-label">城市</label><select class="form-select" id="gridCity"><option value=""${ssrIncludeBooleanAttr(Array.isArray(form.city) ? ssrLooseContain(form.city, "") : ssrLooseEqual(form.city, "")) ? " selected" : ""}>请选择城市</option><option value="wuhan"${ssrIncludeBooleanAttr(Array.isArray(form.city) ? ssrLooseContain(form.city, "wuhan") : ssrLooseEqual(form.city, "wuhan")) ? " selected" : ""}>武汉</option><option value="shanghai"${ssrIncludeBooleanAttr(Array.isArray(form.city) ? ssrLooseContain(form.city, "shanghai") : ssrLooseEqual(form.city, "shanghai")) ? " selected" : ""}>上海</option><option value="beijing"${ssrIncludeBooleanAttr(Array.isArray(form.city) ? ssrLooseContain(form.city, "beijing") : ssrLooseEqual(form.city, "beijing")) ? " selected" : ""}>北京</option></select></div><div class="col-md-2"><label for="gridZip" class="form-label">邮编</label><input${ssrRenderAttr("value", form.zip)} type="text" class="form-control" id="gridZip" inputmode="numeric" autocomplete="postal-code"></div><div class="col-12"><div class="form-check"><input${ssrRenderDynamicModel("checkbox", form.agree, void 0)} type="checkbox" class="form-check-input" id="gridAgree"><label class="form-check-label" for="gridAgree">同意接收通知</label></div></div><div class="col-12 d-flex align-items-center gap-3"><button type="submit" class="btn btn-primary">提交</button><span class="form-text m-0" role="status">${ssrInterpolate(message.value)}</span></div></form>`);
		};
	}
};
var _sfc_setup$7 = _sfc_main$7.setup;
_sfc_main$7.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/layout/form-grid.vue");
	return _sfc_setup$7 ? _sfc_setup$7(props, ctx) : void 0;
};
// src/docs/forms/layout/basic-gutter.vue
var _sfc_main$6 = {};
function _sfc_ssrRender$2(_ctx, _push, _parent, _attrs) {
	_push(`<div${ssrRenderAttrs(mergeProps({ class: "row g-3" }, _attrs))}><div class="col"><input type="text" class="form-control" placeholder="名" aria-label="名"></div><div class="col"><input type="text" class="form-control" placeholder="姓" aria-label="姓"></div></div>`);
}
var _sfc_setup$6 = _sfc_main$6.setup;
_sfc_main$6.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/layout/basic-gutter.vue");
	return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
var basic_gutter_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$6, [["ssrRender", _sfc_ssrRender$2]]);
// src/docs/forms/layout/horizontal-form.vue
var _sfc_main$5 = {
	__name: "horizontal-form",
	__ssrInlineRender: true,
	setup(__props) {
		const form = reactive({
			email: "",
			password: "",
			channel: "email",
			remember: false
		});
		const message = ref("");
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<form${ssrRenderAttrs(_attrs)}><div class="row mb-3"><label for="horizontalEmail" class="col-sm-2 col-form-label">邮箱</label><div class="col-sm-10"><input${ssrRenderAttr("value", form.email)} type="email" class="form-control" id="horizontalEmail" autocomplete="email"></div></div><div class="row mb-3"><label for="horizontalPassword" class="col-sm-2 col-form-label">密码</label><div class="col-sm-10"><input${ssrRenderAttr("value", form.password)} type="password" class="form-control" id="horizontalPassword" autocomplete="current-password"></div></div><fieldset class="row mb-3"><legend class="col-form-label col-sm-2 pt-0">接收方式</legend><div class="col-sm-10"><div class="form-check"><input${ssrIncludeBooleanAttr(ssrLooseEqual(form.channel, "email")) ? " checked" : ""} class="form-check-input" type="radio" name="horizontalChannel" id="horizontalEmailOption" value="email"><label class="form-check-label" for="horizontalEmailOption">邮件</label></div><div class="form-check"><input${ssrIncludeBooleanAttr(ssrLooseEqual(form.channel, "sms")) ? " checked" : ""} class="form-check-input" type="radio" name="horizontalChannel" id="horizontalSms" value="sms"><label class="form-check-label" for="horizontalSms">短信</label></div><div class="form-check disabled"><input${ssrIncludeBooleanAttr(ssrLooseEqual(form.channel, "none")) ? " checked" : ""} class="form-check-input" type="radio" name="horizontalChannel" id="horizontalNone" value="none" disabled><label class="form-check-label" for="horizontalNone">暂不接收（不可用）</label></div></div></fieldset><div class="row mb-3"><div class="col-sm-10 offset-sm-2"><div class="form-check"><input${ssrRenderDynamicModel("checkbox", form.remember, void 0)} class="form-check-input" type="checkbox" id="horizontalRemember"><label class="form-check-label" for="horizontalRemember">记住我</label></div></div></div><div class="row align-items-center"><div class="col-sm-10 offset-sm-2 d-flex flex-wrap align-items-center gap-3"><button type="submit" class="btn btn-primary">登录</button><span class="form-text m-0" role="status">${ssrInterpolate(message.value)}</span></div></div></form>`);
		};
	}
};
var _sfc_setup$5 = _sfc_main$5.setup;
_sfc_main$5.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/layout/horizontal-form.vue");
	return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
// src/docs/forms/layout/label-sizing.vue
var _sfc_main$4 = {};
function _sfc_ssrRender$1(_ctx, _push, _parent, _attrs) {
	_push(`<form${ssrRenderAttrs(_attrs)}><div class="row mb-3"><label for="smallLabelEmail" class="col-sm-2 col-form-label col-form-label-sm">邮箱</label><div class="col-sm-10"><input type="email" class="form-control form-control-sm" id="smallLabelEmail" placeholder="小尺寸标签" autocomplete="email"></div></div><div class="row mb-3"><label for="defaultLabelEmail" class="col-sm-2 col-form-label">邮箱</label><div class="col-sm-10"><input type="email" class="form-control" id="defaultLabelEmail" placeholder="默认尺寸标签" autocomplete="email"></div></div><div class="row"><label for="largeLabelEmail" class="col-sm-2 col-form-label col-form-label-lg">邮箱</label><div class="col-sm-10"><input type="email" class="form-control form-control-lg" id="largeLabelEmail" placeholder="大尺寸标签" autocomplete="email"></div></div></form>`);
}
var _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/layout/label-sizing.vue");
	return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
var label_sizing_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$4, [["ssrRender", _sfc_ssrRender$1]]);
// src/docs/forms/layout/column-sizing.vue
var _sfc_main$3 = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
	_push(`<div${ssrRenderAttrs(mergeProps({ class: "row g-3" }, _attrs))}><div class="col-sm-7"><input type="text" class="form-control" placeholder="城市" aria-label="城市"></div><div class="col-sm"><input type="text" class="form-control" placeholder="省份" aria-label="省份"></div><div class="col-sm"><input type="text" class="form-control" placeholder="邮政编码" aria-label="邮政编码"></div></div>`);
}
var _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/layout/column-sizing.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var column_sizing_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$3, [["ssrRender", _sfc_ssrRender]]);
// src/docs/forms/layout/auto-sizing.vue
var _sfc_main$2 = {
	__name: "auto-sizing",
	__ssrInlineRender: true,
	setup(__props) {
		const message = ref("");
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<form${ssrRenderAttrs(mergeProps({ class: "row gy-2 gx-3 align-items-center" }, _attrs))}><div class="col-auto"><label class="visually-hidden" for="autoName">姓名</label><input type="text" class="form-control" id="autoName" placeholder="李华"></div><div class="col-auto"><label class="visually-hidden" for="autoUsername">用户名</label><div class="input-group"><span class="input-group-text">@</span><input type="text" class="form-control" id="autoUsername" placeholder="用户名"></div></div><div class="col-auto"><label class="visually-hidden" for="autoPreference">偏好</label><select class="form-select" id="autoPreference"><option disabled selected>请选择</option><option value="email">邮件</option><option value="sms">短信</option></select></div><div class="col-auto"><div class="form-check"><input class="form-check-input" type="checkbox" id="autoRemember"><label class="form-check-label" for="autoRemember">记住我</label></div></div><div class="col-auto"><button type="submit" class="btn btn-primary">提交</button></div><output class="col-auto text-success" aria-live="polite">${ssrInterpolate(message.value)}</output></form>`);
		};
	}
};
var _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/layout/auto-sizing.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
// src/docs/forms/layout/inline-form.vue
var _sfc_main$1 = {
	__name: "inline-form",
	__ssrInlineRender: true,
	setup(__props) {
		const message = ref("");
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<form${ssrRenderAttrs(mergeProps({ class: "row row-cols-lg-auto g-3 align-items-center" }, _attrs))}><div class="col-12"><label class="visually-hidden" for="inlineUsername">用户名</label><div class="input-group"><span class="input-group-text">@</span><input type="text" class="form-control" id="inlineUsername" placeholder="用户名"></div></div><div class="col-12"><label class="visually-hidden" for="inlinePreference">偏好</label><select class="form-select" id="inlinePreference"><option disabled selected>请选择</option><option value="email">邮件</option><option value="sms">短信</option></select></div><div class="col-12"><div class="form-check"><input class="form-check-input" type="checkbox" id="inlineRemember"><label class="form-check-label" for="inlineRemember">记住我</label></div></div><div class="col-12"><button type="submit" class="btn btn-primary">提交</button></div><output class="col-12 text-success" aria-live="polite">${ssrInterpolate(message.value)}</output></form>`);
		};
	}
};
var _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/layout/inline-form.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
// src/docs/forms/layout/basic-usage.vue?raw
var basic_usage_default = "<template>\r\n  <form @submit.prevent=\"handleSubmit\">\r\n    <div class=\"mb-3\">\r\n      <label for=\"layoutName\" class=\"form-label\">姓名</label>\r\n      <input v-model=\"form.name\" type=\"text\" class=\"form-control\" id=\"layoutName\" placeholder=\"请输入姓名\" />\r\n    </div>\r\n    <div class=\"mb-3\">\r\n      <label for=\"layoutEmail\" class=\"form-label\">邮箱</label>\r\n      <input v-model=\"form.email\" type=\"email\" class=\"form-control\" id=\"layoutEmail\" placeholder=\"name@example.com\" />\r\n    </div>\r\n    <p class=\"form-text\" role=\"status\">{{ message }}</p>\r\n    <button type=\"submit\" class=\"btn btn-primary\">提交</button>\r\n  </form>\r\n</template>\r\n\r\n<script setup>\r\nimport { reactive, ref } from 'vue';\r\n\r\nconst form = reactive({ name: '', email: '' });\r\nconst message = ref('');\r\n\r\nfunction handleSubmit() {\r\n  message.value = `已提交：${form.name || '未填写姓名'}，${form.email || '未填写邮箱'}`;\r\n}\r\n<\/script>\r\n";
// src/docs/forms/layout/form-grid.vue?raw
var form_grid_default = "<template>\r\n  <form class=\"row g-3\" @submit.prevent=\"handleSubmit\">\r\n    <div class=\"col-md-6\">\r\n      <label for=\"gridFirstName\" class=\"form-label\">名</label>\r\n      <input v-model=\"form.firstName\" type=\"text\" class=\"form-control\" id=\"gridFirstName\" autocomplete=\"given-name\" />\r\n    </div>\r\n    <div class=\"col-md-6\">\r\n      <label for=\"gridLastName\" class=\"form-label\">姓</label>\r\n      <input v-model=\"form.lastName\" type=\"text\" class=\"form-control\" id=\"gridLastName\" autocomplete=\"family-name\" />\r\n    </div>\r\n    <div class=\"col-md-6\">\r\n      <label for=\"gridEmail\" class=\"form-label\">邮箱</label>\r\n      <input v-model=\"form.email\" type=\"email\" class=\"form-control\" id=\"gridEmail\" placeholder=\"name@example.com\" autocomplete=\"email\" />\r\n    </div>\r\n    <div class=\"col-md-4\">\r\n      <label for=\"gridCity\" class=\"form-label\">城市</label>\r\n      <select v-model=\"form.city\" class=\"form-select\" id=\"gridCity\">\r\n        <option value=\"\">请选择城市</option>\r\n        <option value=\"wuhan\">武汉</option>\r\n        <option value=\"shanghai\">上海</option>\r\n        <option value=\"beijing\">北京</option>\r\n      </select>\r\n    </div>\r\n    <div class=\"col-md-2\">\r\n      <label for=\"gridZip\" class=\"form-label\">邮编</label>\r\n      <input v-model=\"form.zip\" type=\"text\" class=\"form-control\" id=\"gridZip\" inputmode=\"numeric\" autocomplete=\"postal-code\" />\r\n    </div>\r\n    <div class=\"col-12\">\r\n      <div class=\"form-check\">\r\n        <input v-model=\"form.agree\" type=\"checkbox\" class=\"form-check-input\" id=\"gridAgree\" />\r\n        <label class=\"form-check-label\" for=\"gridAgree\">同意接收通知</label>\r\n      </div>\r\n    </div>\r\n    <div class=\"col-12 d-flex align-items-center gap-3\">\r\n      <button type=\"submit\" class=\"btn btn-primary\">提交</button>\r\n      <span class=\"form-text m-0\" role=\"status\">{{ message }}</span>\r\n    </div>\r\n  </form>\r\n</template>\r\n\r\n<script setup>\r\nimport { reactive, ref } from 'vue';\r\n\r\nconst form = reactive({\r\n  firstName: '',\r\n  lastName: '',\r\n  email: '',\r\n  city: '',\r\n  zip: '',\r\n  agree: false\r\n});\r\nconst message = ref('');\r\n\r\nfunction handleSubmit() {\r\n  message.value = `已提交：${form.firstName || '未填写名'}，${form.city || '未选择城市'}`;\r\n}\r\n<\/script>\r\n";
// src/docs/forms/layout/basic-gutter.vue?raw
var basic_gutter_default = "<template>\r\n  <div class=\"row g-3\">\r\n    <div class=\"col\">\r\n      <input type=\"text\" class=\"form-control\" placeholder=\"名\" aria-label=\"名\" />\r\n    </div>\r\n    <div class=\"col\">\r\n      <input type=\"text\" class=\"form-control\" placeholder=\"姓\" aria-label=\"姓\" />\r\n    </div>\r\n  </div>\r\n</template>\r\n";
// src/docs/forms/layout/horizontal-form.vue?raw
var horizontal_form_default = "<template>\r\n  <form @submit.prevent=\"handleSubmit\">\r\n    <div class=\"row mb-3\">\r\n      <label for=\"horizontalEmail\" class=\"col-sm-2 col-form-label\">邮箱</label>\r\n      <div class=\"col-sm-10\">\r\n        <input v-model=\"form.email\" type=\"email\" class=\"form-control\" id=\"horizontalEmail\" autocomplete=\"email\" />\r\n      </div>\r\n    </div>\r\n    <div class=\"row mb-3\">\r\n      <label for=\"horizontalPassword\" class=\"col-sm-2 col-form-label\">密码</label>\r\n      <div class=\"col-sm-10\">\r\n        <input v-model=\"form.password\" type=\"password\" class=\"form-control\" id=\"horizontalPassword\" autocomplete=\"current-password\" />\r\n      </div>\r\n    </div>\r\n    <fieldset class=\"row mb-3\">\r\n      <legend class=\"col-form-label col-sm-2 pt-0\">接收方式</legend>\r\n      <div class=\"col-sm-10\">\r\n        <div class=\"form-check\">\r\n          <input v-model=\"form.channel\" class=\"form-check-input\" type=\"radio\" name=\"horizontalChannel\" id=\"horizontalEmailOption\" value=\"email\" />\r\n          <label class=\"form-check-label\" for=\"horizontalEmailOption\">邮件</label>\r\n        </div>\r\n        <div class=\"form-check\">\r\n          <input v-model=\"form.channel\" class=\"form-check-input\" type=\"radio\" name=\"horizontalChannel\" id=\"horizontalSms\" value=\"sms\" />\r\n          <label class=\"form-check-label\" for=\"horizontalSms\">短信</label>\r\n        </div>\r\n        <div class=\"form-check disabled\">\r\n          <input v-model=\"form.channel\" class=\"form-check-input\" type=\"radio\" name=\"horizontalChannel\" id=\"horizontalNone\" value=\"none\" disabled />\r\n          <label class=\"form-check-label\" for=\"horizontalNone\">暂不接收（不可用）</label>\r\n        </div>\r\n      </div>\r\n    </fieldset>\r\n    <div class=\"row mb-3\">\r\n      <div class=\"col-sm-10 offset-sm-2\">\r\n        <div class=\"form-check\">\r\n          <input v-model=\"form.remember\" class=\"form-check-input\" type=\"checkbox\" id=\"horizontalRemember\" />\r\n          <label class=\"form-check-label\" for=\"horizontalRemember\">记住我</label>\r\n        </div>\r\n      </div>\r\n    </div>\r\n    <div class=\"row align-items-center\">\r\n      <div class=\"col-sm-10 offset-sm-2 d-flex flex-wrap align-items-center gap-3\">\r\n        <button type=\"submit\" class=\"btn btn-primary\">登录</button>\r\n        <span class=\"form-text m-0\" role=\"status\">{{ message }}</span>\r\n      </div>\r\n    </div>\r\n  </form>\r\n</template>\r\n\r\n<script setup>\r\nimport { reactive, ref } from 'vue';\r\n\r\nconst form = reactive({ email: '', password: '', channel: 'email', remember: false });\r\nconst message = ref('');\r\n\r\nfunction handleSubmit() {\r\n  message.value = `已提交：${form.email || '未填写邮箱'}`;\r\n}\r\n<\/script>\r\n";
// src/docs/forms/layout/label-sizing.vue?raw
var label_sizing_default = "<template>\r\n  <form>\r\n    <div class=\"row mb-3\">\r\n      <label for=\"smallLabelEmail\" class=\"col-sm-2 col-form-label col-form-label-sm\">邮箱</label>\r\n      <div class=\"col-sm-10\">\r\n        <input type=\"email\" class=\"form-control form-control-sm\" id=\"smallLabelEmail\" placeholder=\"小尺寸标签\" autocomplete=\"email\" />\r\n      </div>\r\n    </div>\r\n    <div class=\"row mb-3\">\r\n      <label for=\"defaultLabelEmail\" class=\"col-sm-2 col-form-label\">邮箱</label>\r\n      <div class=\"col-sm-10\">\r\n        <input type=\"email\" class=\"form-control\" id=\"defaultLabelEmail\" placeholder=\"默认尺寸标签\" autocomplete=\"email\" />\r\n      </div>\r\n    </div>\r\n    <div class=\"row\">\r\n      <label for=\"largeLabelEmail\" class=\"col-sm-2 col-form-label col-form-label-lg\">邮箱</label>\r\n      <div class=\"col-sm-10\">\r\n        <input type=\"email\" class=\"form-control form-control-lg\" id=\"largeLabelEmail\" placeholder=\"大尺寸标签\" autocomplete=\"email\" />\r\n      </div>\r\n    </div>\r\n  </form>\r\n</template>\r\n";
// src/docs/forms/layout/column-sizing.vue?raw
var column_sizing_default = "<template>\r\n  <div class=\"row g-3\">\r\n    <div class=\"col-sm-7\">\r\n      <input type=\"text\" class=\"form-control\" placeholder=\"城市\" aria-label=\"城市\" />\r\n    </div>\r\n    <div class=\"col-sm\">\r\n      <input type=\"text\" class=\"form-control\" placeholder=\"省份\" aria-label=\"省份\" />\r\n    </div>\r\n    <div class=\"col-sm\">\r\n      <input type=\"text\" class=\"form-control\" placeholder=\"邮政编码\" aria-label=\"邮政编码\" />\r\n    </div>\r\n  </div>\r\n</template>\r\n";
// src/docs/forms/layout/auto-sizing.vue?raw
var auto_sizing_default = "<template>\r\n  <form class=\"row gy-2 gx-3 align-items-center\" @submit.prevent=\"handleSubmit\">\r\n    <div class=\"col-auto\">\r\n      <label class=\"visually-hidden\" for=\"autoName\">姓名</label>\r\n      <input type=\"text\" class=\"form-control\" id=\"autoName\" placeholder=\"李华\" />\r\n    </div>\r\n    <div class=\"col-auto\">\r\n      <label class=\"visually-hidden\" for=\"autoUsername\">用户名</label>\r\n      <div class=\"input-group\">\r\n        <span class=\"input-group-text\">@</span>\r\n        <input type=\"text\" class=\"form-control\" id=\"autoUsername\" placeholder=\"用户名\" />\r\n      </div>\r\n    </div>\r\n    <div class=\"col-auto\">\r\n      <label class=\"visually-hidden\" for=\"autoPreference\">偏好</label>\r\n      <select class=\"form-select\" id=\"autoPreference\">\r\n        <option disabled selected>请选择</option>\r\n        <option value=\"email\">邮件</option>\r\n        <option value=\"sms\">短信</option>\r\n      </select>\r\n    </div>\r\n    <div class=\"col-auto\">\r\n      <div class=\"form-check\">\r\n        <input class=\"form-check-input\" type=\"checkbox\" id=\"autoRemember\" />\r\n        <label class=\"form-check-label\" for=\"autoRemember\">记住我</label>\r\n      </div>\r\n    </div>\r\n    <div class=\"col-auto\">\r\n      <button type=\"submit\" class=\"btn btn-primary\">提交</button>\r\n    </div>\r\n    <output class=\"col-auto text-success\" aria-live=\"polite\">{{ message }}</output>\r\n  </form>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst message = ref('');\r\n\r\nfunction handleSubmit() {\r\n  message.value = '已提交';\r\n}\r\n<\/script>\r\n";
// src/docs/forms/layout/inline-form.vue?raw
var inline_form_default = "<template>\r\n  <form class=\"row row-cols-lg-auto g-3 align-items-center\" @submit.prevent=\"handleSubmit\">\r\n    <div class=\"col-12\">\r\n      <label class=\"visually-hidden\" for=\"inlineUsername\">用户名</label>\r\n      <div class=\"input-group\">\r\n        <span class=\"input-group-text\">@</span>\r\n        <input type=\"text\" class=\"form-control\" id=\"inlineUsername\" placeholder=\"用户名\" />\r\n      </div>\r\n    </div>\r\n    <div class=\"col-12\">\r\n      <label class=\"visually-hidden\" for=\"inlinePreference\">偏好</label>\r\n      <select class=\"form-select\" id=\"inlinePreference\">\r\n        <option disabled selected>请选择</option>\r\n        <option value=\"email\">邮件</option>\r\n        <option value=\"sms\">短信</option>\r\n      </select>\r\n    </div>\r\n    <div class=\"col-12\">\r\n      <div class=\"form-check\">\r\n        <input class=\"form-check-input\" type=\"checkbox\" id=\"inlineRemember\" />\r\n        <label class=\"form-check-label\" for=\"inlineRemember\">记住我</label>\r\n      </div>\r\n    </div>\r\n    <div class=\"col-12\">\r\n      <button type=\"submit\" class=\"btn btn-primary\">提交</button>\r\n    </div>\r\n    <output class=\"col-12 text-success\" aria-live=\"polite\">{{ message }}</output>\r\n  </form>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst message = ref('');\r\n\r\nfunction handleSubmit() {\r\n  message.value = '已提交';\r\n}\r\n<\/script>\r\n";
// src/docs/forms/layout/index.vue
var title = "表单布局";
var description = "使用 Bootstrap 5.3 的表单样式和网格系统，创建堆叠、水平、行内和响应式的表单布局。";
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
			_push(`<!--[--><article class="docs-content"><h1>${ssrInterpolate(title)}</h1><p class="lead">${ssrInterpolate(description)}</p><div class="docs-callout docs-callout-info"> 表单布局基于 <a href="https://bootstrap-zh.cn/docs/5.3/forms/layout/">Bootstrap 表单布局</a> 和 <a href="https://bootstrap-zh.cn/docs/5.3/layout/grid/">Bootstrap 网格工具</a> 做了一些 Vue 示例，不依赖 Vue 组件或 JavaScript。 </div><h2 id="basic-usage">基础用法<a class="anchor-link" href="#basic-usage" aria-label="基础用法"></a></h2><p> 表单字段应放在 <code>&lt;form&gt;</code> 元素中。Bootstrap 为大多数表单控件设置了 <code>display: block</code> 和 <code>width: 100%</code>，因此字段默认垂直排列。使用 <code>.form-label</code> 和 <code>.form-control</code> 创建标签和输入框；用 <code>.mb-3</code> 等外边距工具类分隔字段组，并在整个表单中保持一致的下边距。表单中的按钮应显式设置 <code>type</code>，避免误触发表单提交。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$8, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$9, { code: unref(basic_usage_default) }, null, _parent));
			_push(`<h2 id="form-grid">表单网格<a class="anchor-link" href="#form-grid" aria-label="表单网格"></a></h2><p> 在表单上使用 <code>.row</code>，在字段上使用 <code>.col-*</code> 类控制列宽。下面的示例在 <code>md</code> 及以上断点并排显示部分字段，在较窄的视口中自动换行；跨越整个宽度的控件可使用 <code>.col-12</code>。网格布局需要启用 Bootstrap 的 <code>\$enable-grid-classes</code>（默认启用）。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$7, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$9, { code: unref(form_grid_default) }, null, _parent));
			_push(`<h2 id="gutters">行间距与列间距<a class="anchor-link" href="#gutters" aria-label="行间距与列间距"></a></h2><p> 在 <code>.row</code> 上添加 <code>.g-3</code> 可同时设置横向和纵向间距；<code>.gx-*</code> 单独控制列间距，<code>.gy-*</code> 单独控制行间距。表单网格示例中的 <code>g-3</code> 让各字段在横向和纵向都保持适当间隔。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(basic_gutter_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$9, { code: unref(basic_gutter_default) }, null, _parent));
			_push(`<h2 id="horizontal-form">水平表单<a class="anchor-link" href="#horizontal-form" aria-label="水平表单"></a></h2><p> 为字段组添加 <code>.row</code>，并用 <code>.col-sm-*</code> 控制标签和控件的宽度。给标签添加 <code>.col-form-label</code> 可使其与控件垂直居中。对于单选框组，使用 <code>&lt;fieldset&gt;</code> 和 <code>&lt;legend&gt;</code>，并为图例添加 <code>.pt-0</code> 去除顶部内边距。复选框和按钮可使用 <code>.offset-sm-*</code> 与控件列对齐；在 <code>sm</code> 断点以下，标签与控件恢复堆叠排列。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$5, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$9, { code: unref(horizontal_form_default) }, null, _parent));
			_push(`<h3 id="label-sizing">水平表单标签尺寸<a class="anchor-link" href="#label-sizing" aria-label="水平表单标签尺寸"></a></h3><p> 将 <code>.col-form-label-sm</code> 或 <code>.col-form-label-lg</code> 与 <code>.form-control-sm</code> 或 <code>.form-control-lg</code> 搭配使用，使标签和输入框保持相同尺寸。对于图例，也同样应使用相应的标签尺寸类。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(label_sizing_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$9, { code: unref(label_sizing_default) }, null, _parent));
			_push(`<h2 id="column-sizing">列尺寸<a class="anchor-link" href="#column-sizing" aria-label="列尺寸"></a></h2><p> 不指定宽度的 <code>.col</code> 或 <code>.col-*</code> 会等分剩余空间。示例中的 <code>.col-sm-7</code> 占据更多宽度，另外两列等分其余空间；在 <code>sm</code> 断点以下则自动换行。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(column_sizing_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$9, { code: unref(column_sizing_default) }, null, _parent));
			_push(`<h2 id="auto-sizing">自适应尺寸<a class="anchor-link" href="#auto-sizing" aria-label="自适应尺寸"></a></h2><p> 使用 <code>.col-auto</code> 让每列按内容宽度自适应，再配合 <code>.align-items-center</code> 垂直居中。可以使用 <code>.visually-hidden</code> 提供屏幕阅读器可读的标签；表单控件较多时可改为指定断点的列宽，例如 <code>.col-sm-3</code> 搭配 <code>.col-auto</code>。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$2, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$9, { code: unref(auto_sizing_default) }, null, _parent));
			_push(`<h2 id="inline-form">行内表单<a class="anchor-link" href="#inline-form" aria-label="行内表单"></a></h2><p> 在表单上添加 <code>.row-cols-lg-auto</code>，让字段仅在 <code>lg</code> 及以上视口保持行内排列，并使用 <code>.col-12</code> 在较窄的视口中堆叠字段。添加 <code>.g-3</code> 设置间距，<code>.align-items-center</code> 使复选框和按钮与输入框垂直对齐。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$9, { code: unref(inline_form_default) }, null, _parent));
			_push(ssrRenderComponent(_sfc_main$10, null, null, _parent));
			_push(`</article><nav${ssrRenderAttrs(mergeProps({
				class: "docs-toc",
				"aria-label": "本页目录"
			}, ssrGetDirectiveProps(_ctx, _directive_scrollspy)))}><ul><li><a href="#basic-usage">基础用法</a></li><li><a href="#form-grid">表单网格</a></li><li><a href="#gutters">行间距与列间距</a></li><li><a href="#horizontal-form">水平表单</a><ul><li><a href="#label-sizing">水平表单标签尺寸</a></li></ul></li><li><a href="#column-sizing">列尺寸</a></li><li><a href="#auto-sizing">自适应尺寸</a></li><li><a href="#inline-form">行内表单</a></li></ul></nav><!--]-->`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/layout/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export { _sfc_main as default };
