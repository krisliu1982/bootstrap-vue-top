import { mergeProps, resolveDirective, unref, useSSRContext } from "vue";
import { ssrGetDirectiveProps, ssrInterpolate, ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { c as _plugin_vue_export_helper_default, u as data_default } from "../main.mjs";
import { n as _sfc_main$7, t as _sfc_main$8 } from "./DocsPager-BIdC0rtp.js";
import { useSeoMeta } from "@unhead/vue";
// src/docs/components/progress/animation.vue
var _sfc_main$6 = {};
function _sfc_ssrRender$5(_ctx, _push, _parent, _attrs) {
	_push(`<div${ssrRenderAttrs(mergeProps({ class: "vstack gap-3" }, _attrs))}><div class="progress" role="progressbar" aria-label="条纹进度" aria-valuenow="40" aria-valuemin="0" aria-valuemax="100"><div class="progress-bar progress-bar-striped" style="width:40%;"></div></div><div class="progress" role="progressbar" aria-label="动画进度" aria-valuenow="65" aria-valuemin="0" aria-valuemax="100"><div class="progress-bar progress-bar-striped progress-bar-animated bg-success" style="width:65%;"></div></div></div>`);
}
var _sfc_setup$6 = _sfc_main$6.setup;
_sfc_main$6.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/progress/animation.vue");
	return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
var animation_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$6, [["ssrRender", _sfc_ssrRender$5]]);
// src/docs/components/progress/backgrounds.vue
var _sfc_main$5 = {};
function _sfc_ssrRender$4(_ctx, _push, _parent, _attrs) {
	_push(`<div${ssrRenderAttrs(mergeProps({ class: "vstack gap-3" }, _attrs))}><div class="progress" role="progressbar" aria-label="成功状态" aria-valuenow="25" aria-valuemin="0" aria-valuemax="100"><div class="progress-bar bg-success" style="width:25%;"></div></div><div class="progress" role="progressbar" aria-label="信息状态" aria-valuenow="50" aria-valuemin="0" aria-valuemax="100"><div class="progress-bar bg-info" style="width:50%;"></div></div><div class="progress" role="progressbar" aria-label="警告状态" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100"><div class="progress-bar bg-warning" style="width:75%;"></div></div><div class="progress" role="progressbar" aria-label="错误状态" aria-valuenow="100" aria-valuemin="0" aria-valuemax="100"><div class="progress-bar bg-danger" style="width:100%;"></div></div></div>`);
}
var _sfc_setup$5 = _sfc_main$5.setup;
_sfc_main$5.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/progress/backgrounds.vue");
	return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
var backgrounds_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$5, [["ssrRender", _sfc_ssrRender$4]]);
// src/docs/components/progress/basic-usage.vue
var _sfc_main$4 = {};
function _sfc_ssrRender$3(_ctx, _push, _parent, _attrs) {
	_push(`<div${ssrRenderAttrs(mergeProps({ class: "vstack gap-3" }, _attrs))}><div class="progress" role="progressbar" aria-label="Basic example" aria-valuenow="0" aria-valuemin="0" aria-valuemax="100"><div class="progress-bar" style="width:0%;"></div></div><div class="progress" role="progressbar" aria-label="Basic example" aria-valuenow="25" aria-valuemin="0" aria-valuemax="100"><div class="progress-bar" style="width:25%;"></div></div><div class="progress" role="progressbar" aria-label="Basic example" aria-valuenow="50" aria-valuemin="0" aria-valuemax="100"><div class="progress-bar" style="width:50%;"></div></div><div class="progress" role="progressbar" aria-label="Basic example" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100"><div class="progress-bar" style="width:75%;"></div></div><div class="progress" role="progressbar" aria-label="Basic example" aria-valuenow="100" aria-valuemin="0" aria-valuemax="100"><div class="progress-bar" style="width:100%;"></div></div></div>`);
}
var _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/progress/basic-usage.vue");
	return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
