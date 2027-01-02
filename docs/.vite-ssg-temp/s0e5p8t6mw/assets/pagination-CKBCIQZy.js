import { mergeProps, ref, resolveComponent, resolveDirective, unref, useSSRContext } from "vue";
import { ssrGetDirectiveProps, ssrInterpolate, ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { n as _sfc_main$7, t as _sfc_main$8 } from "./DocsPager-BIdC0rtp.js";
import { useSeoMeta } from "@unhead/vue";
import { u as data_default } from "../main.mjs";
// src/docs/components/pagination/alignment.vue
var _sfc_main$6 = {
	__name: "alignment",
	__ssrInlineRender: true,
	setup(__props) {
		const ptotal = ref(200);
		const pcurrent = ref(1);
		const psize = ref(10);
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BvPagination = resolveComponent("BvPagination");
			_push(`<!--[-->`);
			_push(ssrRenderComponent(_component_BvPagination, {
				mode: "base",
				position: "center",
				total: ptotal.value,
				"current-page": pcurrent.value,
				"page-size": psize.value,
				onCurrentChange: (_page) => pcurrent.value = _page
			}, null, _parent));
			_push(`<br>`);
			_push(ssrRenderComponent(_component_BvPagination, {
				mode: "base",
				position: "end",
				total: ptotal.value,
				"current-page": pcurrent.value,
				"page-size": psize.value,
				onCurrentChange: (_page) => pcurrent.value = _page
			}, null, _parent));
			_push(`<!--]-->`);
		};
	}
};
var _sfc_setup$6 = _sfc_main$6.setup;
_sfc_main$6.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/pagination/alignment.vue");
	return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
// src/docs/components/pagination/base-mode.vue
var _sfc_main$5 = {
	__name: "base-mode",
	__ssrInlineRender: true,
	setup(__props) {
		const ptotal = ref(200);
		const pcurrent = ref(1);
		const psize = ref(10);
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BvPagination = resolveComponent("BvPagination");
			_push(ssrRenderComponent(_component_BvPagination, mergeProps({
				mode: "base",
				total: ptotal.value,
				"current-page": pcurrent.value,
				"page-size": psize.value,
				onCurrentChange: (_page) => pcurrent.value = _page
			}, _attrs), null, _parent));
		};
	}
};
var _sfc_setup$5 = _sfc_main$5.setup;
_sfc_main$5.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/pagination/base-mode.vue");
	return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
// src/docs/components/pagination/full-mode.vue
var _sfc_main$4 = {
	__name: "full-mode",
	__ssrInlineRender: true,
	setup(__props) {
		const ptotal = ref(200);
		const pcurrent = ref(1);
		const psize = ref(10);
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BvPagination = resolveComponent("BvPagination");
			_push(ssrRenderComponent(_component_BvPagination, mergeProps({
				mode: "full",
				total: ptotal.value,
				"current-page": pcurrent.value,
				"page-size": psize.value,
				onCurrentChange: (_page) => pcurrent.value = _page,
				onSizeChange: (_size) => psize.value = _size
			}, _attrs), null, _parent));
		};
	}
};
var _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/pagination/full-mode.vue");
	return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
