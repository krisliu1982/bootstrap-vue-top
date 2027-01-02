import { mergeProps, resolveComponent, resolveDirective, unref, useSSRContext } from "vue";
import { ssrGetDirectiveProps, ssrInterpolate, ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { n as _sfc_main$5, t as _sfc_main$6 } from "./DocsPager-BIdC0rtp.js";
import { useSeoMeta } from "@unhead/vue";
import { u as data_default } from "../main.mjs";
// src/docs/components/carousel/auto-play.vue
var _sfc_main$4 = {
	__name: "auto-play",
	__ssrInlineRender: true,
	setup(__props) {
		const slides = [
			{
				image: "https://picsum.photos/id/110/600/300",
				title: "风景图片1",
				description: "这是第1张风景图片的描述"
			},
			{
				image: "https://picsum.photos/id/111/600/300",
				description: "这是第2张风景图片的描述"
			},
			{
				image: "https://picsum.photos/id/112/600/300",
				title: "风景图片3"
			}
		];
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BvCarousel = resolveComponent("BvCarousel");
			_push(ssrRenderComponent(_component_BvCarousel, mergeProps({
				items: slides,
				ride: "carousel",
				interval: 3e3,
				pause: false
			}, _attrs), null, _parent));
		};
	}
};
var _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/carousel/auto-play.vue");
	return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
