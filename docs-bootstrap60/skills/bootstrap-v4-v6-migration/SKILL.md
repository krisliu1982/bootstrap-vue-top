---
name: bootstrap-v4-v6-migration
description: 将项目从 Bootstrap 4 迁移到 Bootstrap 6。适用于从 Bootstrap 4 升级、跨越两个主版本，或跨 v4-to-v5 和 v5-to-v6 步骤更新 v4 类名、数据属性、表单和 JavaScript 时。
guide: /guides/migration
---

# Bootstrap v4 到 v6 迁移

没有从 v4 直达 v6 的路径。分两个阶段迁移 —— 先 v4 到 v5（本技能），再 v5 到 v6（`bootstrap-v5-v6-migration` 技能）。跳过中间阶段行不通，因为许多 v4 名称在 v5 中被重命名，而在 v6 中*再次*被重命名：`.text-primary` 只有在经过 v5 后才变成 `.fg-primary`，而 `.badge-primary` 经由 `.badge.bg-primary` 变成 `.badge.theme-primary`。

## 工作流

按顺序完成每个步骤。每完成一步后，在代码库中搜索剩余的 v4 模式，然后再继续。

- [ ] 步骤 1：规划两阶段迁移
- [ ] 步骤 2：v4 到 v5 —— 依赖、构建和 Sass
- [ ] 步骤 3：v4 到 v5 —— JavaScript
- [ ] 步骤 4：v4 到 v5 —— 类和属性
- [ ] 步骤 5：v5 到 v6 —— 交给 v6 迁移技能
- [ ] 步骤 6：验证

---

## 步骤 1：规划两阶段迁移

1. 在触碰 v6 之前，先让项目运行在 Bootstrap 5 上并**正常工作** —— 构建通过、页面渲染、测试全绿。将 v5 阶段作为独立的提交（或 PR）落地，可以在出问题时将两波重命名分开。
2. 先盘点你面对的情况。最耗时的 v4 特性是自定义表单、`.input-group-append` / `.input-group-prepend`、jumbotron、`.media` 对象、`.card-deck` / `.card-columns`，以及任何调用 Bootstrap 插件的 jQuery。
3. 单独决定 jQuery 的去留。Bootstrap 5 移除了对它的依赖，但你的应用可能为了其他用途仍在使用它；移除 Bootstrap 对它的依赖并不要求移除 jQuery 本身。
4. 注意浏览器下限。Bootstrap 5 放弃 IE。Bootstrap 6 要求 Chrome 和 Edge 130、Firefox 132，以及 macOS 和 iOS 上的 Safari 18。

---

## 步骤 2：v4 到 v5 —— 依赖、构建和 Sass

1. 更新依赖并移除 jQuery/Popper v1 这一对：

   ```sh
   npm i --save bootstrap@5 @popperjs/core
   npm uninstall popper.js
   ```

   `popper.js`（v1）由 `@popperjs/core`（v2）取代。Bootstrap 5 的 bundle 包含 Popper；独立的 `bootstrap.js` 则不含。

2. 将 Sass 编译器切换为 Dart Sass（`npm i --save-dev sass`）。不支持 Node Sass / LibSass。暂时继续使用 `@import` —— v5 仍在使用它；向 `@use` 的迁移发生在 v6 阶段。

3. Sass 映射不再自动合并。在 v4 中，向 `$theme-colors` 添加一个键就足够了；在 v5 中你必须定义完整映射，包括你要保留的键。

4. 更新重命名的函数和 mixin：

   | v4 | v5 |
   | --- | --- |
   | `color-yiq()` | `color-contrast()` |
   | `theme-color()`、`gray()` | 已移除 —— 直接引用 `$theme-colors` / `$grays` |
   | `theme-color-level()` | `tint-color()` / `shade-color()` |
   | `lighten()` / `darken()` | `tint-color()` / `shade-color()` |
   | `media-breakpoint-down(md)` | `media-breakpoint-down(lg)` —— 接收断点本身，而非下一级 |
   | `media-breakpoint-between(sm, md)` | `media-breakpoint-between(sm, lg)` —— 上界同样偏移 |

   断点参数的变化是静默的：不会报错，你的媒体查询只是偏移了一个断点。审计每一处调用。

5. 打印样式、`$enable-*` 标志和工具类 API 在 v5 中都改变了形状。如果你用 v4 mixin 生成了自定义工具类，请通过 v5 的 `$utilities` 映射重写它们。

---

## 步骤 3：v4 到 v5 —— JavaScript