// src/docs/components/pagination/simple-mode.vue
var _sfc_main$3 = {
	__name: "simple-mode",
	__ssrInlineRender: true,
	setup(__props) {
		const ptotal = ref(200);
		const pcurrent = ref(1);
		const psize = ref(10);
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BvPagination = resolveComponent("BvPagination");
			_push(ssrRenderComponent(_component_BvPagination, mergeProps({
				mode: "simple",
				total: ptotal.value,
				"current-page": pcurrent.value,
				"page-size": psize.value,
				onCurrentChange: (_page) => pcurrent.value = _page
			}, _attrs), null, _parent));
		};
	}
};
var _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/pagination/simple-mode.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
// src/docs/components/pagination/optional-size.vue
var _sfc_main$2 = {
	__name: "optional-size",
	__ssrInlineRender: true,
	setup(__props) {
		const ptotal = ref(200);
		const pcurrent = ref(1);
		const psize = ref(10);
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BvPagination = resolveComponent("BvPagination");
			_push(`<!--[-->`);
			_push(ssrRenderComponent(_component_BvPagination, {
				mode: "base",
				size: "lg",
				total: ptotal.value,
				"current-page": pcurrent.value,
				"page-size": psize.value,
				onCurrentChange: (_page) => pcurrent.value = _page
			}, null, _parent));
			_push(`<br>`);
			_push(ssrRenderComponent(_component_BvPagination, {
				mode: "base",
				size: "sm",
				total: ptotal.value,
				"current-page": pcurrent.value,
				"page-size": psize.value,
				onCurrentChange: (_page) => pcurrent.value = _page
			}, null, _parent));
			_push(`<!--]-->`);
		};
	}
};
var _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/pagination/optional-size.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
// src/docs/components/pagination/optional-pager-count.vue
var _sfc_main$1 = {
	__name: "optional-pager-count",
	__ssrInlineRender: true,
	setup(__props) {
		const ptotal = ref(200);
		const pcurrent = ref(1);
		const psize = ref(10);
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BvPagination = resolveComponent("BvPagination");
			_push(ssrRenderComponent(_component_BvPagination, mergeProps({
				mode: "base",
				"pager-count": 9,
				size: "sm",
				total: ptotal.value,
				"current-page": pcurrent.value,
				"page-size": psize.value,
				onCurrentChange: (_page) => pcurrent.value = _page
			}, _attrs), null, _parent));
		};
	}
};
var _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/pagination/optional-pager-count.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
// src/docs/components/pagination/alignment.vue?raw
var alignment_default = "<template>\r\n  <BvPagination mode=\"base\" position=\"center\" :total=\"ptotal\" :current-page=\"pcurrent\" :page-size=\"psize\" @current-change=\"(_page) => (pcurrent = _page)\" />\r\n\r\n  <br />\r\n\r\n  <BvPagination mode=\"base\" position=\"end\" :total=\"ptotal\" :current-page=\"pcurrent\" :page-size=\"psize\" @current-change=\"(_page) => (pcurrent = _page)\" />\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst ptotal = ref(200); //总记录数\r\nconst pcurrent = ref(1); //当前页\r\nconst psize = ref(10); //每页记录数\r\n<\/script>\r\n";
// src/docs/components/pagination/base-mode.vue?raw
var base_mode_default = "<template>\r\n  <BvPagination mode=\"base\" :total=\"ptotal\" :current-page=\"pcurrent\" :page-size=\"psize\" @current-change=\"(_page) => (pcurrent = _page)\" />\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst ptotal = ref(200); //总记录数\r\nconst pcurrent = ref(1); //当前页\r\nconst psize = ref(10); //每页记录数\r\n<\/script>\r\n";
// src/docs/components/pagination/full-mode.vue?raw
var full_mode_default = "<template>\r\n  <BvPagination\r\n    mode=\"full\"\r\n    :total=\"ptotal\"\r\n    :current-page=\"pcurrent\"\r\n    :page-size=\"psize\"\r\n    @current-change=\"(_page) => (pcurrent = _page)\"\r\n    @size-change=\"(_size) => (psize = _size)\"\r\n  />\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst ptotal = ref(200); //总记录数\r\nconst pcurrent = ref(1); //当前页\r\nconst psize = ref(10); //每页记录数\r\n<\/script>\r\n";
// src/docs/components/pagination/simple-mode.vue?raw
var simple_mode_default = "<template>\r\n  <BvPagination mode=\"simple\" :total=\"ptotal\" :current-page=\"pcurrent\" :page-size=\"psize\" @current-change=\"(_page) => (pcurrent = _page)\" />\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst ptotal = ref(200); //总记录数\r\nconst pcurrent = ref(1); //当前页\r\nconst psize = ref(10); //每页记录数\r\n<\/script>\r\n";
// src/docs/components/pagination/optional-size.vue?raw
var optional_size_default = "<template>\r\n  <BvPagination mode=\"base\" size=\"lg\" :total=\"ptotal\" :current-page=\"pcurrent\" :page-size=\"psize\" @current-change=\"(_page) => (pcurrent = _page)\" />\r\n\r\n  <br />\r\n\r\n  <BvPagination mode=\"base\" size=\"sm\" :total=\"ptotal\" :current-page=\"pcurrent\" :page-size=\"psize\" @current-change=\"(_page) => (pcurrent = _page)\" />\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst ptotal = ref(200); //总记录数\r\nconst pcurrent = ref(1); //当前页\r\nconst psize = ref(10); //每页记录数\r\n<\/script>\r\n";
// src/docs/components/pagination/optional-pager-count.vue?raw
var optional_pager_count_default = "<template>\r\n  <BvPagination\r\n    mode=\"base\"\r\n    :pager-count=\"9\"\r\n    size=\"sm\"\r\n    :total=\"ptotal\"\r\n    :current-page=\"pcurrent\"\r\n    :page-size=\"psize\"\r\n    @current-change=\"(_page) => (pcurrent = _page)\"\r\n  />\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\n\r\nconst ptotal = ref(200); //总记录数\r\nconst pcurrent = ref(1); //当前页\r\nconst psize = ref(10); //每页记录数\r\n<\/script>\r\n";
// src/docs/components/pagination/index.vue
var title = "分页";
var description = "为数据列表提供分页导航，可选择基础、全量或简单分页模式。";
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
			_push(`<!--[--><article class="docs-content"><h1>${ssrInterpolate(title)}</h1><p class="lead">${ssrInterpolate(description)}</p><h2 id="base-mode">基础模式<a class="anchor-link" href="#base-mode" aria-label="基础模式"></a></h2><p>设置 <code>mode=&quot;base&quot;</code>（默认值）显示页码、上一页和下一页。通过 <code>current-page</code> 与 <code>page-size</code> 指定当前页和每页条数，并监听 <code>current-change</code> 更新当前页。</p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$5, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$7, { code: unref(base_mode_default) }, null, _parent));
			_push(`<h2 id="full-mode">全量模式<a class="anchor-link" href="#full-mode" aria-label="全量模式"></a></h2><p>设置 <code>mode=&quot;full&quot;</code>，在基础页码导航之外显示总条数、每页条数选择器和跳页输入框。选择每页条数时触发 <code>size-change</code>；跳页输入框仅在总页数大于 <code>pager-count</code> 时显示。</p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$4, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$7, { code: unref(full_mode_default) }, null, _parent));
			_push(`<h2 id="simple-mode">简单模式<a class="anchor-link" href="#simple-mode" aria-label="简单模式"></a></h2><p>设置 <code>mode=&quot;simple&quot;</code>，以“当前页/总页数”替代页码列表；上一页和下一页仍可使用。</p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$3, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$7, { code: unref(simple_mode_default) }, null, _parent));
			_push(`<h2 id="alignment">横向对齐<a class="anchor-link" href="#alignment" aria-label="横向对齐"></a></h2><p>通过 <code>position</code> 属性改变横向对齐方向：<code>start</code>（默认）靠左，<code>center</code> 居中，<code>end</code> 靠右。</p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$6, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$7, { code: unref(alignment_default) }, null, _parent));
			_push(`<h2 id="optional-size">可选尺寸<a class="anchor-link" href="#optional-size" aria-label="可选尺寸"></a></h2><p>通过 <code>size</code> 属性改变分页及全量模式附属控件的尺寸，可选 <code>sm</code>、<code>md</code>（默认）和 <code>lg</code>。</p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$2, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$7, { code: unref(optional_size_default) }, null, _parent));
			_push(`<h2 id="optional-pager-count">可选页码数<a class="anchor-link" href="#optional-pager-count" aria-label="可选页码数"></a></h2><p>通过 <code>pager-count</code> 属性设置页码窗口的数量，允许值为 <code>5</code> 到 <code>21</code> 的奇数，默认是 <code>5</code>。当前页附近的页码会随当前页变化。</p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$7, { code: unref(optional_pager_count_default) }, null, _parent));
			_push(`<h2 id="style">样式说明<a class="anchor-link" href="#style" aria-label="样式说明"></a></h2><p> 分页组件使用 <a href="https://bootstrap-zh.cn/docs/5.3/components/pagination/">Bootstrap 分页</a> 样式。全量模式的附属控件使用 <a href="https://bootstrap-zh.cn/docs/5.3/forms/select/">Bootstrap 下拉选择框</a> 和 <a href="https://bootstrap-zh.cn/docs/5.3/forms/input-group/">Bootstrap 输入框组</a> 样式。 </p><h2 id="api">API<a class="anchor-link" href="#api" aria-label="分页 API"></a></h2><h3 id="props">属性<a class="anchor-link" href="#props" aria-label="分页属性"></a></h3><div class="table-responsive"><table class="table"><thead><tr><th>属性</th><th>类型</th><th>默认值</th><th>说明</th></tr></thead><tbody><tr><td><code>mode</code></td><td><code>String</code></td><td><code>&#39;base&#39;</code></td><td>分页模式，可选 <code>simple</code>、<code>base</code> 或 <code>full</code>。</td></tr><tr><td><code>total</code></td><td><code>Number</code></td><td><code>0</code></td><td>数据总条数，用于计算总页数。</td></tr><tr><td><code>current-page</code></td><td><code>Number</code></td><td><code>1</code></td><td>当前页码，从 <code>1</code> 开始；应为整数且不超出总页数。</td></tr><tr><td><code>page-size</code></td><td><code>Number</code></td><td><code>20</code></td><td>每页条数，可选 <code>10</code>、<code>20</code>、<code>50</code> 或 <code>100</code>。</td></tr><tr><td><code>pager-count</code></td><td><code>Number</code></td><td><code>5</code></td><td>页码窗口大小，可选 <code>5</code> 到 <code>21</code> 的奇数。</td></tr><tr><td><code>size</code></td><td><code>String</code></td><td><code>&#39;md&#39;</code></td><td>组件尺寸，可选 <code>sm</code>、<code>md</code> 或 <code>lg</code>。</td></tr><tr><td><code>position</code></td><td><code>String</code></td><td><code>&#39;start&#39;</code></td><td>横向对齐方式，可选 <code>start</code>、<code>center</code> 或 <code>end</code>。</td></tr></tbody></table></div><h3 id="events">事件<a class="anchor-link" href="#events" aria-label="分页事件"></a></h3><div class="table-responsive"><table class="table"><thead><tr><th>事件</th><th>参数</th><th>说明</th></tr></thead><tbody><tr><td><code>current-change</code></td><td><code>page: Number</code></td><td>点击页码、上一页、下一页或确认跳页时触发，参数为目标页码。</td></tr><tr><td><code>size-change</code></td><td><code>size: Number</code></td><td>全量模式切换每页条数时触发，参数为所选条数。</td></tr></tbody></table></div>`);
			_push(ssrRenderComponent(_sfc_main$8, null, null, _parent));
			_push(`</article><nav${ssrRenderAttrs(mergeProps({
				class: "docs-toc",
				"aria-label": "本页目录"
			}, ssrGetDirectiveProps(_ctx, _directive_scrollspy)))}><ul><li><a href="#base-mode">基础模式</a></li><li><a href="#full-mode">全量模式</a></li><li><a href="#simple-mode">简单模式</a></li><li><a href="#alignment">横向对齐</a></li><li><a href="#optional-size">可选尺寸</a></li><li><a href="#optional-pager-count">可选页码数</a></li><li><a href="#style">样式说明</a></li><li><a href="#api">API</a><ul><li><a href="#props">属性</a></li><li><a href="#events">事件</a></li></ul></li></ul></nav><!--]-->`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/pagination/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export { _sfc_main as default };