// src/docs/components/carousel/basic-usage.vue
var _sfc_main$3 = {
	__name: "basic-usage",
	__ssrInlineRender: true,
	setup(__props) {
		const slides = [
			{
				image: "https://picsum.photos/id/110/600/300",
				title: "风景图片1",
				description: "这是第1张风景图片的描述"
			},
			{
				image: "https://picsum.photos/id/111/600/300",
				description: "这是第2张风景图片的描述"
			},
			{
				image: "https://picsum.photos/id/112/600/300",
				title: "风景图片3"
			}
		];
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BvCarousel = resolveComponent("BvCarousel");
			_push(ssrRenderComponent(_component_BvCarousel, mergeProps({ items: slides }, _attrs), null, _parent));
		};
	}
};
var _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/carousel/basic-usage.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
// src/docs/components/carousel/fade-in-out.vue
var _sfc_main$2 = {
	__name: "fade-in-out",
	__ssrInlineRender: true,
	setup(__props) {
		const slides = [
			{
				image: "https://picsum.photos/id/110/600/300",
				title: "风景图片1",
				description: "这是第1张风景图片的描述"
			},
			{
				image: "https://picsum.photos/id/111/600/300",
				description: "这是第2张风景图片的描述"
			},
			{
				image: "https://picsum.photos/id/112/600/300",
				title: "风景图片3"
			}
		];
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BvCarousel = resolveComponent("BvCarousel");
			_push(ssrRenderComponent(_component_BvCarousel, mergeProps({
				items: slides,
				"carousel-class": "carousel-fade"
			}, _attrs), null, _parent));
		};
	}
};
var _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/carousel/fade-in-out.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
// src/docs/components/carousel/touch-stop.vue
var _sfc_main$1 = {
	__name: "touch-stop",
	__ssrInlineRender: true,
	setup(__props) {
		const slides = [
			{
				image: "https://picsum.photos/id/110/600/300",
				title: "风景图片1",
				description: "这是第1张风景图片的描述"
			},
			{
				image: "https://picsum.photos/id/111/600/300",
				description: "这是第2张风景图片的描述"
			},
			{
				image: "https://picsum.photos/id/112/600/300",
				title: "风景图片3"
			}
		];
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BvCarousel = resolveComponent("BvCarousel");
			_push(ssrRenderComponent(_component_BvCarousel, mergeProps({
				items: slides,
				touch: false
			}, _attrs), null, _parent));
		};
	}
};
var _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/carousel/touch-stop.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
// src/docs/components/carousel/auto-play.vue?raw
var auto_play_default = "<template>\r\n  <BvCarousel :items=\"slides\" ride=\"carousel\" :interval=\"3000\" :pause=\"false\"> </BvCarousel>\r\n</template>\r\n\r\n<script setup>\r\nconst slides = [\r\n  {\r\n    image: 'https://picsum.photos/id/110/600/300',\r\n    title: '风景图片1',\r\n    description: '这是第1张风景图片的描述'\r\n  },\r\n  {\r\n    image: 'https://picsum.photos/id/111/600/300',\r\n    description: '这是第2张风景图片的描述'\r\n  },\r\n  {\r\n    image: 'https://picsum.photos/id/112/600/300',\r\n    title: '风景图片3'\r\n  }\r\n];\r\n<\/script>\r\n";
// src/docs/components/carousel/basic-usage.vue?raw
var basic_usage_default = "<template>\r\n  <BvCarousel :items=\"slides\"></BvCarousel>\r\n</template>\r\n\r\n<script setup>\r\nconst slides = [\r\n  {\r\n    image: 'https://picsum.photos/id/110/600/300',\r\n    title: '风景图片1',\r\n    description: '这是第1张风景图片的描述'\r\n  },\r\n  {\r\n    image: 'https://picsum.photos/id/111/600/300',\r\n    description: '这是第2张风景图片的描述'\r\n  },\r\n  {\r\n    image: 'https://picsum.photos/id/112/600/300',\r\n    title: '风景图片3'\r\n  }\r\n];\r\n<\/script>\r\n";
// src/docs/components/carousel/fade-in-out.vue?raw
var fade_in_out_default = "<template>\r\n  <BvCarousel :items=\"slides\" carousel-class=\"carousel-fade\"> </BvCarousel>\r\n</template>\r\n\r\n<script setup>\r\nconst slides = [\r\n  {\r\n    image: 'https://picsum.photos/id/110/600/300',\r\n    title: '风景图片1',\r\n    description: '这是第1张风景图片的描述'\r\n  },\r\n  {\r\n    image: 'https://picsum.photos/id/111/600/300',\r\n    description: '这是第2张风景图片的描述'\r\n  },\r\n  {\r\n    image: 'https://picsum.photos/id/112/600/300',\r\n    title: '风景图片3'\r\n  }\r\n];\r\n<\/script>\r\n";
// src/docs/components/carousel/touch-stop.vue?raw
var touch_stop_default = "<template>\r\n  <BvCarousel :items=\"slides\" :touch=\"false\"></BvCarousel>\r\n</template>\r\n\r\n<script setup>\r\nconst slides = [\r\n  {\r\n    image: 'https://picsum.photos/id/110/600/300',\r\n    title: '风景图片1',\r\n    description: '这是第1张风景图片的描述'\r\n  },\r\n  {\r\n    image: 'https://picsum.photos/id/111/600/300',\r\n    description: '这是第2张风景图片的描述'\r\n  },\r\n  {\r\n    image: 'https://picsum.photos/id/112/600/300',\r\n    title: '风景图片3'\r\n  }\r\n];\r\n<\/script>\r\n";
// src/docs/components/carousel/index.vue
var title = "轮播图";
var description = "在图片与说明文字之间循环切换，支持手动手势切换、自动播放和淡入淡出效果。";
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
			_push(`<!--[--><article class="docs-content"><h1>${ssrInterpolate(title)}</h1><p class="lead">${ssrInterpolate(description)}</p><div class="docs-callout docs-callout-info"><code>BvCarousel</code> 使用 <a href="https://bootstrap-zh.cn/docs/5.3/components/carousel/">Bootstrap Carousel</a> 样式，由 Vue 管理切换与自动播放，无需加载 Bootstrap JavaScript。组件没有对外事件或插槽，示例源码中的 <code>slides</code> 为演示数据。 </div><h2 id="basic-usage">基础用法<a class="anchor-link" href="#basic-usage" aria-label="基础用法"></a></h2><p> 通过必填的 <code>items</code> 传入幻灯片数组，每张图使用 <code>image</code> 指定图片地址。可选 <code>title</code> 同时用于图片的 <code>alt</code> 和下方标题，<code>description</code> 用于说明文字。示例从左到右依次为标题和描述均有、仅描述、仅标题，未提供的文字渲染为空。 </p><p> 轮播从第一张开始，默认显示左右切换按钮和指示器。单击指示器可直接选择，切换时会短暂锁定，避免重复触发；至少需要两项才会切换。 容器可通过键盘聚焦，默认支持 <code>ArrowLeft</code>、<code>ArrowRight</code> 切换。默认允许循环，可通过 <code>wrap</code>、<code>keyboard</code>、 <code>control</code> 或 <code>indicator</code> 调整这些行为。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$3, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$5, { code: unref(basic_usage_default) }, null, _parent));
			_push(`<h2 id="fade-in-out">淡入淡出<a class="anchor-link" href="#fade-in-out" aria-label="淡入淡出"></a></h2><p> 将 <code>carousel-class</code> 设为 <code>carousel-fade</code>（通常写作 <code>.carousel-fade</code>），即可用透明度过渡替换默认的滑动效果。 这里设置的是类名，不是添加样式的 <code>class</code> 属性。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$2, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$5, { code: unref(fade_in_out_default) }, null, _parent));
			_push(`<h2 id="auto-play">自动播放<a class="anchor-link" href="#auto-play" aria-label="自动播放"></a></h2><p> 设置 <code>ride=&quot;carousel&quot;</code> 开启自动播放，<code>interval</code> 控制自动切换间隔，默认 <code>5000</code> 毫秒；示例使用 <code>3000</code> 毫秒。若设为小于或等于 <code>0</code>，或幻灯片少于两项，则不会自动切换。组件挂载后开始计时，鼠标离开、切换完成后重新计时，手切幻灯片和自动切换共用计时。 </p><p><code>pause</code> 默认为 <code>&#39;hover&#39;</code>，鼠标进入时暂停，离开后重新计时；示例设为 <code>false</code>，悬停不暂停。 该属性不会在键盘聚焦时暂停，也不表示永久暂停。浏览器标签页不可见时，计时期满后不会切换；重新可见后需等待下一轮计时。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$4, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$5, { code: unref(auto_play_default) }, null, _parent));
			_push(`<h2 id="touch-stop">禁用触摸滑动<a class="anchor-link" href="#touch-stop" aria-label="禁用触摸滑动"></a></h2><p> 默认开启触摸滑动，在轮播区域左右滑动且水平位移至少 <code>40</code> 像素即可切换，触摸取消会忽略本次手势。轮播容器依赖触屏浏览器产生触摸事件，不能单独用鼠标拖动验证。 将 <code>touch</code> 设为 <code>false</code> 可禁用触摸切换，方向键、切换按钮和指示器的行为由各自的属性控制。本例仍保留可见按钮，但触摸滑动不会生效。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$5, { code: unref(touch_stop_default) }, null, _parent));
			_push(`<h2 id="api">API<a class="anchor-link" href="#api" aria-label="API"></a></h2><h3 id="props">BvCarousel 属性<a class="anchor-link" href="#props" aria-label="BvCarousel 属性"></a></h3><div class="table-responsive"><table class="table"><thead><tr><th>属性</th><th>类型</th><th>默认值</th><th>说明</th></tr></thead><tbody><tr><td><code>items</code></td><td><code>Array</code></td><td>必填</td><td>幻灯片数据。每项包含 <code>image: String</code>、可选的 <code>title: String</code> 和 <code>description: String</code>。</td></tr><tr><td><code>carousel-class</code></td><td><code>String</code></td><td><code>null</code></td><td>添加到根节点的类名，例如 <code>carousel-fade</code>。</td></tr><tr><td><code>interval</code></td><td><code>Number</code></td><td><code>5000</code></td><td>自动切换的间隔（毫秒）。小于或等于 <code>0</code> 时不自动切换。</td></tr><tr><td><code>ride</code></td><td><code>String | Boolean</code></td><td><code>false</code></td><td>仅设为 <code>&#39;carousel&#39;</code> 时启用自动播放，其他值不开启。</td></tr><tr><td><code>pause</code></td><td><code>String | Boolean</code></td><td><code>&#39;hover&#39;</code></td><td>设为 <code>&#39;hover&#39;</code> 时，鼠标进入暂停自动播放，离开后重新计时。</td></tr><tr><td><code>wrap</code></td><td><code>Boolean</code></td><td><code>true</code></td><td>是否允许从末张切换到首张，或从首张切换回末张。</td></tr><tr><td><code>keyboard</code></td><td><code>Boolean</code></td><td><code>true</code></td><td>聚焦轮播时是否允许使用左右方向键切换。</td></tr><tr><td><code>touch</code></td><td><code>Boolean</code></td><td><code>true</code></td><td>是否允许使用触摸手势左右切换。</td></tr><tr><td><code>control</code></td><td><code>Boolean</code></td><td><code>true</code></td><td>是否显示上一张和下一张按钮。</td></tr><tr><td><code>indicator</code></td><td><code>Boolean</code></td><td><code>true</code></td><td>是否显示指示器，默认每个 <code>items</code> 项对应一个按钮。</td></tr></tbody></table></div><h3 id="slots-events">插槽与事件<a class="anchor-link" href="#slots-events" aria-label="插槽与事件"></a></h3><p><code>BvCarousel</code> 不提供插槽或对外事件，标题和说明只能通过 <code>items</code> 配置；图片不可用时会显示替代文本。 如需自定义内容，请使用 <a href="https://bootstrap-zh.cn/docs/5.3/components/carousel/">Bootstrap Carousel 官方文档</a>中的原生标记并自行处理交互。 </p>`);
			_push(ssrRenderComponent(_sfc_main$6, null, null, _parent));
			_push(`</article><nav${ssrRenderAttrs(mergeProps({
				class: "docs-toc",
				"aria-label": "本页目录"
			}, ssrGetDirectiveProps(_ctx, _directive_scrollspy)))}><ul><li><a href="#basic-usage">基础用法</a></li><li><a href="#fade-in-out">淡入淡出</a></li><li><a href="#auto-play">自动播放</a></li><li><a href="#touch-stop">禁用触摸滑动</a></li><li><a href="#api">API</a><ul><li><a href="#props">BvCarousel 属性</a></li><li><a href="#slots-events">插槽与事件</a></li></ul></li></ul></nav><!--]-->`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/components/carousel/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export { _sfc_main as default };
