---
name: bootstrap-v6-install
description: 将 Bootstrap 6 添加到项目并设置本地开发环境。适用于安装 Bootstrap、将 Bootstrap 添加到新项目或现有项目，或通过 CDN 或包管理器设置 Bootstrap 的 CSS 和 JavaScript 时。
guide: /getting-started/install
---

# 将 Bootstrap 6 添加到项目

本技能在用户的项目中设置 Bootstrap 6。选择与项目匹配的路径：**CDN** 用于无需构建步骤的最快开始，或**包管理器**（npm）用于自定义 Sass 和打包 JS。如需完整的特定打包器设置，请改用专门的 `bootstrap-npm`、`bootstrap-vite`、`bootstrap-webpack` 或 `bootstrap-parcel` 技能。

## 工作流

- [ ] 步骤 1：选择安装路径（CDN 还是包管理器）
- [ ] 步骤 2：安装 Bootstrap 和依赖
- [ ] 步骤 3：包含 Bootstrap 的 CSS
- [ ] 步骤 4：包含 Bootstrap 的 JavaScript
- [ ] 步骤 5：验证

---

## 步骤 1：选择安装路径

- **CDN** —— 无需构建步骤。最适合静态页面、演示和原型。跳到下面的 CDN 部分。
- **包管理器（npm）** —— 自定义 Bootstrap 的 Sass 令牌或 tree-shake JS 所需。需要 Node.js 和 Sass 编译器。继续 npm 部分。

Bootstrap 6 依赖两个可选的 peer 包：

- `@floating-ui/dom` —— 菜单、弹出框和工具提示的定位。不使用则可省略。
- `vanilla-calendar-pro` —— 日期选择器。不使用则可省略。

---

## 步骤 2 和 3（CDN）：通过 CDN 包含

在 `<head>` 中添加 Bootstrap 的 CSS，并在 `</body>` 关闭标签之前添加 JS bundle。该 bundle 包含 Floating UI 和 Vanilla Calendar Pro。

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Bootstrap demo</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-MKn5NWVBEuQXJE7TSKSgPUmMiSCmVTfCsR+VSSeQpHnoyJQZZFn/kBn+Ht5jZDPQ" crossorigin="anonymous">
  </head>
  <body>
    <div class="container py-4 px-3 mx-auto">
      <h1>Hello, Bootstrap!</h1>
      <button class="btn-solid theme-primary">Primary button</button>
    </div>
    <script type="module" src="https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/js/bootstrap.bundle.min.js" integrity="sha384-nvTESlo+YEEQtV+0niyh4qcsYAnwWHXQnIVFwYe7SwYQQyxkTkdWxkcGkhyraa5E" crossorigin="anonymous"></script>
  </body>
</html>
```

当你使用其他版本时，请从 Install 文档复制确切的 URL 和哈希值。绝不要猜测 SRI 哈希值。SRI 要正常工作，`crossorigin="anonymous"` 属性是必需的。

要单独加载 Floating UI 和 Vanilla Calendar Pro（负载更小），请使用非 bundle 的 JS 加导入映射：

```html
<script type="importmap">
{
  "imports": {
    "@floating-ui/dom": "https://cdn.jsdelivr.net/npm/@floating-ui/dom/+esm",
    "vanilla-calendar-pro": "https://cdn.jsdelivr.net/npm/vanilla-calendar-pro/+esm"
  }
}
</script>
<script type="module" src="https://cdn.jsdelivr.net/npm/bootstrap@6.0.0-alpha.2/dist/js/bootstrap.min.js" integrity="sha384-wGZcuA/a1tAECVtTlosaRE/NJbXzzkIgFwA3gIghQGd9C3ENH3UQtKHseJPjUa2w" crossorigin="anonymous"></script>
```

对于 CDN 设置，你已经完成 —— 跳到 **步骤 5：验证**。

---

## 步骤 2（npm）：安装

```sh
npm install bootstrap@6.0.0-alpha.2 @floating-ui/dom vanilla-calendar-pro
```

Bootstrap 6 需要 **Sass 编译器**（Dart Sass）和 **PostCSS/Autoprefixer** 才能与官方编译输出匹配。不支持 Node Sass。安装你的设置所需的构建工具，例如：

```sh
npm install --save-dev sass autoprefixer postcss postcss-cli
```

## 步骤 3（npm）：包含 Bootstrap 的 CSS

使用现代 `@use` 规则导入 Bootstrap 的源码 Sass（切勿使用 `@import` —— 它在 Dart Sass 中已被移除，且在 v6 中不受支持）：

```scss
// 导入 Bootstrap 的全部 CSS
@use "bootstrap/scss/bootstrap";
```

使用 `with ()` 语法自定义令牌。只包含你想更改的键 —— Bootstrap 会将覆盖与默认值合并：

```scss
@use "bootstrap/scss/bootstrap" with (
  $root-tokens: (
    --border-radius: .25rem,
    --spacer: 1.5rem,
  )
);
```

通过令牌映射（`$root-tokens` 和每个组件的 `$*-tokens` 映射）覆盖 CSS 自定义属性，遵循[自定义 › Sass](https://getbootstrap.com/docs/6.0/customize/sass/#compile-time-overrides)。在 Sass 中令牌名称书写时**不带前缀**（例如 `--border-radius`、`--spacer`）；Bootstrap 的 dist/CDN CSS 会运行 PostCSS 添加 `--bs-` 前缀，因此自行编译源码会保持它们无前缀。

使用 `--load-path=node_modules` 将 Sass 编译为 CSS，以便解析 `bootstrap`，然后通过 PostCSS 运行 Autoprefixer。

## 步骤 4（npm）：包含 Bootstrap 的 JavaScript

Bootstrap 6 JavaScript 仅支持 ESM。将所有插件导入到一个 `bootstrap` 对象上：

```js
import * as bootstrap from 'bootstrap'
```

或只导入你需要的内容以实现自动 tree-shaking：

```js
import { Tooltip, Toast, Popover } from 'bootstrap'
```

你也可以直接从其 `bootstrap/js/dist/` 下的文件导入单个插件。

使用打包器时，Floating UI 和 Vanilla Calendar Pro 会通过 Bootstrap 自动导入。

---

## 步骤 5：验证

1. 加载页面（或运行开发服务器），确认示例 `.btn-solid.theme-primary` 按钮和 `.container` 已被样式化 —— 这证明 Bootstrap 的 CSS 已加载。
2. 触发一个 JS 组件（例如工具提示或对话框），确认 JavaScript 加载时没有控制台错误。
3. 对于 CDN 设置，确认 `integrity` 哈希值与所链接的版本匹配（不匹配的哈希值会阻止文件加载）。
4. 如果 Sass 编译失败，确认你使用了 `@use`（而非 `@import`）并传入了 `--load-path=node_modules`。如果它报告未定义的 Bootstrap 变量或 mixin，添加 `bootstrap.` 命名空间（`bootstrap.$spacer`），或使用 `@use "bootstrap/scss/bootstrap" as *;` 加载 Bootstrap。
5. Bootstrap 6 需要支持 `oklch()` 和 `color-mix()` 的浏览器。