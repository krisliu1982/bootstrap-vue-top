import { mergeProps, resolveDirective, unref, useSSRContext } from "vue";
import { ssrGetDirectiveProps, ssrInterpolate, ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { c as _plugin_vue_export_helper_default, u as data_default } from "../main.mjs";
import { n as _sfc_main$9, t as _sfc_main$10 } from "./DocsPager-BIdC0rtp.js";
import { useSeoMeta } from "@unhead/vue";
// src/docs/components/button/base-class.vue
var _sfc_main$8 = {};
function _sfc_ssrRender$7(_ctx, _push, _parent, _attrs) {
	_push(`<button${ssrRenderAttrs(mergeProps({
		type: "button",
		class: "btn"
	}, _attrs))}>Base class</button>`);
}
var _sfc_setup$8 = _sfc_main$8.setup;
_sfc_main$8.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/button/base-class.vue");
	return _sfc_setup$8 ? _sfc_setup$8(props, ctx) : void 0;
};
var base_class_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$8, [["ssrRender", _sfc_ssrRender$7]]);
// src/docs/components/button/block-buttons.vue
var _sfc_main$7 = {};
function _sfc_ssrRender$6(_ctx, _push, _parent, _attrs) {
	_push(`<!--[--><div class="d-grid gap-3"><button class="btn btn-primary" type="button">Button</button><button class="btn btn-primary" type="button">Button</button></div><div class="d-grid gap-3 col-6 mx-auto mt-3"><button class="btn btn-primary" type="button">Button</button><button class="btn btn-primary" type="button">Button</button></div><!--]-->`);
}
var _sfc_setup$7 = _sfc_main$7.setup;
_sfc_main$7.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/button/block-buttons.vue");
	return _sfc_setup$7 ? _sfc_setup$7(props, ctx) : void 0;
};
var block_buttons_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$7, [["ssrRender", _sfc_ssrRender$6]]);
// src/docs/components/button/disabled-state.vue
var _sfc_main$6 = {};
function _sfc_ssrRender$5(_ctx, _push, _parent, _attrs) {
	_push(`<div${ssrRenderAttrs(mergeProps({ class: "hstack gap-3 flex-wrap" }, _attrs))}><button type="button" class="btn btn-primary" disabled>Primary button</button><button type="button" class="btn btn-outline-primary" disabled>Primary button</button><a href="#" class="btn btn-primary disabled" tabindex="-1" role="button" aria-disabled="true">Primary link</a></div>`);
}
var _sfc_setup$6 = _sfc_main$6.setup;
_sfc_main$6.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/button/disabled-state.vue");
	return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
var disabled_state_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$6, [["ssrRender", _sfc_ssrRender$5]]);
// src/docs/components/button/outline-buttons.vue
var _sfc_main$5 = {};
function _sfc_ssrRender$4(_ctx, _push, _parent, _attrs) {
	_push(`<div${ssrRenderAttrs(mergeProps({ class: "hstack gap-3 flex-wrap" }, _attrs))}><button type="button" class="btn btn-outline-primary">primary</button><button type="button" class="btn btn-outline-secondary">secondary</button><button type="button" class="btn btn-outline-success">success</button><button type="button" class="btn btn-outline-danger">danger</button><button type="button" class="btn btn-outline-warning">warning</button><button type="button" class="btn btn-outline-info">info</button><button type="button" class="btn btn-outline-light">light</button><button type="button" class="btn btn-outline-dark">dark</button></div>`);
}
var _sfc_setup$5 = _sfc_main$5.setup;
_sfc_main$5.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/button/outline-buttons.vue");
	return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