1. 用 `bs` 为每个数据属性加命名空间。这是机械但影响广泛的更改：

   | v4 | v5 |
   | --- | --- |
   | `data-toggle` | `data-bs-toggle` |
   | `data-target` | `data-bs-target` |
   | `data-dismiss` | `data-bs-dismiss` |
   | `data-parent` | `data-bs-parent` |
   | `data-ride` | `data-bs-ride` |
   | `data-slide`、`data-slide-to` | `data-bs-slide`、`data-bs-slide-to` |
   | `data-spy` | `data-bs-spy` |
   | `data-backdrop`、`data-keyboard` | `data-bs-backdrop`、`data-bs-keyboard` |
   | `data-content`、`data-placement`、`data-trigger` | `data-bs-content`、`data-bs-placement`、`data-bs-trigger` |

   任何作为属性传递的选项都遵循相同规则：`data-<option>` 变成 `data-bs-<option>`。

2. 用构造函数或静态 getter 替换 jQuery 插件调用：

   ```js
   // v4
   $('#myModal').modal('show')
   $('#myTooltip').tooltip()

   // v5
   const modal = new bootstrap.Modal(document.querySelector('#myModal'))
   modal.show()

   bootstrap.Tooltip.getOrCreateInstance(document.querySelector('#myTooltip'))
   ```

3. 用原生监听器替换 jQuery 事件处理器。Bootstrap 5 派发原生 `CustomEvent`，因此 `$(el).on('shown.bs.modal', …)` 不再触发：

   ```js
   // v5
   document.querySelector('#myModal').addEventListener('shown.bs.modal', event => {
     // event.relatedTarget 替代 jQuery 事件中的 event.relatedTarget
   })
   ```

4. 较小的 API 重命名：

   - `_getInstance()` → `getInstance()`，并优先使用新的 `getOrCreateInstance()`。
   - 净化器选项 `whiteList` → `allowList`。
   - Tooltip 和 Popover 的 `title` / `content` 仍接受函数，但 `this` 不再是 jQuery 元素。

5. 如果你依赖 jQuery 的 `noConflict` 或 `$.fn.button('toggle')` 风格的调用，请针对类 API 重写它们 —— 已没有可垫片的 jQuery 接口。

---

## 步骤 4：v4 到 v5 —— 类和属性

### 方向性工具类变为逻辑属性（RTL 支持）

| v4 | v5 |
| --- | --- |
| `.ml-*`、`.mr-*` | `.ms-*`、`.me-*` |
| `.pl-*`、`.pr-*` | `.ps-*`、`.pe-*` |
| `.float-left`、`.float-right` | `.float-start`、`.float-end` |
| `.text-left`、`.text-right` | `.text-start`、`.text-end` |
| `.border-left`、`.border-right` | `.border-start`、`.border-end` |
| `.rounded-left`、`.rounded-right` | `.rounded-start`、`.rounded-end` |
| `.dropleft`、`.dropright` | `.dropstart`、`.dropend` |

响应式变体遵循相同的重命名（`.ml-md-3` → `.ms-md-3`）。

### 排版和辅助类

| v4 | v5 |
| --- | --- |
| `.font-weight-bold`、`-normal`、`-light`、`-bolder`、`-lighter` | `.fw-bold`、`.fw-normal`、`.fw-light`、`.fw-bolder`、`.fw-lighter` |
| `.font-italic` | `.fst-italic` |
| `.text-monospace` | `.font-monospace` |
| `.sr-only`、`.sr-only-focusable` | `.visually-hidden`、`.visually-hidden-focusable` |
| `.embed-responsive`、`.embed-responsive-16by9` | `.ratio`、`.ratio-16x9` |
| `.text-justify`、`.text-hide`、`.pre-scrollable` | 已移除 |
| `.rounded-sm`、`.rounded-lg` | `.rounded-1`、`.rounded-3` |

### 表单

这是 v4 到 v5 最大的一次重写：自定义表单控件被合并到标准类中。

| v4 | v5 |
| --- | --- |
| `.custom-select` | `.form-select` |
| `.custom-range` | `.form-range` |
| `.custom-file`、`.form-control-file` | `.form-control`（用于 `<input type="file">`） |
| `.form-control-range` | `.form-range` |
| `.custom-control.custom-checkbox` | `.form-check` |
| `.custom-control.custom-radio` | `.form-check` |
| `.custom-control.custom-switch` | `.form-check.form-switch` |
| `.custom-control-input` | `.form-check-input` |
| `.custom-control-label` | `.form-check-label` |
| `.custom-control-inline` | `.form-check-inline` |
| `.form-group` | 间距工具类，例如 `.mb-3` |
| `.form-row` | `.row` 加 gutter 工具类（`.g-*`） |
| `.form-inline` | 栅格或 flex 工具类（`.row .row-cols-lg-auto`、`.d-flex`） |
| 无类的 `<label>` | `<label class="form-label">` |

输入组失去其包装器：删除 `.input-group-append` 和 `.input-group-prepend`，并将 `.input-group-text`、按钮和控件作为 `.input-group` 的直接子元素放置。校验反馈也移出了已移除的包装器。

### 被移除或重构的组件

