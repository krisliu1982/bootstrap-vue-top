---
name: bootstrap-webpack
description: 在使用 Webpack 的项目中包含并打包 Bootstrap 6 的 CSS 和 JavaScript。适用于使用 Webpack 设置 Bootstrap、为 Bootstrap 的 Sass 和 JS 配置 Webpack loader，或创建基于 Webpack 的 Bootstrap 项目时。
guide: /guides/webpack
---

# 使用 Webpack 的 Bootstrap 6

设置一个使用 Webpack 打包的 Bootstrap 6 项目，包括处理 Sass 所需的 loader。需要 Node.js 和终端操作经验。

## 工作流

- [ ] 步骤 1：设置 npm 并安装依赖
- [ ] 步骤 2：创建项目结构
- [ ] 步骤 3：配置 Webpack（样板 + 开发服务器）
- [ ] 步骤 4：设置 loader 并导入 Bootstrap
- [ ] 步骤 5：验证
- [ ] 步骤 6（可选）：生产环境优化

---

## 步骤 1：设置 npm 并安装依赖

1. 创建项目并初始化 npm：

   ```sh
   mkdir my-project && cd my-project
   npm init -y
   ```

2. 安装 Webpack 及其工具：

   ```sh
   npm i --save-dev webpack webpack-cli webpack-dev-server html-webpack-plugin
   ```

3. 安装 Bootstrap 及其可选 peer 依赖（不使用菜单/弹出框/工具提示则省略 `@floating-ui/dom`；不使用日期选择器则省略 `vanilla-calendar-pro`）：

   ```sh
   npm i --save bootstrap@6.0.0-alpha.2 @floating-ui/dom vanilla-calendar-pro
   ```

4. 安装打包 Bootstrap 的 CSS 所需的 loader 和 Sass/Autoprefixer：

   ```sh
   npm i --save-dev autoprefixer css-loader postcss-loader sass sass-loader style-loader
   ```

---

## 步骤 2：创建项目结构

```sh
mkdir {src,src/js,src/scss}
touch src/index.html src/js/main.js src/scss/styles.scss webpack.config.js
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
└── webpack.config.js
```

---

## 步骤 3：配置 Webpack

1. `webpack.config.js` —— 入口、输出和开发服务器：

   ```js
   'use strict'

   const path = require('path')
   const HtmlWebpackPlugin = require('html-webpack-plugin')

   module.exports = {
     mode: 'development',
     entry: './src/js/main.js',
     output: {
       filename: 'main.js',
       path: path.resolve(__dirname, 'dist')
     },
     devServer: {
       static: path.resolve(__dirname, 'dist'),
       port: 8080,
       hot: true
     },
     plugins: [
       new HtmlWebpackPlugin({ template: './src/index.html' })
     ]
   }
   ```

2. `src/index.html`：

   ```html
   <!doctype html>
   <html lang="en">
     <head>
       <meta charset="utf-8">
       <meta name="viewport" content="width=device-width, initial-scale=1">
       <title>Bootstrap w/ Webpack</title>
     </head>
     <body>
       <div class="container py-4 px-3 mx-auto">
         <h1>Hello, Bootstrap and Webpack!</h1>
         <button class="btn-solid theme-primary">Primary button</button>
       </div>
     </body>
   </html>
   ```

3. `package.json` —— 添加脚本：

   ```json
   {
     "scripts": {
       "start": "webpack serve",
       "build": "webpack build --mode=production",
       "test": "echo \"Error: no test specified\" && exit 1"
     }
   }
   ```

4. 启动 Webpack：

   ```sh
   npm start
   ```

---

## 步骤 4：设置 loader 并导入 Bootstrap

1. 将 `module.rules` loader 链添加到 `webpack.config.js`（顺序很重要：`sass-loader` 编译，`postcss-loader` 运行 Autoprefixer，`css-loader` 解析导入，`style-loader` 注入 CSS）：

   ```js
   'use strict'

   const path = require('path')
   const autoprefixer = require('autoprefixer')
   const HtmlWebpackPlugin = require('html-webpack-plugin')

   module.exports = {
     mode: 'development',
     entry: './src/js/main.js',
     output: {
       filename: 'main.js',
       path: path.resolve(__dirname, 'dist')
     },
     devServer: {
       static: path.resolve(__dirname, 'dist'),
       port: 8080,
       hot: true
     },
     plugins: [
       new HtmlWebpackPlugin({ template: './src/index.html' })
     ],
     module: {
       rules: [
         {
           test: /\.(scss)$/,
           use: [
             { loader: 'style-loader' },
             { loader: 'css-loader' },
             {
               loader: 'postcss-loader',
               options: {
                 postcssOptions: {
                   plugins: [
                     autoprefixer
                   ]
                 }
               }
             },
             { loader: 'sass-loader' }
           ]
         }
       ]
     }
   }
   ```

2. `src/scss/styles.scss` —— 使用 `@use` 导入源码 Sass（切勿使用 `@import`）：

   ```scss
   // 导入 Bootstrap 的全部 CSS
   @use "bootstrap/scss/bootstrap";
   ```

   要自定义，覆盖 Bootstrap 的 CSS 令牌映射（`$root-tokens`、`$*-tokens`）—— 参见[自定义 › Sass](https://getbootstrap.com/docs/6.0/customize/sass/#compile-time-overrides)。在 Sass 中令牌名称书写时无前缀；Bootstrap 的 dist/CDN CSS 通过 PostCSS 添加 `--bs-` 前缀，因此自行编译源码会保持它们无前缀。

3. `src/js/main.js` —— 加载 CSS 并导入 Bootstrap 的 JS。Floating UI 和 Vanilla Calendar Pro 通过 Bootstrap 自动导入：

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
2. 确认控制台没有模块解析或 loader 错误。
3. 触发一个 JS 组件（工具提示/对话框）以确认 JS bundle 正常工作。
4. Bootstrap 6 需要支持 `oklch()` 和 `color-mix()` 的浏览器。

---

## 步骤 6（可选）：生产环境优化

并非可正常工作设置所必需；仅在需要时应用。

- **将 CSS 提取到文件**（用于严格的 CSP 或避免 JS bundle 过大）：安装 `mini-css-extract-plugin`，将 `style-loader` 替换为 `miniCssExtractPlugin.loader`，添加该插件，然后在 HTML 中链接生成的 `dist/main.css`。
- **提取内联 SVG**：Bootstrap 的 CSS 通过内联 `data:` URI 引用 SVG。如果你的 CSP 阻止 `data:` 图像，添加一个匹配 `mimetype: 'image/svg+xml'` / `scheme: 'data'` 的 Webpack 资源模块规则，并设置 `type: 'asset/resource'`，将它们作为文件输出。

完整参考请参阅 [twbs/examples Webpack 项目](https://github.com/twbs/examples/tree/main/webpack)。