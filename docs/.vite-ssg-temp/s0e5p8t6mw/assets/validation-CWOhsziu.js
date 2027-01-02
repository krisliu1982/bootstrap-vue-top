import { createVNode, mergeProps, ref, resolveComponent, resolveDirective, unref, useId, useSSRContext, withCtx } from "vue";
import { ssrGetDirectiveProps, ssrIncludeBooleanAttr, ssrInterpolate, ssrLooseContain, ssrLooseEqual, ssrRenderAttr, ssrRenderAttrs, ssrRenderClass, ssrRenderComponent, ssrRenderDynamicModel, ssrRenderList } from "vue/server-renderer";
import { z } from "zod";
import { n as _sfc_main$4, t as _sfc_main$5 } from "./DocsPager-BIdC0rtp.js";
import { useSeoMeta } from "@unhead/vue";
import { u as data_default } from "../main.mjs";
// src/docs/forms/validation/basic-usage.vue
var _sfc_main$3 = {
	__name: "basic-usage",
	__ssrInlineRender: true,
	setup(__props) {
		const data = ref({
			mobile: "",
			verification: ""
		});
		const errors = ref({});
		z.object({
			mobile: z.string().min(1, "Mobile 必填").regex(/^1[3-9]\d{9}$/, "请输入正确的Mobile"),
			verification: z.string().min(1, "Verification必填")
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<form${ssrRenderAttrs(mergeProps({ class: "col-md-6" }, _attrs))}><div class="row mb-3"><label for="validate-mobile" class="col-md-3 col-form-label">手机号 <strong class="text-danger">*</strong></label><div class="col-md-9"><input type="tel" id="validate-mobile"${ssrRenderAttr("value", data.value.mobile)} class="${ssrRenderClass([{ "is-invalid": errors.value.mobile }, "form-control"])}"><div class="invalid-feedback">${ssrInterpolate(errors.value.mobile)}</div></div></div><div class="row mb-3"><label for="validate-verification" class="col-md-3 col-form-label">验证码 <strong class="text-danger">*</strong></label><div class="col-md-9"><div class="input-group has-validation"><input type="text" class="${ssrRenderClass([{ "is-invalid": errors.value.verification }, "form-control"])}" id="validate-verification"${ssrRenderAttr("value", data.value.verification)}><button class="btn btn-outline-primary" type="button">发送验证码</button><div class="invalid-feedback">${ssrInterpolate(errors.value.verification)}</div></div></div></div><div class="row mb-3"><div class="col-md-9 offset-md-3"><button type="submit" class="btn btn-primary">登录</button></div></div></form>`);
		};
	}
};
var _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/validation/basic-usage.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
// src/docs/forms/validation/cross-field.vue
var _sfc_main$2 = {
	__name: "cross-field",
	__ssrInlineRender: true,
	setup(__props) {
		const data = ref({
			password: "",
			confirmPassword: ""
		});
		const errors = ref({});
		z.object({
			password: z.string().min(1, "密码必填").min(6, "密码至少 6 位"),
			confirmPassword: z.string().min(1, "请再次输入密码")
		}).refine((data) => data.password === data.confirmPassword, {
			message: "两次输入的密码不一致",
			path: ["confirmPassword"]
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<form${ssrRenderAttrs(mergeProps({ class: "col-md-6" }, _attrs))}><div class="row mb-3"><label for="validate-password" class="col-md-3 col-form-label">密码 <strong class="text-danger">*</strong></label><div class="col-md-9"><input type="password" id="validate-password"${ssrRenderAttr("value", data.value.password)} class="${ssrRenderClass([{ "is-invalid": errors.value.password }, "form-control"])}"><div class="invalid-feedback">${ssrInterpolate(errors.value.password)}</div></div></div><div class="row mb-3"><label for="validate-confirm-password" class="col-md-3 col-form-label">确认密码 <strong class="text-danger">*</strong></label><div class="col-md-9"><input type="password" id="validate-confirm-password"${ssrRenderAttr("value", data.value.confirmPassword)} class="${ssrRenderClass([{ "is-invalid": errors.value.confirmPassword }, "form-control"])}"><div class="invalid-feedback">${ssrInterpolate(errors.value.confirmPassword)}</div></div></div><div class="row mb-3"><div class="col-md-9 offset-md-3"><button type="submit" class="btn btn-primary">提交</button></div></div></form>`);
		};
	}
};
var _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/validation/cross-field.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
// src/docs/forms/validation/complex-form.vue
var _sfc_main$1 = {
	__name: "complex-form",
	__ssrInlineRender: true,
	setup(__props) {
		const dataCreate = () => ({
			email: "",
			password: "",
			details: [
				{
					keyId: useId(),
					name: "",
					number: null,
					remark: ""
				},
				{
					keyId: useId(),
					name: "",
					number: null,
					remark: ""
				},
				{
					keyId: useId(),
					name: "",
					number: null,
					remark: ""
				}
			],
			select: "",
			radio: "",
			checkboxs: [],
			checkbox: false,
			files: []
		});
		const data = ref(dataCreate());
		const errors = ref({});
		const detailSchema = z.object({
			name: z.string().trim().min(1, "Name必填"),
			number: z.number({ error: "Number必填" }).min(1, "Number最小为1").max(10, "Number最大为10"),
			remark: z.string()
		});
		const schema = z.object({
			email: z.email("Email格式不正确"),
			password: z.string().min(1, "Password必填"),
			details: z.array(detailSchema).min(1, "Details至少需要一个"),
			select: z.string().min(1, "Select必选"),
			radio: z.string().min(1, "Radio必选"),
			checkboxs: z.array(z.string()).min(1, "Checkboxs必选"),
			checkbox: z.literal(true, "Checkbox必选"),
			files: z.array(z.object({
				url: z.string(),
				name: z.string(),
				size: z.number()
			})).min(1, "文件必选")
		});
		function validate(data, schema, path = []) {
			const result = schema.safeParse(data);
			const validationErrors = {};
			if (!result.success) {
				const prefix = path.map(String);
				for (const issue of result.error.issues) {
					const issuePath = issue.path.map(String);
					if (!prefix.every((segment, index) => issuePath[index] === segment)) continue;
					const field = issuePath.join(".");
					if (field && !validationErrors[field]) validationErrors[field] = issue.message;
				}
			}
			return validationErrors;
		}
		function validateField(fieldName) {
			const path = Array.isArray(fieldName) ? fieldName : [fieldName];
			const nextErrors = validate(data.value, schema, path);
			const key = path.join(".");
			for (const errorPath of Object.keys(errors.value)) if (errorPath === key || errorPath.startsWith(`${key}.`)) errors.value[errorPath] = "";
			for (const [errorPath, message] of Object.entries(nextErrors)) errors.value[errorPath] = message;
		}
		function handleFileChange(fileEl) {
			const file = fileEl.files[0];
			if (!file) return;
			data.value.files.push({
				url: "http://xxx.com/xxx",
				name: file.name,
				size: file.size
			});
			fileEl.value = "";
			validateField("files");
		}
		function handleFileRemove(index) {
			data.value.files.splice(index, 1);
			validateField("files");
		}
		function handleFilePreview(index) {
			console.log(index);
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BvFileUploader = resolveComponent("BvFileUploader");
			_push(`<form${ssrRenderAttrs(_attrs)}><div class="row mb-3"><label for="validate-email" class="col-md-2 col-form-label"> Email <strong class="text-danger">*</strong></label><div class="col-md-10"><input type="email" id="validate-email"${ssrRenderAttr("value", data.value.email)} class="${ssrRenderClass([{ "is-invalid": errors.value.email }, "form-control"])}"><div class="invalid-feedback">${ssrInterpolate(errors.value.email)}</div></div></div><div class="row mb-3"><label for="validate-password" class="col-md-2 col-form-label"> Password <strong class="text-danger">*</strong></label><div class="col-md-10"><input type="password" id="validate-password"${ssrRenderAttr("value", data.value.password)} class="${ssrRenderClass([{ "is-invalid": errors.value.password }, "form-control"])}"><div class="invalid-feedback">${ssrInterpolate(errors.value.password)}</div></div></div><div class="mb-3"><label class="col-form-label"> Details <strong class="text-danger">*</strong></label><div class="${ssrRenderClass([{ "is-invalid": errors.value.details }, "table-responsive"])}"><table class="table table-bordered border-primary"><thead><tr><th scope="col">#</th><th scope="col">Name <strong class="text-danger">*</strong></th><th scope="col">Number <strong class="text-danger">*</strong></th><th scope="col">Remark</th></tr></thead><tbody><!--[-->`);
			ssrRenderList(data.value.details, (item, index) => {
				_push(`<tr><td>${ssrInterpolate(index + 1)}</td><td><input type="text"${ssrRenderAttr("value", item.name)} class="${ssrRenderClass([{ "is-invalid": errors.value[`details.${index}.name`] }, "form-control"])}"><div class="invalid-feedback">${ssrInterpolate(errors.value[`details.${index}.name`])}</div></td><td><input type="number"${ssrRenderAttr("value", item.number)} class="${ssrRenderClass([{ "is-invalid": errors.value[`details.${index}.number`] }, "form-control"])}"><div class="invalid-feedback">${ssrInterpolate(errors.value[`details.${index}.number`])}</div></td><td><input type="text" class="form-control"${ssrRenderAttr("value", item.remark)}></td></tr>`);
			});
			_push(`<!--]--></tbody></table></div><div class="invalid-feedback">${ssrInterpolate(errors.value.details)}</div></div><div class="row mb-3"><label for="validate-select" class="col-md-2 col-form-label"> Select <strong class="text-danger">*</strong></label><div class="col-md-10"><select id="validate-select" class="${ssrRenderClass([{ "is-invalid": errors.value.select }, "form-select"])}"><option value=""${ssrIncludeBooleanAttr(Array.isArray(data.value.select) ? ssrLooseContain(data.value.select, "") : ssrLooseEqual(data.value.select, "")) ? " selected" : ""}>Please choose</option><option value="One"${ssrIncludeBooleanAttr(Array.isArray(data.value.select) ? ssrLooseContain(data.value.select, "One") : ssrLooseEqual(data.value.select, "One")) ? " selected" : ""}>One</option><option value="Two"${ssrIncludeBooleanAttr(Array.isArray(data.value.select) ? ssrLooseContain(data.value.select, "Two") : ssrLooseEqual(data.value.select, "Two")) ? " selected" : ""}>Two</option><option value="Three"${ssrIncludeBooleanAttr(Array.isArray(data.value.select) ? ssrLooseContain(data.value.select, "Three") : ssrLooseEqual(data.value.select, "Three")) ? " selected" : ""}>Three</option></select><div class="invalid-feedback">${ssrInterpolate(errors.value.select)}</div></div></div><div class="row mb-3"><label class="col-md-2 col-form-label"> Radios <strong class="text-danger">*</strong></label><div class="col-md-10"><div class="${ssrRenderClass({ "is-invalid": errors.value.checkboxs })}"><div class="form-check"><input class="form-check-input" type="radio" id="validate-radio-1" value="option1"${ssrIncludeBooleanAttr(ssrLooseEqual(data.value.radio, "option1")) ? " checked" : ""}><label class="form-check-label" for="validate-radio-1"> First radio </label></div><div class="form-check"><input class="form-check-input" type="radio" id="validate-radio-2" value="option2"${ssrIncludeBooleanAttr(ssrLooseEqual(data.value.radio, "option2")) ? " checked" : ""}><label class="form-check-label" for="validate-radio-2"> Second radio </label></div></div><div class="invalid-feedback">${ssrInterpolate(errors.value.radio)}</div></div></div><div class="row mb-3"><label class="col-md-2 col-form-label"> Checkboxs <strong class="text-danger">*</strong></label><div class="col-md-10"><div class="${ssrRenderClass({ "is-invalid": errors.value.checkboxs })}"><div class="form-check"><input class="form-check-input" type="checkbox" id="validate-checkbox-1" value="option1"${ssrRenderDynamicModel("checkbox", data.value.checkboxs, "option1")}><label class="form-check-label" for="validate-checkbox-1"> First checkbox </label></div><div class="form-check"><input class="form-check-input" type="checkbox" id="validate-checkbox-2" value="option2"${ssrRenderDynamicModel("checkbox", data.value.checkboxs, "option2")}><label class="form-check-label" for="validate-checkbox-2"> Second checkbox </label></div></div><div class="invalid-feedback">${ssrInterpolate(errors.value.checkboxs)}</div></div></div><div class="row mb-3"><label class="col-md-2 col-form-label">File upload <strong class="text-danger">*</strong></label><div class="col-md-10"><div class="${ssrRenderClass({ "is-invalid": errors.value.checkboxs })}">`);
			_push(ssrRenderComponent(_component_BvFileUploader, {
				"file-list": data.value.files,
				onFileChange: handleFileChange,
				onFileRemove: handleFileRemove,
				onFilePreview: handleFilePreview
			}, {
				trigger: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<button type="button" class="btn btn-outline-primary"${_scopeId}>Click to upload</button>`);
					else return [createVNode("button", {
						type: "button",
						class: "btn btn-outline-primary"
					}, "Click to upload")];
				}),
				tip: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<div class="form-text"${_scopeId}>Please upload a file smaller than 2MB.</div>`);
					else return [createVNode("div", { class: "form-text" }, "Please upload a file smaller than 2MB.")];
				}),
				_: 1
			}, _parent));
			_push(`</div><div class="invalid-feedback">${ssrInterpolate(errors.value.files)}</div></div></div><div class="row mb-3"><div class="col-md-10 offset-md-2"><div class="${ssrRenderClass([{ "is-invalid": errors.value.checkbox }, "form-check"])}"><input class="form-check-input" type="checkbox" id="invalidCheck2"${ssrRenderDynamicModel("checkbox", data.value.checkbox, void 0)}><label class="form-check-label" for="invalidCheck2"> Agree to terms and conditions </label></div><div class="invalid-feedback">${ssrInterpolate(errors.value.checkbox)}</div></div></div><div class="row mb-3"><div class="col-md-10 offset-md-2"><div class="hstack gap-3 flex-wrap"><button type="submit" class="btn btn-primary">Create</button><button type="button" class="btn btn-secondary">Reset</button></div></div></div></form>`);
		};
	}
};
var _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/validation/complex-form.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
// src/docs/forms/validation/basic-usage.vue?raw
var basic_usage_default = "<template>\r\n  <form class=\"col-md-6\" @submit.prevent=\"submitForm\">\r\n    <div class=\"row mb-3\">\r\n      <label for=\"validate-mobile\" class=\"col-md-3 col-form-label\">手机号 <strong class=\"text-danger\">*</strong></label>\r\n      <div class=\"col-md-9\">\r\n        <input\r\n          type=\"tel\"\r\n          class=\"form-control\"\r\n          id=\"validate-mobile\"\r\n          v-model=\"data.mobile\"\r\n          :class=\"{ 'is-invalid': errors.mobile }\"\r\n          @change=\"validateField('mobile')\"\r\n        />\r\n        <div class=\"invalid-feedback\">\r\n          {{ errors.mobile }}\r\n        </div>\r\n      </div>\r\n    </div>\r\n    <div class=\"row mb-3\">\r\n      <label for=\"validate-verification\" class=\"col-md-3 col-form-label\">验证码 <strong class=\"text-danger\">*</strong></label>\r\n      <div class=\"col-md-9\">\r\n        <div class=\"input-group has-validation\">\r\n          <input\r\n            type=\"text\"\r\n            class=\"form-control\"\r\n            :class=\"{ 'is-invalid': errors.verification }\"\r\n            id=\"validate-verification\"\r\n            v-model=\"data.verification\"\r\n            @change=\"validateField('verification')\"\r\n          />\r\n          <button class=\"btn btn-outline-primary\" type=\"button\" @click=\"validateField('mobile')\">发送验证码</button>\r\n          <div class=\"invalid-feedback\">\r\n            {{ errors.verification }}\r\n          </div>\r\n        </div>\r\n      </div>\r\n    </div>\r\n    <div class=\"row mb-3\">\r\n      <div class=\"col-md-9 offset-md-3\">\r\n        <button type=\"submit\" class=\"btn btn-primary\">登录</button>\r\n      </div>\r\n    </div>\r\n  </form>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\nimport { z } from 'zod';\r\n\r\nconst data = ref({\r\n  mobile: '',\r\n  verification: ''\r\n});\r\nconst errors = ref({});\r\n\r\nconst schema = z.object({\r\n  mobile: z\r\n    .string()\r\n    .min(1, 'Mobile 必填')\r\n    .regex(/^1[3-9]\\d{9}$/, '请输入正确的Mobile'),\r\n  verification: z.string().min(1, 'Verification必填')\r\n});\r\n\r\nfunction validate(data, schema, path = []) {\r\n  const result = schema.safeParse(data);\r\n  const validationErrors = {};\r\n  if (!result.success) {\r\n    const prefix = path.map(String);\r\n    for (const issue of result.error.issues) {\r\n      const issuePath = issue.path.map(String);\r\n      if (!prefix.every((segment, index) => issuePath[index] === segment)) continue;\r\n      const field = issuePath.join('.');\r\n      if (field && !validationErrors[field]) {\r\n        validationErrors[field] = issue.message;\r\n      }\r\n    }\r\n  }\r\n  return validationErrors;\r\n}\r\n\r\nfunction submitForm() {\r\n  errors.value = validate(data.value, schema);\r\n}\r\n\r\nfunction validateField(fieldName) {\r\n  const path = Array.isArray(fieldName) ? fieldName : [fieldName];\r\n  const nextErrors = validate(data.value, schema, path);\r\n  const key = path.join('.');\r\n\r\n  // 清空该字段及其子路径的旧错误\r\n  for (const errorPath of Object.keys(errors.value)) {\r\n    if (errorPath === key || errorPath.startsWith(`${key}.`)) {\r\n      errors.value[errorPath] = '';\r\n    }\r\n  }\r\n  // 写入新错误，保留完整路径\r\n  for (const [errorPath, message] of Object.entries(nextErrors)) {\r\n    errors.value[errorPath] = message;\r\n  }\r\n}\r\n<\/script>\r\n";
// src/docs/forms/validation/cross-field.vue?raw
var cross_field_default = "<template>\r\n  <form class=\"col-md-6\" @submit.prevent=\"submitForm\">\r\n    <div class=\"row mb-3\">\r\n      <label for=\"validate-password\" class=\"col-md-3 col-form-label\">密码 <strong class=\"text-danger\">*</strong></label>\r\n      <div class=\"col-md-9\">\r\n        <input\r\n          type=\"password\"\r\n          class=\"form-control\"\r\n          id=\"validate-password\"\r\n          v-model=\"data.password\"\r\n          :class=\"{ 'is-invalid': errors.password }\"\r\n          @change=\"handlePasswordChange\"\r\n        />\r\n        <div class=\"invalid-feedback\">\r\n          {{ errors.password }}\r\n        </div>\r\n      </div>\r\n    </div>\r\n    <div class=\"row mb-3\">\r\n      <label for=\"validate-confirm-password\" class=\"col-md-3 col-form-label\">确认密码 <strong class=\"text-danger\">*</strong></label>\r\n      <div class=\"col-md-9\">\r\n        <input\r\n          type=\"password\"\r\n          class=\"form-control\"\r\n          id=\"validate-confirm-password\"\r\n          v-model=\"data.confirmPassword\"\r\n          :class=\"{ 'is-invalid': errors.confirmPassword }\"\r\n          @change=\"validateField('confirmPassword')\"\r\n        />\r\n        <div class=\"invalid-feedback\">\r\n          {{ errors.confirmPassword }}\r\n        </div>\r\n      </div>\r\n    </div>\r\n    <div class=\"row mb-3\">\r\n      <div class=\"col-md-9 offset-md-3\">\r\n        <button type=\"submit\" class=\"btn btn-primary\">提交</button>\r\n      </div>\r\n    </div>\r\n  </form>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\nimport { z } from 'zod';\r\n\r\nconst data = ref({\r\n  password: '',\r\n  confirmPassword: ''\r\n});\r\nconst errors = ref({});\r\n\r\nconst schema = z\r\n  .object({\r\n    password: z.string().min(1, '密码必填').min(6, '密码至少 6 位'),\r\n    confirmPassword: z.string().min(1, '请再次输入密码')\r\n  })\r\n  .refine((data) => data.password === data.confirmPassword, {\r\n    message: '两次输入的密码不一致',\r\n    path: ['confirmPassword']\r\n  });\r\n\r\nfunction validate(data, schema, path = []) {\r\n  const result = schema.safeParse(data);\r\n  const validationErrors = {};\r\n  if (!result.success) {\r\n    const prefix = path.map(String);\r\n    for (const issue of result.error.issues) {\r\n      const issuePath = issue.path.map(String);\r\n      if (!prefix.every((segment, index) => issuePath[index] === segment)) continue;\r\n      const field = issuePath.join('.');\r\n      if (field && !validationErrors[field]) {\r\n        validationErrors[field] = issue.message;\r\n      }\r\n    }\r\n  }\r\n  return validationErrors;\r\n}\r\n\r\nfunction submitForm() {\r\n  errors.value = validate(data.value, schema);\r\n}\r\n\r\nfunction validateField(fieldName) {\r\n  const path = Array.isArray(fieldName) ? fieldName : [fieldName];\r\n  const nextErrors = validate(data.value, schema, path);\r\n  const key = path.join('.');\r\n\r\n  // 清空该字段及其子路径的旧错误\r\n  for (const errorPath of Object.keys(errors.value)) {\r\n    if (errorPath === key || errorPath.startsWith(`${key}.`)) {\r\n      errors.value[errorPath] = '';\r\n    }\r\n  }\r\n  // 写入新错误，保留完整路径\r\n  for (const [errorPath, message] of Object.entries(nextErrors)) {\r\n    errors.value[errorPath] = message;\r\n  }\r\n}\r\n\r\nfunction handlePasswordChange() {\r\n  validateField('password');\r\n  // 确认密码为空且尚未校验时，不提前提示必填；已填写或已有错误时联动更新\r\n  if (data.value.confirmPassword || errors.value.confirmPassword) {\r\n    validateField('confirmPassword');\r\n  }\r\n}\r\n<\/script>\r\n";
// src/docs/forms/validation/complex-form.vue?raw
var complex_form_default = "<template>\r\n  <form @submit.prevent=\"submitForm\">\r\n    <div class=\"row mb-3\">\r\n      <label for=\"validate-email\" class=\"col-md-2 col-form-label\"> Email <strong class=\"text-danger\">*</strong> </label>\r\n      <div class=\"col-md-10\">\r\n        <input\r\n          type=\"email\"\r\n          class=\"form-control\"\r\n          id=\"validate-email\"\r\n          v-model=\"data.email\"\r\n          :class=\"{ 'is-invalid': errors.email }\"\r\n          @change=\"validateField('email')\"\r\n        />\r\n        <div class=\"invalid-feedback\">\r\n          {{ errors.email }}\r\n        </div>\r\n      </div>\r\n    </div>\r\n    <div class=\"row mb-3\">\r\n      <label for=\"validate-password\" class=\"col-md-2 col-form-label\"> Password <strong class=\"text-danger\">*</strong> </label>\r\n      <div class=\"col-md-10\">\r\n        <input\r\n          type=\"password\"\r\n          class=\"form-control\"\r\n          id=\"validate-password\"\r\n          v-model=\"data.password\"\r\n          :class=\"{ 'is-invalid': errors.password }\"\r\n          @change=\"validateField('password')\"\r\n        />\r\n        <div class=\"invalid-feedback\">\r\n          {{ errors.password }}\r\n        </div>\r\n      </div>\r\n    </div>\r\n    <div class=\"mb-3\">\r\n      <label class=\"col-form-label\"> Details <strong class=\"text-danger\">*</strong> </label>\r\n      <div class=\"table-responsive\" :class=\"{ 'is-invalid': errors.details }\">\r\n        <table class=\"table table-bordered border-primary\">\r\n          <thead>\r\n            <tr>\r\n              <th scope=\"col\">#</th>\r\n              <th scope=\"col\">Name <strong class=\"text-danger\">*</strong></th>\r\n              <th scope=\"col\">Number <strong class=\"text-danger\">*</strong></th>\r\n              <th scope=\"col\">Remark</th>\r\n            </tr>\r\n          </thead>\r\n          <tbody>\r\n            <tr v-for=\"(item, index) in data.details\" :key=\"item.keyId\">\r\n              <td>{{ index + 1 }}</td>\r\n              <td>\r\n                <input\r\n                  type=\"text\"\r\n                  class=\"form-control\"\r\n                  v-model=\"item.name\"\r\n                  :class=\"{ 'is-invalid': errors[`details.${index}.name`] }\"\r\n                  @change=\"validateField(['details', index, 'name'])\"\r\n                />\r\n                <div class=\"invalid-feedback\">\r\n                  {{ errors[`details.${index}.name`] }}\r\n                </div>\r\n              </td>\r\n              <td>\r\n                <input\r\n                  type=\"number\"\r\n                  class=\"form-control\"\r\n                  v-model=\"item.number\"\r\n                  :class=\"{\r\n                    'is-invalid': errors[`details.${index}.number`]\r\n                  }\"\r\n                  @change=\"validateField(['details', index, 'number'])\"\r\n                />\r\n                <div class=\"invalid-feedback\">\r\n                  {{ errors[`details.${index}.number`] }}\r\n                </div>\r\n              </td>\r\n              <td>\r\n                <input type=\"text\" class=\"form-control\" v-model=\"item.remark\" />\r\n              </td>\r\n            </tr>\r\n          </tbody>\r\n        </table>\r\n      </div>\r\n      <div class=\"invalid-feedback\">{{ errors.details }}</div>\r\n    </div>\r\n    <div class=\"row mb-3\">\r\n      <label for=\"validate-select\" class=\"col-md-2 col-form-label\"> Select <strong class=\"text-danger\">*</strong> </label>\r\n      <div class=\"col-md-10\">\r\n        <select class=\"form-select\" id=\"validate-select\" v-model=\"data.select\" :class=\"{ 'is-invalid': errors.select }\" @change=\"validateField('select')\">\r\n          <option value=\"\">Please choose</option>\r\n          <option value=\"One\">One</option>\r\n          <option value=\"Two\">Two</option>\r\n          <option value=\"Three\">Three</option>\r\n        </select>\r\n        <div class=\"invalid-feedback\">{{ errors.select }}</div>\r\n      </div>\r\n    </div>\r\n    <div class=\"row mb-3\">\r\n      <label class=\"col-md-2 col-form-label\"> Radios <strong class=\"text-danger\">*</strong> </label>\r\n      <div class=\"col-md-10\">\r\n        <div :class=\"{ 'is-invalid': errors.checkboxs }\">\r\n          <div class=\"form-check\">\r\n            <input class=\"form-check-input\" type=\"radio\" id=\"validate-radio-1\" value=\"option1\" v-model=\"data.radio\" @change=\"validateField('radio')\" />\r\n            <label class=\"form-check-label\" for=\"validate-radio-1\"> First radio </label>\r\n          </div>\r\n          <div class=\"form-check\">\r\n            <input class=\"form-check-input\" type=\"radio\" id=\"validate-radio-2\" value=\"option2\" v-model=\"data.radio\" @change=\"validateField('radio')\" />\r\n            <label class=\"form-check-label\" for=\"validate-radio-2\"> Second radio </label>\r\n          </div>\r\n        </div>\r\n        <div class=\"invalid-feedback\">{{ errors.radio }}</div>\r\n      </div>\r\n    </div>\r\n    <div class=\"row mb-3\">\r\n      <label class=\"col-md-2 col-form-label\"> Checkboxs <strong class=\"text-danger\">*</strong> </label>\r\n      <div class=\"col-md-10\">\r\n        <div :class=\"{ 'is-invalid': errors.checkboxs }\">\r\n          <div class=\"form-check\">\r\n            <input\r\n              class=\"form-check-input\"\r\n              type=\"checkbox\"\r\n              id=\"validate-checkbox-1\"\r\n              value=\"option1\"\r\n              v-model=\"data.checkboxs\"\r\n              @change=\"validateField('checkboxs')\"\r\n            />\r\n            <label class=\"form-check-label\" for=\"validate-checkbox-1\"> First checkbox </label>\r\n          </div>\r\n          <div class=\"form-check\">\r\n            <input\r\n              class=\"form-check-input\"\r\n              type=\"checkbox\"\r\n              id=\"validate-checkbox-2\"\r\n              value=\"option2\"\r\n              v-model=\"data.checkboxs\"\r\n              @change=\"validateField('checkboxs')\"\r\n            />\r\n            <label class=\"form-check-label\" for=\"validate-checkbox-2\"> Second checkbox </label>\r\n          </div>\r\n        </div>\r\n        <div class=\"invalid-feedback\">{{ errors.checkboxs }}</div>\r\n      </div>\r\n    </div>\r\n    <div class=\"row mb-3\">\r\n      <label class=\"col-md-2 col-form-label\">File upload <strong class=\"text-danger\">*</strong></label>\r\n      <div class=\"col-md-10\">\r\n        <div :class=\"{ 'is-invalid': errors.checkboxs }\">\r\n          <BvFileUploader :file-list=\"data.files\" @file-change=\"handleFileChange\" @file-remove=\"handleFileRemove\" @file-preview=\"handleFilePreview\">\r\n            <template #trigger>\r\n              <button type=\"button\" class=\"btn btn-outline-primary\">Click to upload</button>\r\n            </template>\r\n            <template #tip>\r\n              <div class=\"form-text\">Please upload a file smaller than 2MB.</div>\r\n            </template>\r\n          </BvFileUploader>\r\n        </div>\r\n        <div class=\"invalid-feedback\">{{ errors.files }}</div>\r\n      </div>\r\n    </div>\r\n    <div class=\"row mb-3\">\r\n      <div class=\"col-md-10 offset-md-2\">\r\n        <div class=\"form-check\" :class=\"{ 'is-invalid': errors.checkbox }\">\r\n          <input class=\"form-check-input\" type=\"checkbox\" id=\"invalidCheck2\" v-model=\"data.checkbox\" @change=\"validateField('checkbox')\" />\r\n          <label class=\"form-check-label\" for=\"invalidCheck2\"> Agree to terms and conditions </label>\r\n        </div>\r\n        <div class=\"invalid-feedback\">\r\n          {{ errors.checkbox }}\r\n        </div>\r\n      </div>\r\n    </div>\r\n    <div class=\"row mb-3\">\r\n      <div class=\"col-md-10 offset-md-2\">\r\n        <div class=\"hstack gap-3 flex-wrap\">\r\n          <button type=\"submit\" class=\"btn btn-primary\">Create</button>\r\n          <button type=\"button\" class=\"btn btn-secondary\" @click=\"resetForm\">Reset</button>\r\n        </div>\r\n      </div>\r\n    </div>\r\n  </form>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref, useId } from 'vue';\r\nimport { z } from 'zod';\r\n\r\nconst dataCreate = () => ({\r\n  email: '',\r\n  password: '',\r\n  details: [\r\n    { keyId: useId(), name: '', number: null, remark: '' },\r\n    { keyId: useId(), name: '', number: null, remark: '' },\r\n    { keyId: useId(), name: '', number: null, remark: '' }\r\n  ],\r\n  select: '',\r\n  radio: '',\r\n  checkboxs: [],\r\n  checkbox: false,\r\n  files: []\r\n});\r\n\r\nconst data = ref(dataCreate());\r\nconst errors = ref({});\r\n\r\nconst detailSchema = z.object({\r\n  name: z.string().trim().min(1, 'Name必填'),\r\n  number: z.number({ error: 'Number必填' }).min(1, 'Number最小为1').max(10, 'Number最大为10'),\r\n  remark: z.string()\r\n});\r\n\r\nconst schema = z.object({\r\n  email: z.email('Email格式不正确'),\r\n  password: z.string().min(1, 'Password必填'),\r\n  details: z.array(detailSchema).min(1, 'Details至少需要一个'),\r\n  select: z.string().min(1, 'Select必选'),\r\n  radio: z.string().min(1, 'Radio必选'),\r\n  checkboxs: z.array(z.string()).min(1, 'Checkboxs必选'),\r\n  checkbox: z.literal(true, 'Checkbox必选'),\r\n  files: z.array(z.object({ url: z.string(), name: z.string(), size: z.number() })).min(1, '文件必选')\r\n});\r\n\r\nfunction validate(data, schema, path = []) {\r\n  const result = schema.safeParse(data);\r\n  const validationErrors = {};\r\n  if (!result.success) {\r\n    const prefix = path.map(String);\r\n    for (const issue of result.error.issues) {\r\n      const issuePath = issue.path.map(String);\r\n      if (!prefix.every((segment, index) => issuePath[index] === segment)) continue;\r\n      const field = issuePath.join('.');\r\n      if (field && !validationErrors[field]) {\r\n        validationErrors[field] = issue.message;\r\n      }\r\n    }\r\n  }\r\n  return validationErrors;\r\n}\r\n\r\nfunction validateField(fieldName) {\r\n  const path = Array.isArray(fieldName) ? fieldName : [fieldName];\r\n  const nextErrors = validate(data.value, schema, path);\r\n  const key = path.join('.');\r\n\r\n  for (const errorPath of Object.keys(errors.value)) {\r\n    if (errorPath === key || errorPath.startsWith(`${key}.`)) {\r\n      errors.value[errorPath] = '';\r\n    }\r\n  }\r\n  for (const [errorPath, message] of Object.entries(nextErrors)) {\r\n    errors.value[errorPath] = message;\r\n  }\r\n}\r\n\r\nfunction submitForm() {\r\n  errors.value = validate(data.value, schema);\r\n}\r\n\r\nfunction resetForm() {\r\n  data.value = dataCreate();\r\n  errors.value = {};\r\n}\r\n\r\nfunction handleFileChange(fileEl) {\r\n  const file = fileEl.files[0];\r\n  if (!file) return;\r\n\r\n  data.value.files.push({\r\n    url: 'http://xxx.com/xxx', //文件地址\r\n    name: file.name,\r\n    size: file.size\r\n  });\r\n  fileEl.value = '';\r\n  validateField('files');\r\n}\r\n\r\nfunction handleFileRemove(index) {\r\n  data.value.files.splice(index, 1);\r\n  validateField('files');\r\n}\r\n\r\nfunction handleFilePreview(index) {\r\n  console.log(index);\r\n}\r\n<\/script>\r\n";
// src/docs/forms/validation/index.vue
var title = "表单验证";
var description = "使用 Bootstrap 校验样式与 Zod 规则，为登录表单、跨字段验证和复杂表单提供逐字段校验、错误反馈和提交验证。";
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
			_push(`<!--[--><article class="docs-content"><h1>${ssrInterpolate(title)}</h1><p class="lead">${ssrInterpolate(description)}</p><div class="docs-callout docs-callout-info"><a href="https://bootstrap-zh.cn/docs/5.3/forms/validation/">Bootstrap 表单验证</a> 提供了校验样式（默认依赖浏览器原生约束校验）。对于手机号格式、字段关联等自定义规则，以下示例使用 <a href="https://zod.dev/" target="_blank" rel="noopener noreferrer">Zod</a> 定义规则，再通过 Vue 控制错误样式和反馈内容。 </div><p>以下示例均使用 <code>zod</code>。请先安装它：</p>`);
			_push(ssrRenderComponent(_sfc_main$4, {
				code: "npm i zod",
				lang: "shell"
			}, null, _parent));
			_push(`<h2 id="basic-usage">基础示例<a class="anchor-link" href="#basic-usage" aria-label="基础示例"></a></h2><p> 使用 <code>.is-invalid</code> 样式类指示无效表单字段，使用 <code>.invalid-feedback</code> 样式类显示错误信息。<strong>注意</strong>：<code>.invalid-feedback</code> 元素应紧跟具有 <code>.is-invalid</code> 类的元素，以便正确显示。 </p><p class="small text-body-secondary"> 验证码所在的输入组额外添加了 <code>.has-validation</code>，以处理右侧边框圆角的问题。由于当时浏览器支持的限制，border-radius 样式只能应用于 .input-group 类内的第一个和最后一个子元素。位于这些位置上的任何不可见元素都会导致输入框组渲染不正确。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$3, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$4, { code: unref(basic_usage_default) }, null, _parent));
			_push(`<h2 id="cross-field">跨字段验证<a class="anchor-link" href="#cross-field" aria-label="跨字段验证"></a></h2><p> 有些规则需要结合多个字段才能判断，例如两次输入的密码必须一致。使用 Zod 的 <code>.refine()</code> 在对象级别添加跨字段规则，并通过 <code>path</code> 把错误关联到“确认密码”字段，错误信息就会显示在该输入框下方。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$2, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$4, { code: unref(cross_field_default) }, null, _parent));
			_push(`<h2 id="complex-form">复杂表单<a class="anchor-link" href="#complex-form" aria-label="复杂表单"></a></h2><p>复杂表单将字段级校验扩展到更多类型的控件，既保留字段级反馈，也展示数组规则：</p><ul><li>邮箱、密码和下拉选择框必填，邮箱还须符合格式；单选框组须选择一项，复选框组至少选择一项。</li><li>明细表至少一行，且每行的姓名（去除首尾空白后）不能为空，数字范围为 1–10；备注可选。上表本身可通过 <code>.is-invalid</code> 显示数组级错误。</li><li> 用户须上传至少一个文件并同意条款。上传组件将选中的文件交给原生文件输入事件处理函数，示例在 <code>file-list</code> 中添加文件记录，删除文件后会重新校验。 </li></ul><div class="docs-callout docs-callout-info"><strong class="d-block mb-1">明细行为什么使用稳定的 <code>keyId</code>？</strong><p class="mb-0"> 示例中的 <code>:key=&quot;item.keyId&quot;</code> 用于让 Vue 识别“同一个明细项”。<code>index</code> 是位置，不是标识：增删、插入、移动或重新排序后，原数据项的位置会改变。如果把 <code>index</code> 用作 <code>key</code>，Vue 会按位置复用 DOM 节点，可能让节点和组件状态对应到另一条数据，造成输入内容、焦点、内部状态和错误反馈错位。当前示例没有排序、删除或插入行，所以通常不会直接看到这个问题；一旦扩展这些操作，稳定的 key 就很重要。 </p><p class="mt-2 mb-0"> 这里在创建明细时用 <code>useId()</code> 为每行生成 <code>keyId</code>，而不是使用可编辑的姓名、数字等业务字段。可编辑内容变化后不能作为身份依据，位置索引也会随操作改变。即使只用 <code>v-model</code> 和 DOM 输入框而不使用子组件，复用节点也会影响错误状态与用户的输入体验。 </p><p class="mt-2 mb-0"><code>useId()</code> 生成的是组件实例内稳定的 Vue 键，不是数据库主键或网络请求 ID，不必保存到后端。重置表单时会重新创建明细并分配新键；若保留已有记录（例如来自服务端的明细），应使用该记录本身稳定唯一的 ID。这里的 <code>key</code> 只给 <code>v-for</code> 做 diff 标识，不需要加入 Zod 校验结构，也不应提交给服务端。 </p></div><p class="small text-body-secondary"> 明细的 <code>errors</code> 仍然按 <code>details.0.name</code> 这样的索引路径绑定；它用于定位当前数据中的字段，和 <code>keyId</code> 的用途不同。 </p><p> 示例调用 <code>schema.safeParse()</code> 收集错误：提交时显示整个表单的全部错误，字段变更时只更新对应字段或明细路径。明细字段通过路径数组（如 <code>[&#39;details&#39;, index, &#39;name&#39;]</code>）定位，错误按 <code>details.0.name</code> 这样的路径保存，并分别绑定到对应行的输入框。单选框组、复选框组和上传区域等使用容器上的 <code>.is-invalid</code> 和对应的 <code>.invalid-feedback</code> 展示整体错误。重置按钮会恢复初始数据和选项。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$4, { code: unref(complex_form_default) }, null, _parent));
			_push(ssrRenderComponent(_sfc_main$5, null, null, _parent));
			_push(`</article><nav${ssrRenderAttrs(mergeProps({
				class: "docs-toc",
				"aria-label": "本页目录"
			}, ssrGetDirectiveProps(_ctx, _directive_scrollspy)))}><ul><li><a href="#basic-usage">基础示例</a></li><li><a href="#cross-field">跨字段验证</a></li><li><a href="#complex-form">复杂表单</a></li></ul></nav><!--]-->`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/validation/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export { _sfc_main as default };
