import { mergeProps, resolveDirective, unref, useSSRContext } from "vue";
import { ssrGetDirectiveProps, ssrRenderAttr, ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { n as _sfc_main$1, t as _sfc_main$2 } from "./DocsPager-BIdC0rtp.js";
import { useSeoMeta } from "@unhead/vue";
import { u as data_default } from "../main.mjs";
// src/docs/guide/quick-start/main.js?raw
var main_default = "import { createApp } from 'vue';\r\nimport App from './App.vue';\r\n\r\n// 导入 Bootstrap CSS 或者 SCSS\r\nimport 'bootstrap/dist/css/bootstrap.css';\r\n\r\n// 导入 BootstrapVueTop CSS\r\nimport 'bootstrap-vue-top/style.css';\r\n// 导入 BootstrapVueTop 插件\r\nimport BootstrapVueTop from 'bootstrap-vue-top';\r\n\r\nconst app = createApp(App);\r\napp.use(BootstrapVueTop);\r\napp.mount('#app');\r\n";
// src/docs/guide/quick-start/App.vue?raw
var App_default = "<template>\r\n  <div class=\"container p-3\">\r\n    <h1 class=\"text-primary text-center\">Hello</h1>\r\n\r\n    <h4 class=\"mt-4\">Example 1 (vue 组件)</h4>\r\n    <bv-table :data=\"tableData\" table-class=\"table-bordered\">\r\n      <bv-table-col header=\"Code\" field=\"code\" />\r\n      <bv-table-col header=\"Name\" field=\"name\" />\r\n      <bv-table-col header=\"Address\" field=\"address\" />\r\n    </bv-table>\r\n\r\n    <h4 class=\"mt-4\">Example 2 (Bootstrap 组件)</h4>\r\n    <div>\r\n      <button\r\n        ref=\"popoverRef\"\r\n        type=\"button\"\r\n        class=\"btn btn-primary\"\r\n        data-bs-toggle=\"popover\"\r\n        data-bs-title=\"Popover title\"\r\n        data-bs-content=\"And here’s some amazing content. It’s very engaging. Right?\"\r\n      >\r\n        Click to toggle popover\r\n      </button>\r\n    </div>\r\n  </div>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref, onMounted, onBeforeUnmount } from 'vue';\r\n\r\nconst tableData = [\r\n  { code: 1001, name: 'Kris1', address: 'Honghu City, Hubei Province, China' },\r\n  { code: 1002, name: 'Kris2', address: 'Honghu City, Hubei Province, China' },\r\n  { code: 1003, name: 'Kris3', address: 'Honghu City, Hubei Province, China' }\r\n];\r\n\r\n// Bootstrap 组件\r\nimport { Popover } from 'bootstrap';\r\nconst popoverRef = ref(null);\r\nonMounted(() => {\r\n  // 实例化 Bootstrap 组件\r\n  new Popover(popoverRef.value, {\r\n    container: 'body'\r\n  });\r\n});\r\nonBeforeUnmount(() => {\r\n  // 销毁 Bootstrap 组件\r\n  Popover.getInstance(popoverRef.value).dispose();\r\n});\r\n<\/script>\r\n";
// src/docs/guide/quick-start/cdn-example.html?raw
var cdn_example_default = "<!doctype html>\r\n<html lang=\"zh-CN\">\r\n<head>\r\n  <meta charset=\"utf-8\">\r\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\r\n  <script src=\"https://cdn.jsdelivr.net/npm/vue@3/dist/vue.global.prod.js\"><\/script>\r\n  <script src=\"https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/js/bootstrap.bundle.min.js\"><\/script>\r\n  <script src=\"https://cdn.jsdelivr.net/npm/bootstrap-vue-top@1.2.7/dist/bootstrap-vue-top.umd.js\"><\/script>\r\n  <link href=\"https://cdn.jsdelivr.net/npm/bootstrap@5.3.9/dist/css/bootstrap.min.css\" rel=\"stylesheet\">\r\n  <link href=\"https://cdn.jsdelivr.net/npm/bootstrap-vue-top@1.2.7/dist/bootstrap-vue-top.css\" rel=\"stylesheet\">\r\n  <title>CDN | BootstrapVueTop</title>\r\n</head>\r\n\r\n<body>\r\n  <div id=\"app\">\r\n    <h1>{{ title }}</h1>\r\n\r\n    <h4 class=\"mt-4\">vue 组件</h4>\r\n    <bv-table :data=\"tableData\" table-class=\"table-bordered\">\r\n      <bv-table-col header=\"Code\" field=\"code\"></bv-table-col>\r\n      <bv-table-col header=\"Name\" field=\"name\"></bv-table-col>\r\n      <bv-table-col header=\"Address\" field=\"address\"></bv-table-col>\r\n    </bv-table>\r\n\r\n    <h4 class=\"mt-4\">函数式 API</h4>\r\n    <button type=\"button\" class=\"btn btn-primary\" @click=\"handleClick\">Click Me</button>\r\n\r\n    <h4 class=\"mt-4\">vue 指令</h4>\r\n    <div>\r\n      <button v-popover type=\"button\" class=\"btn btn-primary\" data-bs-toggle=\"popover\" data-bs-title=\"Popover title\"\r\n        data-bs-content=\"And here’s some amazing content. It’s very engaging. Right?\">\r\n        Click to toggle popover\r\n      </button>\r\n    </div>\r\n  </div>\r\n\r\n  <script>\r\n    const { createApp, ref } = Vue\r\n    const { alertMessage } = BootstrapVueTop\r\n    createApp({\r\n      setup() {\r\n        const title = ref('Hello vue!')\r\n        const tableData = ref([\r\n          { code: '001', name: 'John Doe', address: '123 Main St' },\r\n          { code: '002', name: 'Jane Smith', address: '456 Elm St' },\r\n          { code: '003', name: 'Bob Johnson', address: '789 Oak St' }\r\n        ])\r\n        const handleClick = () => {\r\n          alertMessage({ message: 'This is a alert message.' });\r\n        }\r\n        return { title, tableData, handleClick }\r\n      }\r\n    }).use(BootstrapVueTop.default).mount('#app')\r\n  <\/script>\r\n</body>\r\n</html>";
// src/docs/guide/quick-start/index.vue
var _sfc_main = {
	__name: "index",
	__ssrInlineRender: true,
	setup(__props) {
		useSeoMeta({
			title: `快速开始 Quick Start - BootstrapVueTop v${data_default.docVersion}`,
			description: "本节将介绍如何在项目中使用 BootstrapVueTop。"
		});
		return (_ctx, _push, _parent, _attrs) => {
			const _directive_scrollspy = resolveDirective("scrollspy");
			_push(`<!--[--><article class="docs-content"><h1>快速开始 Quick start</h1><p class="lead">本节将介绍如何在项目中使用 BootstrapVueTop。</p><h2 id="vite">使用 Vite 开发<a class="anchor-link" href="#vite" aria-label="使用 Vite 开发"></a></h2><p>我们将构建一个使用 BootstrapVueTop 的 Vite 项目。演示开发过程使用 <code>javascript</code> 语言。</p><ol class="ps-3"><li><p><strong>创建 Vite 项目</strong>，非常简单：</p>`);
			_push(ssrRenderComponent(_sfc_main$1, {
				code: "npm create vue@latest",
				lang: "shell"
			}, null, _parent));
			_push(`<p>在终端中运行上面的命令，Vite 会提示你输入项目名称、选择框架和语言等信息。根据你的需求选择即可。你的完整项目结构应如下所示：</p>`);
			_push(ssrRenderComponent(_sfc_main$1, {
				code: "my-project/\r\n├── src/\r\n│   ├── App.vue\r\n│   └── main.js\r\n├── index.html\r\n├── package.json\r\n└── vite.config.js",
				lang: "text"
			}, null, _parent));
			_push(`</li><li><p><strong>安装前置依赖</strong></p><p>支持 <strong>Vue</strong> 的 <span class="badge text-bg-primary">3.5.x</span> 版本。上一步已经将 Vue 安装好了，所以这里不需要再安装 Vue。</p><p>支持 <strong>Bootstrap</strong> 的 <span class="badge text-bg-primary">5.3.x</span> 版本。</p>`);
			_push(ssrRenderComponent(_sfc_main$1, {
				code: `npm i bootstrap@~${unref(data_default).bsVersion}`,
				lang: "shell"
			}, null, _parent));
			_push(`</li><li><p><strong>安装 BootstrapVueTop</strong></p>`);
			_push(ssrRenderComponent(_sfc_main$1, {
				code: `npm i bootstrap-vue-top@~${unref(data_default).version}`,
				lang: "shell"
			}, null, _parent));
			_push(`</li><li><p><strong>安装 Sass</strong>。如果你<strong>完全不需要定制</strong>，只想直接使用 Bootstrap 默认样式，确实可以跳过安装 Sass，改为直接在 HTML 中引入编译好的 CSS 文件或使用 CDN。但一旦涉及主题定制或源文件打包，Sass 就是必需的前置依赖。 </p>`);
			_push(ssrRenderComponent(_sfc_main$1, {
				code: "npm i sass@~1.78.0 -D",
				lang: "shell"
			}, null, _parent));
			_push(`</li><li><p><strong>编辑 main.js</strong>。导入 Bootstrap CSS 和 BootstrapVueTop。我们提供的 CSS 和 JS 压缩后共不到 30KB，使用完整导入开发体验更好。</p>`);
			_push(ssrRenderComponent(_sfc_main$1, {
				code: unref(main_default),
				lang: "javascript"
			}, null, _parent));
			_push(`</li><li><p><strong>编辑 App.vue</strong>。在 <code>App.vue</code> 中可以使用 Bootstrap 和 BootstrapVueTop。</p>`);
			_push(ssrRenderComponent(_sfc_main$1, { code: unref(App_default) }, null, _parent));
			_push(`</li><li><p><strong>最后，我们可以启动 Vite 了</strong>。在终端中进入 <code>my-project</code> 文件夹，运行 <code>npm run dev</code>，Vite 会启动一个本地开发服务器，默认地址为 <code>http://localhost:5173</code>。在浏览器中打开该地址，即可看到我们的应用程序。 </p></li></ol><h2 id="cdn">使用 CDN 开发<a class="anchor-link" href="#cdn" aria-label="使用 CDN 开发"></a></h2><p>直接通过浏览器的 HTML 标签导入 Bootstrap 和 BootstrapVueTop，然后就可以使用全局变量 BootstrapVueTop。</p><p>根据不同的 CDN 提供商有不同的引入方式，我们在这里以 jsDelivr 举例。你也可以使用其它的 CDN 供应商。</p>`);
			_push(ssrRenderComponent(_sfc_main$1, {
				code: `<head>
  <!-- 导入 Vue 3 -->
  <script src="https://cdn.jsdelivr.net/npm/vue@3/dist/vue.global.prod.js"><\/script>
  <!-- 导入 Bootstrap -->
  <script src="https://cdn.jsdelivr.net/npm/bootstrap@${unref(data_default).bsVersion}/dist/js/bootstrap.bundle.min.js"><\/script>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap@${unref(data_default).bsVersion}/dist/css/bootstrap.min.css" rel="stylesheet">
  <!-- 导入 BootstrapVueTop -->
  <script src="https://cdn.jsdelivr.net/npm/bootstrap-vue-top@${unref(data_default).version}/dist/bootstrap-vue-top.umd.js"><\/script>
  <link href="https://cdn.jsdelivr.net/npm/bootstrap-vue-top@${unref(data_default).version}/dist/bootstrap-vue-top.css" rel="stylesheet">
</head>`,
				lang: "html"
			}, null, _parent));
			_push(`<div class="border-start border-5 border-info-subtle p-2 bg-info-subtle mb-3"><p>由于原生的 HTML 解析行为的限制，单个闭合标签可能会导致一些例外情况，所以请使用双封闭标签。</p>`);
			_push(ssrRenderComponent(_sfc_main$1, { code: "<bv-table>\r\n  <bv-table-col></bv-table-col>\r\n  <bv-table-col></bv-table-col>\r\n</bv-table>" }, null, _parent));
			_push(`</div><p>通过 CDN 的方式我们可以很容易地使用 BootstrapVueTop 写出一个页面。如下示例：</p><div class="row gx-3"><div class="col-12 col-md-7">`);
			_push(ssrRenderComponent(_sfc_main$1, {
				code: unref(cdn_example_default),
				lang: "html"
			}, null, _parent));
			_push(`</div><div class="col-12 col-md-5"><iframe${ssrRenderAttr("srcdoc", unref(cdn_example_default))} width="100%" height="500" frameborder="0" sandbox="allow-scripts" class="border p-3"></iframe></div></div>`);
			_push(ssrRenderComponent(_sfc_main$2, null, null, _parent));
			_push(`</article><nav${ssrRenderAttrs(mergeProps({
				class: "docs-toc",
				"aria-label": "本页目录"
			}, ssrGetDirectiveProps(_ctx, _directive_scrollspy)))}><ul><li><a href="#vite">使用 Vite 开发</a></li><li><a href="#cdn">使用 CDN 开发</a></li></ul></nav><!--]-->`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/guide/quick-start/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export { _sfc_main as default };