var basic_usage_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$4, [["ssrRender", _sfc_ssrRender$3]]);
// src/docs/components/progress/height.vue
var _sfc_main$3 = {};
function _sfc_ssrRender$2(_ctx, _push, _parent, _attrs) {
	_push(`<div${ssrRenderAttrs(mergeProps({ class: "vstack gap-3" }, _attrs))}><div class="progress" style="height:1px;" role="progressbar" aria-label="高度 1 像素" aria-valuenow="50" aria-valuemin="0" aria-valuemax="100"><div class="progress-bar" style="width:50%;"></div></div><div class="progress" style="height:20px;" role="progressbar" aria-label="高度 20 像素" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100"><div class="progress-bar" style="width:75%;"></div></div></div>`);
}
var _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/progress/height.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var height_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$3, [["ssrRender", _sfc_ssrRender$2]]);
// src/docs/components/progress/labels.vue
var _sfc_main$2 = {};
function _sfc_ssrRender$1(_ctx, _push, _parent, _attrs) {
	_push(`<div${ssrRenderAttrs(mergeProps({ class: "vstack gap-3" }, _attrs))}><div class="progress" role="progressbar" aria-label="文件上传进度" aria-valuenow="25" aria-valuemin="0" aria-valuemax="100"><div class="progress-bar" style="width:25%;">25%</div></div><div class="progress" role="progressbar" aria-label="任务完成进度" aria-valuenow="60" aria-valuemin="0" aria-valuemax="100"><div class="progress-bar bg-success" style="width:60%;">已完成 60%</div></div></div>`);
}
var _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/progress/labels.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var labels_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$2, [["ssrRender", _sfc_ssrRender$1]]);
// src/docs/components/progress/stacked.vue
var _sfc_main$1 = {};
function _sfc_ssrRender(_ctx, _push, _parent, _attrs) {
	_push(`<div${ssrRenderAttrs(mergeProps({ class: "progress-stacked" }, _attrs))}><div class="progress" style="width:20%;" role="progressbar" aria-label="已完成" aria-valuenow="20" aria-valuemin="0" aria-valuemax="100"><div class="progress-bar"></div></div><div class="progress" style="width:15%;" role="progressbar" aria-label="进行中" aria-valuenow="15" aria-valuemin="0" aria-valuemax="100"><div class="progress-bar bg-info"></div></div><div class="progress" style="width:25%;" role="progressbar" aria-label="待处理" aria-valuenow="25" aria-valuemin="0" aria-valuemax="100"><div class="progress-bar bg-warning"></div></div></div>`);
}
var _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/progress/stacked.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var stacked_default$1 = /*#__PURE__*/ _plugin_vue_export_helper_default(_sfc_main$1, [["ssrRender", _sfc_ssrRender]]);
// src/docs/components/progress/animation.vue?raw
var animation_default = "<template>\r\n  <div class=\"vstack gap-3\">\r\n    <div class=\"progress\" role=\"progressbar\" aria-label=\"条纹进度\" aria-valuenow=\"40\" aria-valuemin=\"0\" aria-valuemax=\"100\">\r\n      <div class=\"progress-bar progress-bar-striped\" style=\"width: 40%\"></div>\r\n    </div>\r\n    <div class=\"progress\" role=\"progressbar\" aria-label=\"动画进度\" aria-valuenow=\"65\" aria-valuemin=\"0\" aria-valuemax=\"100\">\r\n      <div class=\"progress-bar progress-bar-striped progress-bar-animated bg-success\" style=\"width: 65%\"></div>\r\n    </div>\r\n  </div>\r\n</template>\r\n";
// src/docs/components/progress/backgrounds.vue?raw
var backgrounds_default = "<template>\r\n  <div class=\"vstack gap-3\">\r\n    <div class=\"progress\" role=\"progressbar\" aria-label=\"成功状态\" aria-valuenow=\"25\" aria-valuemin=\"0\" aria-valuemax=\"100\">\r\n      <div class=\"progress-bar bg-success\" style=\"width: 25%\"></div>\r\n    </div>\r\n    <div class=\"progress\" role=\"progressbar\" aria-label=\"信息状态\" aria-valuenow=\"50\" aria-valuemin=\"0\" aria-valuemax=\"100\">\r\n      <div class=\"progress-bar bg-info\" style=\"width: 50%\"></div>\r\n    </div>\r\n    <div class=\"progress\" role=\"progressbar\" aria-label=\"警告状态\" aria-valuenow=\"75\" aria-valuemin=\"0\" aria-valuemax=\"100\">\r\n      <div class=\"progress-bar bg-warning\" style=\"width: 75%\"></div>\r\n    </div>\r\n    <div class=\"progress\" role=\"progressbar\" aria-label=\"错误状态\" aria-valuenow=\"100\" aria-valuemin=\"0\" aria-valuemax=\"100\">\r\n      <div class=\"progress-bar bg-danger\" style=\"width: 100%\"></div>\r\n    </div>\r\n  </div>\r\n</template>\r\n";
// src/docs/components/progress/basic-usage.vue?raw
var basic_usage_default = "<template>\r\n    <div class=\"vstack gap-3\">\r\n      <div class=\"progress\" role=\"progressbar\" aria-label=\"Basic example\" aria-valuenow=\"0\" aria-valuemin=\"0\" aria-valuemax=\"100\">\r\n        <div class=\"progress-bar\" style=\"width: 0%\"></div>\r\n      </div>\r\n      <div class=\"progress\" role=\"progressbar\" aria-label=\"Basic example\" aria-valuenow=\"25\" aria-valuemin=\"0\" aria-valuemax=\"100\">\r\n        <div class=\"progress-bar\" style=\"width: 25%\"></div>\r\n      </div>\r\n      <div class=\"progress\" role=\"progressbar\" aria-label=\"Basic example\" aria-valuenow=\"50\" aria-valuemin=\"0\" aria-valuemax=\"100\">\r\n        <div class=\"progress-bar\" style=\"width: 50%\"></div>\r\n      </div>\r\n      <div class=\"progress\" role=\"progressbar\" aria-label=\"Basic example\" aria-valuenow=\"75\" aria-valuemin=\"0\" aria-valuemax=\"100\">\r\n        <div class=\"progress-bar\" style=\"width: 75%\"></div>\r\n      </div>\r\n      <div class=\"progress\" role=\"progressbar\" aria-label=\"Basic example\" aria-valuenow=\"100\" aria-valuemin=\"0\" aria-valuemax=\"100\">\r\n        <div class=\"progress-bar\" style=\"width: 100%\"></div>\r\n      </div>\r\n    </div>\r\n</template>\r\n";
// src/docs/components/progress/height.vue?raw
var height_default = "<template>\r\n  <div class=\"vstack gap-3\">\r\n    <div class=\"progress\" style=\"height: 1px\" role=\"progressbar\" aria-label=\"高度 1 像素\" aria-valuenow=\"50\" aria-valuemin=\"0\" aria-valuemax=\"100\">\r\n      <div class=\"progress-bar\" style=\"width: 50%\"></div>\r\n    </div>\r\n    <div class=\"progress\" style=\"height: 20px\" role=\"progressbar\" aria-label=\"高度 20 像素\" aria-valuenow=\"75\" aria-valuemin=\"0\" aria-valuemax=\"100\">\r\n      <div class=\"progress-bar\" style=\"width: 75%\"></div>\r\n    </div>\r\n  </div>\r\n</template>\r\n";
// src/docs/components/progress/labels.vue?raw
var labels_default = "<template>\r\n  <div class=\"vstack gap-3\">\r\n    <div class=\"progress\" role=\"progressbar\" aria-label=\"文件上传进度\" aria-valuenow=\"25\" aria-valuemin=\"0\" aria-valuemax=\"100\">\r\n      <div class=\"progress-bar\" style=\"width: 25%\">25%</div>\r\n    </div>\r\n    <div class=\"progress\" role=\"progressbar\" aria-label=\"任务完成进度\" aria-valuenow=\"60\" aria-valuemin=\"0\" aria-valuemax=\"100\">\r\n      <div class=\"progress-bar bg-success\" style=\"width: 60%\">已完成 60%</div>\r\n    </div>\r\n  </div>\r\n</template>\r\n";
// src/docs/components/progress/stacked.vue?raw
var stacked_default = "<template>\r\n  <div class=\"progress-stacked\">\r\n    <div class=\"progress\" style=\"width: 20%\" role=\"progressbar\" aria-label=\"已完成\" aria-valuenow=\"20\" aria-valuemin=\"0\" aria-valuemax=\"100\">\r\n      <div class=\"progress-bar\"></div>\r\n    </div>\r\n    <div class=\"progress\" style=\"width: 15%\" role=\"progressbar\" aria-label=\"进行中\" aria-valuenow=\"15\" aria-valuemin=\"0\" aria-valuemax=\"100\">\r\n      <div class=\"progress-bar bg-info\"></div>\r\n    </div>\r\n    <div class=\"progress\" style=\"width: 25%\" role=\"progressbar\" aria-label=\"待处理\" aria-valuenow=\"25\" aria-valuemin=\"0\" aria-valuemax=\"100\">\r\n      <div class=\"progress-bar bg-warning\"></div>\r\n    </div>\r\n  </div>\r\n</template>\r\n";
// src/docs/components/progress/index.vue
var title = "进度条";
var description = "使用 Bootstrap 5.3 Progress 样式展示任务进度，支持文本标签、不同颜色、堆叠、条纹和动画。";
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
			_push(`<!--[--><article class="docs-content"><h1>${ssrInterpolate(title)}</h1><p class="lead">${ssrInterpolate(description)}</p><div class="docs-callout docs-callout-info"> 进度条使用 Bootstrap 5.3 CSS 样式，本组件库未提供额外的 Vue 封装。只需组合 <code>.progress</code> 与 <code>.progress-bar</code>，进度值和动态更新逻辑由应用自行管理。 </div><h2 id="basic-usage">基础用法<a class="anchor-link" href="#basic-usage" aria-label="基础用法"></a></h2><p>通过进度条填充区域的宽度表示进度百分比；将 <code>width</code> 设置为当前进度对应的百分比。</p><div class="docs-example">`);
			_push(ssrRenderComponent(basic_usage_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$7, { code: unref(basic_usage_default) }, null, _parent));
			_push(`<h2 id="labels">文本标签<a class="anchor-link" href="#labels" aria-label="文本标签"></a></h2><p>在 <code>.progress-bar</code> 内添加文本即可显示百分比或进度说明；颜色较浅时可搭配合适的文字颜色，确保对比度。</p><div class="docs-example">`);
			_push(ssrRenderComponent(labels_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$7, { code: unref(labels_default) }, null, _parent));
			_push(`<h2 id="height">高度<a class="anchor-link" href="#height" aria-label="高度"></a></h2><p>进度条默认高度由 Bootstrap CSS 变量控制，也可通过设置外层 <code>.progress</code> 的高度自定义尺寸。</p><div class="docs-example">`);
			_push(ssrRenderComponent(height_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$7, { code: unref(height_default) }, null, _parent));
			_push(`<h2 id="backgrounds">背景颜色<a class="anchor-link" href="#backgrounds" aria-label="背景颜色"></a></h2><p>为 <code>.progress-bar</code> 添加 Bootstrap 背景颜色工具类，例如 <code>.bg-success</code>、<code>.bg-info</code>、<code>.bg-warning</code> 或 <code>.bg-danger</code>。</p><div class="docs-example">`);
			_push(ssrRenderComponent(backgrounds_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$7, { code: unref(backgrounds_default) }, null, _parent));
			_push(`<h2 id="stacked">堆叠进度条<a class="anchor-link" href="#stacked" aria-label="堆叠进度条"></a></h2><p> 使用 <code>.progress-stacked</code> 包裹多个独立的 <code>.progress</code>，并分别设置每段的宽度和进度值。各段宽度合计不必超过 <code>100%</code>；未被填充的部分显示为轨道背景。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(stacked_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$7, { code: unref(stacked_default) }, null, _parent));
			_push(`<h2 id="animation">条纹与动画<a class="anchor-link" href="#animation" aria-label="条纹与动画"></a></h2><p> 添加 <code>.progress-bar-striped</code> 显示斜向条纹；再添加 <code>.progress-bar-animated</code> 可让条纹持续移动。 动画适合表示正在进行的任务，不应替代真实进度值。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(animation_default$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$7, { code: unref(animation_default) }, null, _parent));
			_push(`<h2 id="accessibility">无障碍<a class="anchor-link" href="#accessibility" aria-label="无障碍"></a></h2><p> 为进度条轨道设置 <code>role=&quot;progressbar&quot;</code>、描述用途的 <code>aria-label</code>、当前值 <code>aria-valuenow</code> 和范围 <code>aria-valuemin</code>/<code>aria-valuemax</code>。这些辅助属性应与可视进度保持一致。 堆叠进度条中的每段也应分别提供有意义的标签和数值。 </p><p> 更多用法和配置请参阅 <a href="https://bootstrap-zh.cn/docs/5.3/components/progress/">Bootstrap 5.3 Progress 文档</a>。 </p>`);
			_push(ssrRenderComponent(_sfc_main$8, null, null, _parent));
			_push(`</article><nav${ssrRenderAttrs(mergeProps({
				class: "docs-toc",
				"aria-label": "本页目录"
			}, ssrGetDirectiveProps(_ctx, _directive_scrollspy)))}><ul><li><a href="#basic-usage">基础用法</a></li><li><a href="#labels">文本标签</a></li><li><a href="#height">高度</a></li><li><a href="#backgrounds">背景颜色</a></li><li><a href="#stacked">堆叠进度条</a></li><li><a href="#animation">条纹与动画</a></li><li><a href="#accessibility">无障碍</a></li></ul></nav><!--]-->`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/progress/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export { _sfc_main as default };