var outline_buttons_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$5, [["ssrRender", _sfc_ssrRender$4]]);
// src/docs/components/button/responsive-block-buttons.vue
var _sfc_main$4 = {};
function _sfc_ssrRender$3(_ctx, _push, _parent, _attrs) {
	_push(`<!--[--><div class="d-grid gap-3 d-md-flex"><button class="btn btn-primary" type="button">Button</button><button class="btn btn-primary" type="button">Button</button></div><div class="d-grid gap-3 d-md-flex justify-content-md-end mt-3"><button class="btn btn-primary" type="button">Button</button><button class="btn btn-primary" type="button">Button</button></div><!--]-->`);
}
var _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/button/responsive-block-buttons.vue");
	return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
var responsive_block_buttons_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$4, [["ssrRender", _sfc_ssrRender$3]]);
// src/docs/components/button/sizes.vue
var _sfc_main$3 = {};
function _sfc_ssrRender$2(_ctx, _push, _parent, _attrs) {
	_push(`<div${ssrRenderAttrs(mergeProps({ class: "hstack gap-3 flex-wrap" }, _attrs))}><button type="button" class="btn btn-primary btn-lg">Large button</button><button type="button" class="btn btn-primary">Default button</button><button type="button" class="btn btn-primary btn-sm">Small button</button><button type="button" class="btn btn-primary" style="--bs-btn-padding-y:0.25rem;--bs-btn-padding-x:0.5rem;--bs-btn-font-size:0.75rem;"> Custom button </button></div>`);
}
var _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/button/sizes.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var sizes_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$3, [["ssrRender", _sfc_ssrRender$2]]);
// src/docs/components/button/tags.vue
var _sfc_main$2 = {};
function _sfc_ssrRender$1(_ctx, _push, _parent, _attrs) {
	_push(`<div${ssrRenderAttrs(mergeProps({ class: "hstack gap-3 flex-wrap" }, _attrs))}><a class="btn btn-primary" href="#" role="button">Link</a><button class="btn btn-primary" type="submit">Button</button><input class="btn btn-primary" type="button" value="Input"><input class="btn btn-primary" type="submit" value="Submit"><input class="btn btn-primary" type="reset" value="Reset"></div>`);
}
var _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/button/tags.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var tags_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$2, [["ssrRender", _sfc_ssrRender$1]]);
// src/docs/components/button/variants.vue
var _sfc_main$1 = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
	_push(`<div${ssrRenderAttrs(mergeProps({ class: "hstack gap-3 flex-wrap" }, _attrs))}><button type="button" class="btn btn-primary">primary</button><button type="button" class="btn btn-secondary">secondary</button><button type="button" class="btn btn-success">success</button><button type="button" class="btn btn-danger">danger</button><button type="button" class="btn btn-warning">warning</button><button type="button" class="btn btn-info">info</button><button type="button" class="btn btn-light">light</button><button type="button" class="btn btn-dark">dark</button><button type="button" class="btn btn-link">Link</button></div>`);
}
var _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/button/variants.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var variants_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$1, [["ssrRender", _sfc_ssrRender]]);
// src/docs/components/button/base-class.vue?raw
var base_class_default = "<template>\r\n  <button type=\"button\" class=\"btn\">Base class</button>\r\n</template>\r\n";
// src/docs/components/button/block-buttons.vue?raw
var block_buttons_default = "<template>\r\n  <div class=\"d-grid gap-3\">\r\n    <button class=\"btn btn-primary\" type=\"button\">Button</button>\r\n    <button class=\"btn btn-primary\" type=\"button\">Button</button>\r\n  </div>\r\n  <div class=\"d-grid gap-3 col-6 mx-auto mt-3\">\r\n    <button class=\"btn btn-primary\" type=\"button\">Button</button>\r\n    <button class=\"btn btn-primary\" type=\"button\">Button</button>\r\n  </div>\r\n</template>\r\n";
// src/docs/components/button/disabled-state.vue?raw
var disabled_state_default = "<template>\r\n  <div class=\"hstack gap-3 flex-wrap\">\r\n    <button type=\"button\" class=\"btn btn-primary\" disabled>Primary button</button>\r\n    <button type=\"button\" class=\"btn btn-outline-primary\" disabled>Primary button</button>\r\n    <a href=\"#\" class=\"btn btn-primary disabled\" tabindex=\"-1\" role=\"button\" aria-disabled=\"true\">Primary link</a>\r\n  </div>\r\n</template>\r\n";
// src/docs/components/button/outline-buttons.vue?raw
var outline_buttons_default = "<template>\r\n  <div class=\"hstack gap-3 flex-wrap\">\r\n    <button type=\"button\" class=\"btn btn-outline-primary\">primary</button>\r\n    <button type=\"button\" class=\"btn btn-outline-secondary\">secondary</button>\r\n    <button type=\"button\" class=\"btn btn-outline-success\">success</button>\r\n    <button type=\"button\" class=\"btn btn-outline-danger\">danger</button>\r\n    <button type=\"button\" class=\"btn btn-outline-warning\">warning</button>\r\n    <button type=\"button\" class=\"btn btn-outline-info\">info</button>\r\n    <button type=\"button\" class=\"btn btn-outline-light\">light</button>\r\n    <button type=\"button\" class=\"btn btn-outline-dark\">dark</button>\r\n  </div>\r\n</template>\r\n";
// src/docs/components/button/responsive-block-buttons.vue?raw
var responsive_block_buttons_default = "<template>\r\n  <div class=\"d-grid gap-3 d-md-flex\">\r\n    <button class=\"btn btn-primary\" type=\"button\">Button</button>\r\n    <button class=\"btn btn-primary\" type=\"button\">Button</button>\r\n  </div>\r\n  <div class=\"d-grid gap-3 d-md-flex justify-content-md-end mt-3\">\r\n    <button class=\"btn btn-primary\" type=\"button\">Button</button>\r\n    <button class=\"btn btn-primary\" type=\"button\">Button</button>\r\n  </div>\r\n</template>\r\n";
// src/docs/components/button/sizes.vue?raw
var sizes_default = "<template>\r\n  <div class=\"hstack gap-3 flex-wrap\">\r\n    <button type=\"button\" class=\"btn btn-primary btn-lg\">Large button</button>\r\n    <button type=\"button\" class=\"btn btn-primary\">Default button</button>\r\n    <button type=\"button\" class=\"btn btn-primary btn-sm\">Small button</button>\r\n    <button type=\"button\" class=\"btn btn-primary\" style=\"--bs-btn-padding-y: 0.25rem; --bs-btn-padding-x: 0.5rem; --bs-btn-font-size: 0.75rem\">\r\n      Custom button\r\n    </button>\r\n  </div>\r\n</template>\r\n";
// src/docs/components/button/tags.vue?raw
var tags_default = "<template>\r\n  <div class=\"hstack gap-3 flex-wrap\">\r\n    <a class=\"btn btn-primary\" href=\"#\" role=\"button\">Link</a>\r\n    <button class=\"btn btn-primary\" type=\"submit\">Button</button>\r\n    <input class=\"btn btn-primary\" type=\"button\" value=\"Input\" />\r\n    <input class=\"btn btn-primary\" type=\"submit\" value=\"Submit\" />\r\n    <input class=\"btn btn-primary\" type=\"reset\" value=\"Reset\" />\r\n  </div>\r\n</template>\r\n";
// src/docs/components/button/variants.vue?raw
var variants_default = "<template>\r\n  <div class=\"hstack gap-3 flex-wrap\">\r\n    <button type=\"button\" class=\"btn btn-primary\">primary</button>\r\n    <button type=\"button\" class=\"btn btn-secondary\">secondary</button>\r\n    <button type=\"button\" class=\"btn btn-success\">success</button>\r\n    <button type=\"button\" class=\"btn btn-danger\">danger</button>\r\n    <button type=\"button\" class=\"btn btn-warning\">warning</button>\r\n    <button type=\"button\" class=\"btn btn-info\">info</button>\r\n    <button type=\"button\" class=\"btn btn-light\">light</button>\r\n    <button type=\"button\" class=\"btn btn-dark\">dark</button>\r\n    <button type=\"button\" class=\"btn btn-link\">Link</button>\r\n  </div>\r\n</template>\r\n";
// src/docs/components/button/index.vue
var title = "按钮";
var description = "使用 Bootstrap 按钮样式为表单、对话框等操作提供清晰的外观，支持多种颜色、尺寸和状态。";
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
			_push(`<!--[--><article class="docs-content"><h1>${ssrInterpolate(title)}</h1><p class="lead">${ssrInterpolate(description)}</p><div class="docs-callout docs-callout-info"> 按钮使用 <a href="https://bootstrap-zh.cn/docs/5.3/components/buttons/">Bootstrap Button</a> 样式，本组件库未对其提供额外的 Vue 封装。 示例中的 HTML 可直接放入 Vue 模板；这些样式仅负责外观，不会自动绑定点击事件。 </div><h2 id="base-class">基础样式<a class="anchor-link" href="#base-class" aria-label="基础样式"></a></h2><p> 为 <code>&lt;button&gt;</code> 添加 <code>.btn</code> 即可获得按钮的基础样式，如内边距、圆角和悬停过渡效果。基础样式本身不带主题颜色，通常与下方的变体或轮廓样式搭配使用。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(base_class_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$9, { code: unref(base_class_default) }, null, _parent));
			_push(`<h2 id="variants">变体<a class="anchor-link" href="#variants" aria-label="变体"></a></h2><p> 使用 <code>.btn-{context}</code> 设置背景色和文字颜色，支持 <code>primary | secondary | success | danger | warning | info | light | dark</code>。 在 <code>.btn</code> 的基础上使用对应的变体类即可。如需外观接近链接的按钮，可使用 <code>.btn-link</code>。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(variants_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$9, { code: unref(variants_default) }, null, _parent));
			_push(`<h2 id="tags">标签按钮<a class="anchor-link" href="#tags" aria-label="标签按钮"></a></h2><p><code>.btn</code> 可用于 <code>&lt;a&gt;</code>、<code>&lt;button&gt;</code> 和 <code>&lt;input&gt;</code>。 导航链接使用 <code>&lt;a&gt;</code> 时建议添加 <code>role=&quot;button&quot;</code>；表单操作则优先使用 <code>&lt;button&gt;</code> 并设置 <code>type</code>（例如 <code>button</code>、<code>submit</code> 或 <code>reset</code>）。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(tags_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$9, { code: unref(tags_default) }, null, _parent));
			_push(`<h2 id="outline-buttons">轮廓按钮<a class="anchor-link" href="#outline-buttons" aria-label="轮廓按钮"></a></h2><p> 使用 <code>.btn-outline-{context}</code> 配合 <code>.btn</code>，默认以当前主题色显示边框和文字，悬停时以该主题色填充背景。 轮廓样式同样支持 <code>primary | secondary | success | danger | warning | info | light | dark</code> 八种颜色。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(outline_buttons_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$9, { code: unref(outline_buttons_default) }, null, _parent));
			_push(`<h2 id="sizes">尺寸<a class="anchor-link" href="#sizes" aria-label="尺寸"></a></h2><p> 添加 <code>.btn-lg</code> 或 <code>.btn-sm</code> 可增大或减小按钮的字号、内边距和圆角。不添加尺寸类时为默认尺寸。 如需自定义，可通过 <code>--bs-btn-padding-y</code>、<code>--bs-btn-padding-x</code>、<code>--bs-btn-font-size</code> 等 CSS 变量调整，无需新增类名。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(sizes_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$9, { code: unref(sizes_default) }, null, _parent));
			_push(`<h2 id="disabled-state">禁用状态<a class="anchor-link" href="#disabled-state" aria-label="禁用状态"></a></h2><p> 为原始 <code>&lt;button&gt;</code> 或 <code>&lt;input&gt;</code> 按钮添加 <code>disabled</code> 属性。 链接无法真正禁用，需要添加 <code>.disabled</code> 和 <code>aria-disabled=&quot;true&quot;</code>，并使用 <code>tabindex=&quot;-1&quot;</code> 将其移出键盘 Tab 顺序。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(disabled_state_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$9, { code: unref(disabled_state_default) }, null, _parent));
			_push(`<h2 id="block-buttons">块级按钮<a class="anchor-link" href="#block-buttons" aria-label="块级按钮"></a></h2><p> 如需创建撑满可用宽度的按钮，请将按钮放在 <code>.d-grid</code> 容器中，默认每次显示一个按钮。 为容器添加 <code>.gap-*</code> 可设置按钮间距；也可以添加网格列类（如 <code>.col-6</code>），再配合 <code>.mx-auto</code> 控制容器宽度与居中。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(block_buttons_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$9, { code: unref(block_buttons_default) }, null, _parent));
			_push(`<h2 id="responsive-block-buttons">响应式块级按钮<a class="anchor-link" href="#responsive-block-buttons" aria-label="响应式块级按钮"></a></h2><p> 同时使用 <code>.d-grid</code> 和 <code>.d-md-flex</code>，可以让按钮在小于 <code>md</code> 断点时纵向堆叠，达到该断点后横向排列。 搭配 <code>.justify-content-md-end</code> 可在横向排列时靠右对齐。调整断点或视口宽度即可查看效果。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(responsive_block_buttons_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$9, { code: unref(responsive_block_buttons_default) }, null, _parent));
			_push(`<h2 id="api">样式参考<a class="anchor-link" href="#api" aria-label="样式参考"></a></h2><div class="table-responsive"><table class="table"><thead><tr><th>类名或变量</th><th>说明</th></tr></thead><tbody><tr><td><code>.btn</code></td><td>设置按钮的基础样式，通常与其他按钮样式组合使用。</td></tr><tr><td><code>.btn-{context}</code></td><td>设置实心按钮的背景色和文字颜色。</td></tr><tr><td><code>.btn-outline-{context}</code></td><td>设置轮廓按钮的边框和文字颜色。</td></tr><tr><td><code>.btn-link</code></td><td>让按钮外观接近链接，保留链接的悬停和下划线效果。</td></tr><tr><td><code>.btn-lg</code>、<code>.btn-sm</code></td><td>设置大号或小号按钮。</td></tr><tr><td><code>.disabled</code>、<code>disabled</code></td><td> 前者为类名，后者为按钮或输入框的原生属性；都仅设置禁用外观并阻止指针事件，禁用链接还需配合 <code>aria-disabled=&quot;true&quot;</code> 和 <code>tabindex=&quot;-1&quot;</code>。 </td></tr><tr><td><code>--bs-btn-*</code></td><td>自定义按钮的内边距、字号、边框圆角等局部样式变量。</td></tr></tbody></table></div><p> 更多样式和用法请阅读 <a href="https://bootstrap-zh.cn/docs/5.3/components/buttons/">Bootstrap Button 官方文档</a>。 </p>`);
			_push(ssrRenderComponent(_sfc_main$10, null, null, _parent));
			_push(`</article><nav${ssrRenderAttrs(mergeProps({
				class: "docs-toc",
				"aria-label": "本页目录"
			}, ssrGetDirectiveProps(_ctx, _directive_scrollspy)))}><ul><li><a href="#base-class">基础样式</a></li><li><a href="#variants">变体</a></li><li><a href="#tags">标签按钮</a></li><li><a href="#outline-buttons">轮廓按钮</a></li><li><a href="#sizes">尺寸</a></li><li><a href="#disabled-state">禁用状态</a></li><li><a href="#block-buttons">块级按钮</a></li><li><a href="#responsive-block-buttons">响应式块级按钮</a></li><li><a href="#api">样式参考</a></li></ul></nav><!--]-->`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/button/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export { _sfc_main as default };
