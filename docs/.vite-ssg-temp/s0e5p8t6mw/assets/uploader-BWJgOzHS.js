import { createVNode, isRef, mergeProps, reactive, ref, resolveComponent, resolveDirective, unref, useSSRContext, withCtx } from "vue";
import { ssrGetDirectiveProps, ssrInterpolate, ssrRenderAttrs, ssrRenderComponent } from "vue/server-renderer";
import { r as imagePreview, u as data_default } from "../main.mjs";
import { n as _sfc_main$5, t as _sfc_main$6 } from "./DocsPager-BIdC0rtp.js";
import { useSeoMeta } from "@unhead/vue";
// src/docs/forms/uploader/image-many-upload.vue
var _sfc_main$4 = {
	__name: "image-many-upload",
	__ssrInlineRender: true,
	setup(__props) {
		let imageUrls = reactive([]);
		function handleImageManyChange(fileEl) {
			const files = fileEl.files;
			for (let i = 0; i < files.length; i++) {
				const file = files[i];
				console.log(file.size, file.name);
				imageUrls.push(URL.createObjectURL(file));
			}
			fileEl.value = "";
		}
		function handleImageManyRemove(index) {
			imageUrls.splice(index, 1);
		}
		function handleImageManyPreview(index) {
			imagePreview([
				"https://picsum.photos/id/112/800/800",
				"https://picsum.photos/id/113/800/800",
				"https://picsum.photos/id/114/800/800"
			], 0);
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BvImageManyUploader = resolveComponent("BvImageManyUploader");
			_push(ssrRenderComponent(_component_BvImageManyUploader, mergeProps({
				width: "160px",
				height: "160px",
				"img-urls": unref(imageUrls),
				"onUpdate:imgUrls": ($event) => isRef(imageUrls) ? imageUrls.value = $event : imageUrls = $event,
				sortable: "",
				onFileChange: handleImageManyChange,
				onFileRemove: handleImageManyRemove,
				onFilePreview: handleImageManyPreview
			}, _attrs), {
				tip: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<div class="form-text"${_scopeId}>请上传小于 2MB 的 jpg/jpeg 文件。</div>`);
					else return [createVNode("div", { class: "form-text" }, "请上传小于 2MB 的 jpg/jpeg 文件。")];
				}),
				_: 1
			}, _parent));
		};
	}
};
var _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/uploader/image-many-upload.vue");
	return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
// src/docs/forms/uploader/image-one-upload.vue
var _sfc_main$3 = {
	__name: "image-one-upload",
	__ssrInlineRender: true,
	setup(__props) {
		const imageUrl = ref(null);
		function handleImageOneChange(fileEl) {
			const file = fileEl.files[0];
			console.log(file.size, file.name);
			imageUrl.value = URL.createObjectURL(file);
			fileEl.value = "";
		}
		function handleImageOneRemove() {
			imageUrl.value = null;
		}
		function handleImageOnePreview() {
			imagePreview(["https://picsum.photos/id/112/800/800"]);
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BvImageOneUploader = resolveComponent("BvImageOneUploader");
			_push(ssrRenderComponent(_component_BvImageOneUploader, mergeProps({
				width: "160px",
				height: "160px",
				"img-url": imageUrl.value,
				onFileChange: handleImageOneChange,
				onFileRemove: handleImageOneRemove,
				onFilePreview: handleImageOnePreview
			}, _attrs), {
				tip: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<div class="form-text"${_scopeId}>请上传小于 2MB 的 jpg/jpeg 文件。</div>`);
					else return [createVNode("div", { class: "form-text" }, "请上传小于 2MB 的 jpg/jpeg 文件。")];
				}),
				_: 1
			}, _parent));
		};
	}
};
var _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/uploader/image-one-upload.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
// src/docs/forms/uploader/file-upload.vue
var _sfc_main$2 = {
	__name: "file-upload",
	__ssrInlineRender: true,
	setup(__props) {
		const fileList = reactive([]);
		function handleFileChange(fileEl) {
			const file = fileEl.files[0];
			console.log(file.size, file.name, file.type);
			fileList.push({
				url: "http://xxx.com/xxx",
				name: file.name,
				size: file.size
			});
			fileEl.value = "";
		}
		function handleFileRemove(index) {
			fileList.splice(index, 1);
		}
		function handleFilePreview(index) {
			console.log(index);
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_BvFileUploader = resolveComponent("BvFileUploader");
			_push(ssrRenderComponent(_component_BvFileUploader, mergeProps({
				"file-list": fileList,
				multiple: "",
				onFileChange: handleFileChange,
				onFileRemove: handleFileRemove,
				onFilePreview: handleFilePreview
			}, _attrs), {
				trigger: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<button type="button" class="btn btn-outline-primary"${_scopeId}>点击上传</button>`);
					else return [createVNode("button", {
						type: "button",
						class: "btn btn-outline-primary"
					}, "点击上传")];
				}),
				tip: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<div class="form-text"${_scopeId}>请上传小于 2MB 的文件。</div>`);
					else return [createVNode("div", { class: "form-text" }, "请上传小于 2MB 的文件。")];
				}),
				_: 1
			}, _parent));
		};
	}
};
var _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/uploader/file-upload.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
// src/docs/forms/uploader/manual-upload.vue
var _sfc_main$1 = {
	__name: "manual-upload",
	__ssrInlineRender: true,
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<!--[--><label for="formFile" class="form-label">手动上传示例</label><div class="input-group"><input class="form-control" type="file" id="formFile"><button class="btn btn-primary" type="button">上传</button></div><div class="form-text">请上传小于 2MB 的文件。</div><!--]-->`);
		};
	}
};
var _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/uploader/manual-upload.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
// src/docs/forms/uploader/image-many-upload.vue?raw
var image_many_upload_default = "<template>\r\n  <BvImageManyUploader\r\n    width=\"160px\"\r\n    height=\"160px\"\r\n    v-model:img-urls=\"imageUrls\"\r\n    sortable\r\n    @file-change=\"handleImageManyChange\"\r\n    @file-remove=\"handleImageManyRemove\"\r\n    @file-preview=\"handleImageManyPreview\"\r\n  >\r\n    <template #tip>\r\n      <div class=\"form-text\">请上传小于 2MB 的 jpg/jpeg 文件。</div>\r\n    </template>\r\n  </BvImageManyUploader>\r\n</template>\r\n\r\n<script setup>\r\nimport { reactive } from 'vue';\r\nimport { imagePreview } from 'bootstrap-vue-top';\r\n\r\nconst imageUrls = reactive([]);\r\nfunction handleImageManyChange(fileEl) {\r\n  const files = fileEl.files;\r\n  //这里处理验证，压缩，上传等逻辑\r\n  for (let i = 0; i < files.length; i++) {\r\n    const file = files[i];\r\n    console.log(file.size, file.name);\r\n    imageUrls.push(URL.createObjectURL(file));\r\n  }\r\n\r\n  fileEl.value = ''; //可选\r\n}\r\n\r\nfunction handleImageManyRemove(index) {\r\n  //这里处理后台删除等逻辑\r\n  imageUrls.splice(index, 1);\r\n}\r\n\r\nfunction handleImageManyPreview(index) {\r\n  //这里处理图片预览逻辑，例如下面预览方式\r\n  imagePreview(['https://picsum.photos/id/112/800/800', 'https://picsum.photos/id/113/800/800', 'https://picsum.photos/id/114/800/800'], 0);\r\n}\r\n<\/script>\r\n";
// src/docs/forms/uploader/image-one-upload.vue?raw
var image_one_upload_default = "<template>\r\n  <BvImageOneUploader\r\n    width=\"160px\"\r\n    height=\"160px\"\r\n    :img-url=\"imageUrl\"\r\n    @file-change=\"handleImageOneChange\"\r\n    @file-remove=\"handleImageOneRemove\"\r\n    @file-preview=\"handleImageOnePreview\"\r\n  >\r\n    <template #tip>\r\n      <div class=\"form-text\">请上传小于 2MB 的 jpg/jpeg 文件。</div>\r\n    </template>\r\n  </BvImageOneUploader>\r\n</template>\r\n\r\n<script setup>\r\nimport { ref } from 'vue';\r\nimport { imagePreview } from 'bootstrap-vue-top';\r\n\r\nconst imageUrl = ref(null);\r\nfunction handleImageOneChange(fileEl) {\r\n  const file = fileEl.files[0];\r\n  console.log(file.size, file.name);\r\n  //这里处理验证，压缩，上传等逻辑\r\n  imageUrl.value = URL.createObjectURL(file);\r\n\r\n  fileEl.value = ''; //可选\r\n}\r\n\r\nfunction handleImageOneRemove() {\r\n  //这里处理后台删除等逻辑\r\n  imageUrl.value = null;\r\n}\r\n\r\nfunction handleImageOnePreview() {\r\n  //这里处理图片逻辑，例如下面预览方式\r\n  imagePreview([\r\n    'https://picsum.photos/id/112/800/800' //原图地址\r\n  ]);\r\n}\r\n<\/script>\r\n";
// src/docs/forms/uploader/file-upload.vue?raw
var file_upload_default = "<template>\r\n  <BvFileUploader :file-list=\"fileList\" multiple @file-change=\"handleFileChange\" @file-remove=\"handleFileRemove\" @file-preview=\"handleFilePreview\">\r\n    <template #trigger>\r\n      <button type=\"button\" class=\"btn btn-outline-primary\">点击上传</button>\r\n    </template>\r\n    <template #tip>\r\n      <div class=\"form-text\">请上传小于 2MB 的文件。</div>\r\n    </template>\r\n  </BvFileUploader>\r\n</template>\r\n\r\n<script setup>\r\nimport { reactive } from 'vue';\r\n\r\nconst fileList = reactive([]);\r\nfunction handleFileChange(fileEl) {\r\n  const file = fileEl.files[0];\r\n  console.log(file.size, file.name, file.type);\r\n  //这里处理验证，上传等逻辑\r\n  fileList.push({\r\n    url: 'http://xxx.com/xxx', //文件地址\r\n    name: file.name,\r\n    size: file.size\r\n  });\r\n\r\n  fileEl.value = ''; //可选\r\n}\r\n\r\nfunction handleFileRemove(index) {\r\n  //这里处理后台删除等逻辑\r\n  fileList.splice(index, 1);\r\n}\r\n\r\nfunction handleFilePreview(index) {\r\n  //这里处理文件预览逻辑\r\n  console.log(index);\r\n}\r\n<\/script>\r\n";
// src/docs/forms/uploader/manual-upload.vue?raw
var manual_upload_default = "<template>\r\n  <label for=\"formFile\" class=\"form-label\">手动上传示例</label>\r\n  <div class=\"input-group\">\r\n    <input class=\"form-control\" type=\"file\" id=\"formFile\" />\r\n    <button class=\"btn btn-primary\" type=\"button\" @click=\"handleUpload\">上传</button>\r\n  </div>\r\n  <div class=\"form-text\">请上传小于 2MB 的文件。</div>\r\n</template>\r\n\r\n<script setup>\r\nfunction handleUpload() {\r\n  const fileEl = document.getElementById('formFile');\r\n  const file = fileEl.files[0];\r\n  console.log(file.size, file.name, file.type);\r\n  //这里处理验证，上传等逻辑\r\n}\r\n<\/script>\r\n";
// src/docs/forms/uploader/index.vue
var title = "上传器";
var description = "基于 Bootstrap 样式封装的 Vue 上传器组件，支持单图片、多图片、文件选择和手动上传。";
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
			_push(`<!--[--><article class="docs-content"><h1>${ssrInterpolate(title)}</h1><p class="lead">${ssrInterpolate(description)}</p><h2 id="image-one-upload">单图片上传<a class="anchor-link" href="#image-one-upload" aria-label="单图片上传"></a></h2><p> 使用 <code>BvImageOneUploader</code> 处理头像、封面等单图场景。上传区域为空时通过 <code>img-url</code> 设置图片地址，显示图片后点击图片触发 <code>file-preview</code>，点击删除按钮触发 <code>file-remove</code>。选中本地图片后会触发 <code>file-change</code>，可在此校验、上传并设置预览图。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$3, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$5, { code: unref(image_one_upload_default) }, null, _parent));
			_push(`<h2 id="image-many-upload">多图片上传<a class="anchor-link" href="#image-many-upload" aria-label="多图片上传"></a></h2><p> 使用 <code>BvImageManyUploader</code> 处理多张图片。通过 <code>v-model:img-urls</code> 绑定图片地址数组，通过 <code>width</code>、<code>height</code> 设置每张图片的尺寸。设置 <code>sortable</code> 后，可在桌面端从拖动按钮开始按住左键拖拽图片排序；拖拽会更新绑定数组的顺序，不会触发 <code>file-remove</code>。<code>file-remove</code> 和 <code>file-preview</code> 事件都携带图片在数组中的索引。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$4, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$5, { code: unref(image_many_upload_default) }, null, _parent));
			_push(`<h2 id="file-upload">文件上传<a class="anchor-link" href="#file-upload" aria-label="文件上传"></a></h2><p> 使用 <code>BvFileUploader</code>，通过 <code>file-list</code> 传入文件对象数组，每项包含 <code>name</code> 和 <code>size</code>（字节）。默认单选，添加 <code>multiple</code> 可多选；组件会显示文件名、格式化大小、预览按钮和移除按钮。通过 <code>#trigger</code> 插槽提供单个根元素的触发内容，点击后打开文件选择器；<code>#tip</code> 插槽用于显示提示文字。<code>file-change</code> 事件参数是 <code>input</code> 元素，而非文件数组；组件不会自动更新 <code>file-list</code>，需在事件处理函数中维护列表。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$2, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$5, { code: unref(file_upload_default) }, null, _parent));
			_push(`<h2 id="manual-upload">手动上传<a class="anchor-link" href="#manual-upload" aria-label="手动上传"></a></h2><p> 使用 <a href="https://bootstrap-zh.cn/docs/5.3/forms/input-group/">Bootstrap 输入框组</a> 组合文件输入框与上传按钮，让用户确认文件后再提交。可参考以下示例处理提交逻辑。 </p><div class="docs-example">`);
			_push(ssrRenderComponent(_sfc_main$1, null, null, _parent));
			_push(`</div>`);
			_push(ssrRenderComponent(_sfc_main$5, { code: unref(manual_upload_default) }, null, _parent));
			_push(`<h2 id="api">组件 API<a class="anchor-link" href="#api" aria-label="组件 API"></a></h2><p> 单图片上传和多图片上传组件还支持 <code>width</code>（默认 <code>160px</code>）、<code>height</code>（默认 <code>160px</code>）和 <code>disabled</code>（默认 <code>false</code>），分别设置图片区域尺寸和禁用上传、删除、排序及预览操作。 </p><p> 三个上传器均提供 <code>#tip</code> 提示插槽，以及 <code>file-change</code>、<code>file-remove</code> 和 <code>file-preview</code> 事件。组件不会自动上传文件，也不会自动释放本地预览地址。 </p><div class="table-responsive"><table class="table align-middle"><thead><tr><th scope="col">组件</th><th scope="col">属性</th><th scope="col">说明</th></tr></thead><tbody><tr><td><code>BvImageOneUploader</code></td><td><code>img-url</code></td><td>String，默认 null。有图片地址时显示图片和删除按钮，否则显示上传按钮。</td></tr><tr><td><code>BvImageManyUploader</code></td><td><code>v-model:img-urls</code></td><td>String[]，默认 []。通过受控数组展示图片，移除和排序只修改数组；空数组时仍显示上传按钮。</td></tr><tr><td><code>BvImageManyUploader</code></td><td><code>sortable</code></td><td>Boolean，默认 false。提供排序拖动按钮，使用鼠标在桌面端操作，触摸设备上不适用。</td></tr><tr><td><code>BvFileUploader</code></td><td><code>file-list</code></td><td>Array，默认 []。每项至少包含 name 和 size，用于展示文件列表。</td></tr><tr><td><code>BvFileUploader</code></td><td><code>multiple</code></td><td>Boolean，默认 false。为 true 时允许一次选择多个文件，不需要再设置 input 的多个属性。</td></tr></tbody></table></div><p>下表列出三个上传器共有的事件，在模板中监听即可接收对应的参数。</p><div class="table-responsive"><table class="table align-middle"><thead><tr><th scope="col">事件</th><th scope="col">触发时机</th><th scope="col">参数</th></tr></thead><tbody><tr><td><code>file-change</code></td><td>用户通过文件选择器选择文件后。</td><td>原生 input 元素。从 input.files 读取本次选择的文件；空选时先检查，处理后可清空 input.value 以便再次选择同一文件。</td></tr><tr><td><code>file-remove</code></td><td>点击图片或文件条目上的删除按钮后。</td><td>多图片上传器传入图片索引；文件上传器传入条目索引；单图片上传器不传参数。</td></tr><tr><td><code>file-preview</code></td><td>点击已上传图片或文件条目的预览按钮后。</td><td>多图片上传器传入图片索引；文件上传器传入条目索引；单图片上传器不传参数。</td></tr></tbody></table></div><div class="docs-callout docs-callout-warning"><strong>使用提示：</strong>图片上传器不会展示图片加载错误；多图片上传器使用图片地址作为列表键，请为每张图使用唯一且稳定的地址，并考虑在移除或替换图片时释放通过 <code>URL.createObjectURL()</code> 创建的临时地址。<code>BvFileUploader</code> 仅支持通过 <code>#trigger</code> 插槽自定义触发内容；默认插槽和 <code>disabled</code> 属性不会被处理，触发按钮的禁用状态需自行控制。 </div>`);
			_push(ssrRenderComponent(_sfc_main$6, null, null, _parent));
			_push(`</article><nav${ssrRenderAttrs(mergeProps({
				class: "docs-toc",
				"aria-label": "本页目录"
			}, ssrGetDirectiveProps(_ctx, _directive_scrollspy)))}><ul><li><a href="#image-one-upload">单图片上传</a></li><li><a href="#image-many-upload">多图片上传</a></li><li><a href="#file-upload">文件上传</a></li><li><a href="#manual-upload">手动上传</a></li><li><a href="#api">组件 API</a></li></ul></nav><!--]-->`);
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("src/docs/forms/uploader/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
export { _sfc_main as default };