| v4 | v5 |
| --- | --- |
| `.jumbotron` | 已移除 —— 用 `.bg-*`、`.p-*`、`.rounded-*` 组合 |
| `.media` | 已移除 —— 使用 `.d-flex` 和 gap/margin 工具类 |
| `.card-deck`、`.card-columns` | 已移除 —— 使用栅格，或用于瀑布流的 CSS 列 |
| `.close` | `.btn-close`（删除 `&times;` 子元素；图标是背景图像） |
| `.badge-primary` 等 | `.badge` 加上 `.bg-primary` |
| `.badge-pill` | `.rounded-pill` |
| `.btn-block` | `.d-grid` 包装器（为堆叠按钮添加 `.gap-*`） |
| `.thead-light`、`.thead-dark` | `<thead>` 上的 `.table-light`、`.table-dark` |
| `.arrow`（工具提示/弹出框） | `.tooltip-arrow`、`.popover-arrow` |
| `.carousel-item-left`、`-right` | `.carousel-item-start`、`-end` |

徽章也失去了链接样式 —— `<a class="badge">` 不再获得悬停/焦点状态。

### 栅格、导航栏和导航

- `.no-gutters` → `.g-0`，gutter 现在由 `.g-*`、`.gx-*`、`.gy-*` 工具类控制。
- 存在一个新的 `xxl` 断点（1400px）；现有的 `xl` 类保持其含义。
- 导航栏现在需要在 `.navbar` 内有一个容器（`<nav class="navbar"><div class="container">…`）。
- 对于标签页和胶囊，`.active` 从 `.nav-item` 移到 `.nav-link`。`.nav-item` 作为包装器是可选的。
- `.dropdown-menu` 条目可以是 `<button>` 或 `<a>`；为纯文本添加了 `.dropdown-item-text`。

---

## 步骤 5：v5 到 v6 —— 交给 v6 迁移技能

一旦项目在 Bootstrap 5 上构建并渲染，就切换到 **`bootstrap-v5-v6-migration`** 技能并完成其步骤。在 v4 模式仍然存在时不要尝试那些重命名 —— 它的查找替换步骤假定是 v5 名称。

该阶段涵盖（除其他内容外）：

- `@import` 到 `@use`，以及从 Sass 标量到 CSS 令牌映射的转变（在 v6 中 `defaults()` 再次合并主题映射）
- Popper 到 Floating UI，以及为 Datepicker 添加 Vanilla Calendar Pro。bundle 构建包含两个 peer；独立构建将它们保留为外部依赖。
- `md:` 响应式前缀语法取代 `-md-` 中缀
- Modal 改为 Dialog，Offcanvas 改为 Drawer，Dropdown 改为 Menu。Dialog 和 Drawer 使用原生 `<dialog>` 元素。
- `.btn-primary` 改为 `.btn-solid .theme-primary`，`.text-*` 改为 `.fg-*`
- 仅 ESM 的 JavaScript，没有 `window.bootstrap` 全局
- 响应式堆栈、CSS Grid、导航栏、列表组、卡片组和堆叠表格的容器查询上下文

在开始之前，有两点 v4 时代的细节值得留意：你在步骤 4 中产生的 `.close` → `.btn-close` 元素在 v6 中保留该名称（但必须保持为空，没有子 SVG），而你现在编写的 `.form-check` 标记会被再次重建为 v6 的 `.check` / `.radio` / `.switch` 结构。

---

## 步骤 6：验证

1. 构建项目并在查看渲染输出之前修复编译错误。
2. 搜索遗留的 v4 模式：
   - `data-toggle=`、`data-target=`、`data-dismiss=`、`data-ride=`、`data-slide`、`data-spy=`（都应改为 `data-bs-*`）
   - `class="close"`、关闭按钮内的 `&times;`（应为 `.btn-close`）
   - `badge-`、`badge-pill`（应为 `.badge .bg-*` / `.rounded-pill`）
   - `custom-select`、`custom-control`、`custom-switch`、`custom-range`、`custom-file`
   - `form-group`、`form-row`、`form-inline`、`input-group-append`、`input-group-prepend`
   - `\bm[lr]-`、`\bp[lr]-`、`float-left`、`float-right`、`text-left`、`text-right`、`border-left`、`border-right`
   - `font-weight-`、`font-italic`、`text-monospace`
   - `no-gutters`、`sr-only`、`embed-responsive`、`jumbotron`、`media-body`、`card-deck`、`card-columns`、`btn-block`、`thead-light`、`thead-dark`、`pre-scrollable`、`text-justify`
   - Bootstrap 插件名称附近的 `\$(`, `jQuery(`（`.modal(`、`.tooltip(`、`.collapse(`）
   - `theme-color(`、`color-yiq(`、`theme-color-level(`、`media-breakpoint-down(`
3. 点击每个交互式组件 —— 数据属性重命名会静默失败，因此遗漏的 `data-toggle` 看起来像一个失效按钮而非错误。
4. 尤其要仔细检查表单：自定义控件、输入组和校验反馈都改变了结构。
5. 然后转到步骤 5，并为 v6 阶段重复这一纪律。