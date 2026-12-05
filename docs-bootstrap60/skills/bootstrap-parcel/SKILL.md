---
name: bootstrap-parcel
description: 在使用 Parcel 的项目中包含并打包 Bootstrap 6 的 CSS 和 JavaScript。适用于使用 Parcel 设置 Bootstrap、通过 Parcel 打包 Bootstrap 的 Sass 和 JS，或创建基于 Parcel 的 Bootstrap 项目时。
guide: /guides/parcel
---

# 使用 Parcel 的 Bootstrap 6

设置一个使用 Parcel 打包的 Bootstrap 6 项目。Parcel 是零配置的，并在检测到语言转换器（如 Sass）时自动安装它们。需要 Node.js 和终端操作经验。

## 工作流

- [ ] 步骤 1：设置 npm 并安装依赖
- [ ] 步骤 2：创建项目结构
- [ ] 步骤 3：配置 Parcel（HTML + npm 脚本）
- [ ] 步骤 4：导入 Bootstrap 的 CSS 和 JS
- [ ] 步骤 5：验证

---

## 步骤 1：设置 npm 并安装依赖

1. 创建项目并初始化 npm：

   ```sh
   mkdir my-project && cd my-project
   npm init -y
   ```

2. 安装 Parcel：

   ```sh
   npm i --save-dev parcel
   ```

3. 安装 Bootstrap 及其可选 peer 依赖（不使用菜单/弹出框/工具提示则省略 `@floating-ui/dom`；不使用日期选择器则省略 `vanilla-calendar-pro`）：

   ```sh
   npm i --save bootstrap@6.0.0-alpha.2 @floating-ui/dom vanilla-calendar-pro
   ```

Parcel 在检测到 `.scss` 时会自动安装 [Sass 插件](https://parceljs.org/languages/sass/)。要手动安装：`npm i --save-dev @parcel/transformer-sass`。

---

## 步骤 2：创建项目结构

```sh
mkdir {src,src/js,src/scss}
touch src/index.html src/js/main.js src/scss/styles.scss
```

目标布局（Parcel 无需配置文件）：

```text
my-project/
├── src/
│   ├── js/
│   │   └── main.js
│   ├── scss/
│   │   └── styles.scss
│   └── index.html
├── package-lock.json
└── package.json
```

---

## 步骤 3：配置 Parcel

1. `src/index.html` —— 直接链接 Sass 和 JS 入口点（Parcel 会解析并打包它们）：

   ```html
   <!doctype html>
   <html lang="en">
     <head>
       <meta charset="utf-8">
       <meta name="viewport" content="width=device-width, initial-scale=1">
       <title>Bootstrap w/ Parcel</title>
       <link rel="stylesheet" href="scss/styles.scss">
       <script type="module" src="js/main.js"></script>
     </head>
     <body>
       <div class="container py-4 px-3 mx-auto">
         <h1>Hello, Bootstrap and Parcel!</h1>
         <button class="btn-solid theme-primary">Primary button</button>
       </div>
     </body>
   </html>
   ```

2. `package.json` —— 添加启动脚本：

   ```json
   {
     "scripts": {
       "start": "parcel serve src/index.html --public-url / --dist-dir dist",
       "test": "echo \"Error: no test specified\" && exit 1"
     }
   }
   ```

3. 启动 Parcel：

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

2. `src/js/main.js` —— 导入 Bootstrap 的 JS。Floating UI 和 Vanilla Calendar Pro 通过 Bootstrap 自动导入：

   ```js
   // 导入 Bootstrap 的全部 JS
   import * as bootstrap from 'bootstrap'
   ```

   只导入你需要的插件以减小 bundle 体积：

   ```js
   import { Tooltip, Toast, Popover } from 'bootstrap'
   ```

---

## 步骤 5：验证

1. 运行 `npm start` 并打开所提供的 URL —— `.container` 和 `.btn-solid.theme-primary` 按钮应当已被样式化。
2. 确认 Parcel 已安装 Sass 转换器（没有 `.scss` 构建错误），并且控制台没有模块错误。
3. 触发一个 JS 组件（工具提示/对话框）以确认 JS bundle 正常工作。
4. Bootstrap 6 需要支持 `oklch()` 和 `color-mix()` 的浏览器。

如需只导入所用 Bootstrap 部分的优化构建，请参阅 [twbs/examples Parcel 项目](https://github.com/twbs/examples/tree/main/parcel)。