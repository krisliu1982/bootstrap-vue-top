---
name: bootstrap-vite
description: 在使用 Vite 的项目中包含并打包 Bootstrap 6 的 CSS 和 JavaScript。适用于使用 Vite 设置 Bootstrap、通过 Vite 打包 Bootstrap 的 Sass 和 JS，或创建基于 Vite 的 Bootstrap 项目时。
guide: /guides/vite
---

# 使用 Vite 的 Bootstrap 6

设置一个使用 Vite 打包的 Bootstrap 6 项目。需要 Node.js 和终端操作经验。

## 工作流

- [ ] 步骤 1：设置 npm 并安装依赖
- [ ] 步骤 2：创建项目结构
- [ ] 步骤 3：配置 Vite
- [ ] 步骤 4：导入 Bootstrap 的 CSS 和 JS
- [ ] 步骤 5：验证

---

## 步骤 1：设置 npm 并安装依赖

1. 创建项目并初始化 npm：

   ```sh
   mkdir my-project && cd my-project
   npm init -y
   ```

2. 安装 Vite：

   ```sh
   npm i --save-dev vite
   ```

3. 安装 Bootstrap 及其可选 peer 依赖（不使用菜单/弹出框/工具提示则省略 `@floating-ui/dom`；不使用日期选择器则省略 `vanilla-calendar-pro`）：

   ```sh
   npm i --save bootstrap@6.0.0-alpha.2 @floating-ui/dom vanilla-calendar-pro
   ```

4. 安装 Sass 以编译 Bootstrap 的源码：

   ```sh
   npm i --save-dev sass
   ```

---

## 步骤 2：创建项目结构

```sh
mkdir {src,src/js,src/scss}
touch src/index.html src/js/main.js src/scss/styles.scss vite.config.js
```

目标布局：

```text
my-project/
├── src/
│   ├── js/
│   │   └── main.js
│   ├── scss/
│   │   └── styles.scss
│   └── index.html
├── package-lock.json
├── package.json
└── vite.config.js
```

---

## 步骤 3：配置 Vite

1. `vite.config.js`：

   ```js
   import path from 'path'

   export default {
     root: path.resolve(__dirname, 'src'),
     build: {
       outDir: '../dist'
     },
     server: {
       port: 8080
     }
   }
   ```

2. `src/index.html` —— 加载入口模块：

   ```html
   <!doctype html>
   <html lang="en">
     <head>
       <meta charset="utf-8">
       <meta name="viewport" content="width=device-width, initial-scale=1">
       <title>Bootstrap w/ Vite</title>
       <script type="module" src="./js/main.js"></script>
     </head>
     <body>
       <div class="container py-4 px-3 mx-auto">
         <h1>Hello, Bootstrap and Vite!</h1>
         <button class="btn-solid theme-primary">Primary button</button>
       </div>
     </body>
   </html>
   ```

3. `package.json` —— 添加启动脚本：

   ```json
   {
     "scripts": {
       "start": "vite",
       "test": "echo \"Error: no test specified\" && exit 1"
     }
   }
   ```

4. 启动 Vite：

   ```sh
   npm start
   ```

---

## 步骤 4：导入 Bootstrap 的 CSS 和 JS

1. `src/scss/styles.scss` —— 使用 `@use` 导入源码 Sass（切勿使用 `@import`）：

   ```scss
   // 导入 Bootstrap 的全部 CSS
   @use "bootstrap/scss/bootstrap";
   ```

   要自定义，覆盖 Bootstrap 的 CSS 令牌映射（`$root-tokens`、`$*-tokens`）—— 参见[自定义 › Sass](https://getbootstrap.com/docs/6.0/customize/sass/#compile-time-overrides)。在 Sass 中令牌名称书写时无前缀；Bootstrap 的 dist/CDN CSS 通过 PostCSS 添加 `--bs-` 前缀，因此自行编译源码会保持它们无前缀。

2. `src/js/main.js` —— 加载 CSS 并导入 Bootstrap 的 JS。Floating UI 和 Vanilla Calendar Pro 通过 Bootstrap 自动导入：

   ```js
   // 先导入我们自定义的 CSS，再导入 Bootstrap 的全部 JS
   import '../scss/styles.scss'
   import * as bootstrap from 'bootstrap'
   ```

   只导入你需要的插件以减小 bundle 体积：

   ```js
   import { Tooltip, Toast, Popover } from 'bootstrap'
   ```

---

## 步骤 5：验证

1. 运行 `npm start` 并打开 `http://localhost:8080` —— `.container` 和 `.btn-solid.theme-primary` 按钮应当已被样式化。
2. 确认浏览器控制台没有模块解析错误（Bootstrap、Floating UI、Vanilla Calendar Pro）。
3. 触发一个 JS 组件（工具提示/对话框）以确认 JS bundle 正常工作。
4. Bootstrap 6 需要支持 `oklch()` 和 `color-mix()` 的浏览器。

如需只导入所用 Bootstrap 部分的优化构建，请参阅 [twbs/examples Vite 项目](https://github.com/twbs/examples/tree/main/vite)。