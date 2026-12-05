---
name: bootstrap-v5-v6-migration
description: 将项目从 Bootstrap 5 迁移到 Bootstrap 6。适用于从 Bootstrap 5 升级、迁移 v5 到 v6，或将 v5 类名、组件、Sass 或 JavaScript 更新到最新版本时。对于 Bootstrap 4 项目，请先从 v4-to-v6 迁移技能开始。
guide: /guides/migration
---

# Bootstrap v5 到 v6 迁移

## 工作流

按顺序完成每个步骤。每完成一步后，在代码库中搜索剩余的 v5 模式，然后再继续。

- [ ] 步骤 1：更新依赖和构建设置
- [ ] 步骤 2：重命名 CSS 类和数据属性
- [ ] 步骤 3：重构组件 HTML
- [ ] 步骤 4：更新 JavaScript
- [ ] 步骤 5：更新 Sass
- [ ] 步骤 6：验证

---

## 步骤 1：依赖与构建

1. 更新 `package.json`：`"bootstrap": "6.0.0-alpha.2"`
2. 用 `@floating-ui/dom` 替换 `@popperjs/core`
3. 如果使用 Datepicker，添加 peer 依赖 `vanilla-calendar-pro`
4. Sass：将所有 `@import` 替换为 `@use`（不再支持 Node Sass）

`bootstrap.bundle.js` 包含 Floating UI 和 Vanilla Calendar Pro。独立的 `bootstrap.js` 将两个 peer 依赖保留为外部依赖。直接在浏览器中加载独立构建需要导入映射。

```scss
// v5
@import "bootstrap/scss/bootstrap";

// v6
@use "bootstrap/scss/bootstrap";

// v6 带覆盖 —— 通过令牌映射自定义 CSS 令牌
@use "bootstrap/scss/bootstrap" with (
  $root-tokens: (
    --spacer: 1rem,
  )
);
```

通过覆盖 CSS 令牌映射来自定义 —— `$root-tokens` 用于全局令牌，每个组件的 `$*-tokens` 映射用于组件令牌 —— 而不是遗留的 Sass 标量。参见[自定义 › Sass](https://getbootstrap.com/docs/6.0/customize/sass/#compile-time-overrides)。在 Sass 中令牌名称书写时**不带前缀**（例如 `--spacer`、`--border-radius`）；Bootstrap 的 dist/CDN CSS 会运行 PostCSS 添加 `--bs-` 前缀（`--bs-spacer`），因此当你自行编译源码时，属性保持无前缀。

`@use` 不会像 `@import` 那样把 Bootstrap 的成员放入全局作用域。对 Bootstrap 变量、函数或 mixin 的裸 v5 引用会以 "Undefined variable"、"Undefined function" 或 "Undefined mixin" 失败。用 `bootstrap` 命名空间给它们加前缀，或用 `as *` 加载 Bootstrap 以保留 v5 名称。

```scss
// v5
@import "bootstrap/scss/bootstrap";
.custom { padding: $spacer * .5; }
@include media-breakpoint-down(sm) { .custom { display: none; } }

// v6 —— 带命名空间
@use "bootstrap/scss/bootstrap";
.custom { padding: bootstrap.$spacer * .5; }
@include bootstrap.media-breakpoint-down(sm) { .custom { display: none; } }

// v6 —— 用 `as *` 保留 v5 名称
@use "bootstrap/scss/bootstrap" as *;
.custom { padding: $spacer * .5; }
@include media-breakpoint-down(sm) { .custom { display: none; } }
```

每个使用 Bootstrap 成员的文件都需要自己的 `@use`。参见[自定义 › Sass](https://getbootstrap.com/docs/6.0/customize/sass/#variables-functions-and-mixins)。

---

## 步骤 2：CSS 类和属性重命名

### 响应式和状态前缀语法

v6 将断点和伪状态从中缀/后缀改为带冒号的前缀。还将 `xxl` 重命名为 `2xl`。

**模式：** `.{class}-{bp}-{value}` 变为 `.{bp}:{class}-{value}`，`.{class}-{bp}` 变为 `.{bp}:{class}`

| v5 | v6 |
| --- | --- |
| `.d-md-none`、`.p-lg-3` | `.md:d-none`、`.lg:p-3` |
| `.col-md-6` | `.md:col-6` |
| `.row-cols-md-3` | `.md:row-cols-3` |
| `.offset-md-2` | `.md:offset-2` |
| `.g-md-3`、`.gx-md-3` | `.md:g-3`、`.md:gx-3` |
| `.g-col-md-4` | `.md:g-col-4` |
| `.container-sm` | `.sm:container` |
| `.navbar-expand-md` | `.md:navbar-expand` |
| `.offcanvas-md` | `.md:drawer` |
| `.table-responsive-md` | `.md:table-responsive` |
| `.list-group-horizontal-md` | `.md:list-group-horizontal` |
| `.sticky-md-top` | `.md:sticky-top` |
| `.vstack-md` | `.md:vstack` |
| `.dialog-fullscreen-sm-down` | `.sm-down:dialog-fullscreen` |
| `.d-print-none` | `.print:d-none` |
| `.opacity-50-hover` | `.hover:opacity-50` |

前缀并不标识查询类型。工具类、栅格列、容器、抽屉和响应式表格使用视口查询。堆栈、CSS Grid 列、导航栏展开、水平列表组、卡片组和堆叠表格使用容器查询。添加每个组件文档所要求的查询容器。

### 组件重命名

有三个组件被完全重命名。跨类、数据属性、事件、JS 导入和 CSS 变量查找替换这些前缀。

#### Modal -> Dialog

| 范围 | v5 | v6 |
| --- | --- | --- |
| 类 | `.modal`、`.modal-header/body/footer/title` | `.dialog`、`.dialog-header/body/footer/title` |
| 尺寸 | `.modal-sm/lg/xl/fullscreen` | `.dialog-sm/lg/xl/fullscreen` |
| 数据属性 | `data-bs-toggle="modal"`、`data-bs-dismiss="modal"` | `data-bs-toggle="dialog"`、`data-bs-dismiss="dialog"` |
| JS 导出 | `Modal` | `Dialog` |
| 事件 | `*.bs.modal` | `*.bs.dialog` |
| CSS 变量 | `--modal-*` | `--dialog-*` |
| body 类 | `<body>` 上的 `.modal-open` | `<html>` 上的 `.dialog-open` |

完全移除 `.modal-dialog` 和 `.modal-content` 包装器 —— 参见步骤 3。

#### Offcanvas -> Drawer

| 范围 | v5 | v6 |
| --- | --- | --- |
| 类 | `.offcanvas`、`.offcanvas-start/end/top/bottom/header/body/title` | `.drawer`、`.drawer-start/end/top/bottom/header/body/title` |
| 数据属性 | `data-bs-toggle="offcanvas"`、`data-bs-dismiss="offcanvas"` | `data-bs-toggle="drawer"`、`data-bs-dismiss="drawer"` |
| JS 导出 | `Offcanvas` | `Drawer` |
| 事件 | `*.bs.offcanvas` | `*.bs.drawer` |
| CSS 变量 | `--offcanvas-*` | `--drawer-*` |
| Sass | `$zindex-offcanvas` | `$zindex-drawer` |

#### Dropdown -> Menu

| 范围 | v5 | v6 |
| --- | --- | --- |
| 类 | `.dropdown-menu`、`.dropdown-item`、`.dropdown-divider`、`.dropdown-header` | `.menu`、`.menu-item`、`.menu-divider`、`.menu-header` |
| 数据属性 | `data-bs-toggle="dropdown"` | `data-bs-toggle="menu"` |
| JS 导出 | `Dropdown` | `Menu` |
| 事件 | `*.bs.dropdown` | `*.bs.menu` |
| Sass | `$zindex-dropdown` | `$zindex-menu` |

另外移除：`.dropdown-toggle`（不再需要）、`.dropdown` 包装器、`.dropdown-toggle-split`。新标记参见步骤 3。

### 按钮和徽章变体 -> 主题令牌

按颜色的类被变体 + `.theme-*` 组合取代。内置主题键是 `primary`、`accent`、`success`、`danger`、`warning`、`info`、`inverse` 和 `secondary`。将两个类应用于同一元素。

| v5 | v6 |
| --- | --- |
| `.btn-primary` | `class="btn-solid theme-primary"` |
| `.btn-outline-primary` | `class="btn-outline theme-primary"` |
| `.alert-primary` | `class="alert theme-primary"` |
| `.badge.bg-primary` | `class="badge theme-primary"` |

新的按钮变体：`.btn-solid`、`.btn-outline`、`.btn-subtle`、`.btn-text`、`.btn-styled`、`.btn-link`。

在嵌套的子树中使用 `.theme-reset`，可丢弃继承的 `--theme-*` 令牌并恢复为组件默认值。

没有 `.theme-light` 或 `.theme-dark` 类。请手动审查 v5 的浅色和深色变体。视情况使用中性表面工具类、颜色模式或 `.theme-inverse`。

### 占位符动画

使用 `.placeholder-wave` 作为标准加载动画。当你想要旧的透明度动画时，用 `.placeholder-pulse` 替换 `.placeholder-glow`。`.placeholder-glow` 保留为兼容性别名。

### 工具类重命名

| v5 | v6 |
| --- | --- |
| `.text-primary`、`.text-danger` 等 | `.fg-primary`、`.fg-danger` 等 |
| `.text-muted` | `.fg-secondary` |
| `.mh-*` | `.max-h-*` |
| `.mw-*` | `.max-w-*` |
| `.form-select` | `.form-control`（用于 `<select>`） |
| `.clearfix` | `.d-flow-root` |
| `.has-validation` | 移除（不再需要） |
| `.lh-base` | `.lh-md` |
| `.text-bg-primary` | `class="bg-primary fg-contrast-primary"` |
| `.link-offset-*`、`.link-underline-*` | `.underline-offset-*`、`.underline-*` |

移除 `.display-1` 到 `.display-6` 以及 `.lead`。用 `.fs-*` 和 `.fw-*` 工具类组合它们的样式。审查 `.bg-light`、`.bg-dark` 和 `.bg-body-*`；使用迁移指南中描述的 v6 中性表面和颜色模式。

### 字号类

v6 用尺码名称（升序）取代数字刻度。完整的 v6 刻度是 `xs sm md lg xl 2xl 3xl 4xl 5xl 6xl`。下面的 rem 值是 **v5** 尺寸，仅为帮助你匹配各类。

| v5（尺寸） | v6 |
| --- | --- |
| `.fs-1`（2.5rem） | `.fs-4xl` |
| `.fs-2`（2rem） | `.fs-3xl` |
| `.fs-3`（1.75rem） | `.fs-2xl` |
| `.fs-4`（1.5rem） | `.fs-xl` |
| `.fs-5`（1.25rem） | `.fs-lg` |
| `.fs-6`（1rem） | `.fs-md` |

注意：在 v6 中，`lg` 及更大是**流式 `clamp()` 值**，在最小值和最大值之间随视口缩放（例如 `4xl` 是 `clamp(2.25rem, 1.75rem + 2.5vw, 3rem)`）；`xs`/`sm`/`md` 保持固定。因此尺寸不会与 v5 完全一致 —— 映射保留的是相对刻度，而非精确的 rem。

### Spacer 尺度

键 2-5 的值已改变。要保留 v5 间距：`.p-2`（0.5rem）-> `.p-3`、`.p-3`（1rem）-> `.p-5`、`.p-4`（1.5rem）-> `.p-7`、`.p-5`（3rem）-> `.p-12`。

| 键 | v5 | v6 |
| --- | --- | --- |
| 2 | `0.5rem` | `0.375rem` |
| 3 | `1rem` | `0.5rem` |
| 4 | `1.5rem` | `0.75rem` |
| 5 | `3rem` | `1rem` |
| 6-12 | — | 从 `1.25rem` 到 `3rem`，以 `0.25rem` 为步长 |

负外边距仅限于 `.ms--1`、`.ms--2`、`.me--1`、`.me--2`（`-0.25rem`、`-0.5rem`）。v5 的 `.m*-n*` 类（例如 `.mt-n1`、`.ms-n3`）已不存在：使用其中之一或自定义样式。

### 表单校验

| v5 | v6 |
| --- | --- |
| `<form>` 上的 `.needs-validation` | `<form>` 上的 `data-bs-validate` |
| 通过 JS 添加的 `.was-validated` | 移除 —— `:user-invalid` 会处理它 |
| `<div class="valid-tooltip">` | `<div class="tooltip valid-tooltip">` |
| `<div class="invalid-tooltip">` | `<div class="tooltip invalid-tooltip">` |

---

## 步骤 3：结构性 HTML 变更

这些组件有了根本上的新标记，而不仅仅是类重命名。

### Dialog（原 Modal）

移除 `.modal-dialog` 和 `.modal-content` 包装器。使用单个 `<dialog>` 元素。背景现在使用原生的 `::backdrop`。

```html
<!-- v5 -->
<div class="modal" tabindex="-1">
  <div class="modal-dialog">
    <div class="modal-content">
      <div class="modal-header">
        <h5 class="modal-title">Title</h5>
        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
      </div>
      <div class="modal-body">Content</div>
      <div class="modal-footer">
        <button class="btn btn-secondary" data-bs-dismiss="modal">Close</button>
      </div>
    </div>
  </div>
</div>

<!-- v6 -->
<dialog class="dialog" id="exampleDialog">
  <div class="dialog-header">
    <h5 class="dialog-title">Title</h5>
    <button type="button" class="btn-close" data-bs-dismiss="dialog" aria-label="Close"></button>
  </div>
  <div class="dialog-body">Content</div>
  <div class="dialog-footer">
    <button class="btn-solid theme-secondary" data-bs-dismiss="dialog">Close</button>
  </div>
</dialog>
```

### Drawer（原 Offcanvas）

使用原生 `<dialog>` 元素。仅重命名的 `<div class="drawer">` 不起作用。

```html
<!-- v5 -->
<div class="offcanvas offcanvas-start" id="menu">...</div>

<!-- v6 -->
<dialog class="drawer drawer-start" id="menu">...</dialog>
```

对于响应式导航栏，将 `data-bs-toggle="collapse"` 改为 `data-bs-toggle="drawer"`。用包含 `.drawer-header` 和 `.drawer-body` 的 `<dialog class="drawer">` 替换 `.collapse.navbar-collapse`。将 `.navbar-expand-md` 重命名为 `.md:navbar-expand`，并移除 `.navbar-light` 或 `.navbar-dark`。

### Accordion

用原生 `<details>`/`<summary>` 替换 Collapse JS。`name` 属性创建互斥组（取代 `data-bs-parent`）。在 `<summary>` 内添加 `.accordion-icon` SVG。移除 `.accordion-button` 和 `.accordion-collapse`。新修饰符：`.accordion-sm` 用于紧凑的内边距和字体，`.accordion-gap` 将条目间距化为独立的圆角卡片。

```html
<!-- v5 -->
<div class="accordion" id="myAccordion">
  <div class="accordion-item">
    <h2 class="accordion-header">
      <button class="accordion-button" data-bs-toggle="collapse" data-bs-target="#collapseOne">
        Item 1
      </button>
    </h2>
    <div id="collapseOne" class="accordion-collapse collapse show" data-bs-parent="#myAccordion">
      <div class="accordion-body">Content</div>
    </div>
  </div>
</div>

<!-- v6 -->
<div class="accordion">
  <details class="accordion-item" name="myAccordion" open>
    <summary class="accordion-header">
      Item 1
      <svg class="accordion-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="m2 5 6 6 6-6"/></svg>
    </summary>
    <div class="accordion-body">Content</div>
  </details>
</div>
```

### Cards

审查卡片标记和任何自定义卡片 CSS。v6 更改了卡片边框、布局和若干辅助类。

- `.card` 拥有背景、外边框、圆角、阴影和高度。页眉和页脚只绘制它们的分隔边框。
- `.card-body` 是可选的。它现在是一个 flex 列，移除直接子元素的块级外边距并使用 `--card-body-gap` 进行间距。为水平 body 添加 `.flex-row`。
- 在卡片内的列表组上保留 `.list-group-flush`。不要添加 `.card-list`；该类不可用。
- `.card-title` 和 `.card-text` 不再添加样式。仅将它们保留为项目钩子。`.card-subtitle` 仍会减小副标题上方的间距。
- `.card-link` 已移除。当你需要一行链接时，使用普通链接和 flex 或 gap 工具类。
- 使用 `.card-row` 表示水平卡片。使用 `.card-subtle` 或 `.card-translucent` 表示新的视觉变体。
- 卡片组现在使用容器查询。在父元素上添加 `.contains-inline`，否则卡片会保持堆叠。

### Menu（原 Dropdown）

移除 `.dropdown` 包装器和 `.dropdown-toggle`。将 `<ul><li><a>` 扁平化为 `<div><a>`。切换器和 `.menu` 是兄弟元素。

```html
<!-- v5 -->
<div class="dropdown">
  <button class="btn dropdown-toggle" data-bs-toggle="dropdown">Menu</button>
  <ul class="dropdown-menu">
    <li><a class="dropdown-item" href="#">Action</a></li>
    <li><hr class="dropdown-divider"></li>
    <li><a class="dropdown-item" href="#">Other</a></li>
  </ul>
</div>

<!-- v6 -->
<button class="btn-solid theme-secondary" data-bs-toggle="menu">Menu</button>
<div class="menu">
  <a class="menu-item" href="#">Action</a>
  <hr class="menu-divider">
  <a class="menu-item" href="#">Other</a>
</div>
```

### 关闭按钮

标记**不**变 —— `.btn-close` 保持为空元素。**不要**添加子 SVG（那会双重渲染图标）。变化在内部：v6 用 CSS `mask`（`--btn-close-icon`）在 `background-color: currentcolor` 之上绘制图标，因此按钮现在继承当前文本 `color`，而非固定图像。

```html
<!-- v5 和 v6 —— 标记相同 -->
<button type="button" class="btn-close" aria-label="Close"></button>
```

因为图标是 `currentcolor`，v5 的 `.btn-close-white` 变体**已移除** —— 要获得浅色关闭按钮，请设置文本颜色（例如将其置于深色 `.theme-*` 上下文中，或添加 `.fg-*` / `color` 工具类）。

### Checkbox

直接在 `<input>` 上应用 `.check`。没有包装器，也没有内联 SVG —— 标记是 `::before` 上的 CSS `mask`。单选按钮（`.radio`）遵循相同模式。开关在输入周围保留 `.switch` 包装器。

```html
<!-- v5 -->
<div class="form-check">
  <input class="form-check-input" type="checkbox" id="check1">
  <label class="form-check-label" for="check1">Check me</label>
</div>

<!-- v6 -->
<div class="form-field">
  <input type="checkbox" id="check1" class="check">
  <label for="check1">Check me</label>
</div>
```

单选和开关的等价写法：

```html
<!-- v6 单选 -->
<div class="form-field">
  <input type="radio" id="radio1" class="radio">
  <label for="radio1">Pick me</label>
</div>

<!-- v6 开关 -->
<div class="form-field">
  <div class="switch">
    <input type="checkbox" id="switch1" role="switch" switch>
  </div>
  <label for="switch1">Toggle me</label>
</div>
```

### 切换按钮

输入现在嵌套在标签内。`.btn-check` 放在标签上。无需 `id`/`for`。

```html
<!-- v5 -->
<input type="checkbox" class="btn-check" id="toggle1" autocomplete="off">
<label class="btn btn-outline-primary" for="toggle1">Toggle</label>

<!-- v6 -->
<label class="btn-check btn-solid theme-primary">
  <input type="checkbox" autocomplete="off">
  Toggle
</label>
```

### Range

`.form-range` 现在是一个包装器和一个 JavaScript 钩子。将该类从输入移到包装器上，并给输入添加 `.form-range-input`。

```html
<!-- v5 -->
<input type="range" class="form-range">

<!-- v6 -->
<div class="form-range">
  <input type="range" class="form-range-input">
</div>
```

### Breadcrumbs

在 `<a>` 元素上添加 `.breadcrumb-link`。在条目之间添加空的 `.breadcrumb-divider` 分隔符（取代 `::before` 伪元素）。空分隔符通过 CSS mask 渲染一个默认的箭头符号。默认底部外边距已移除（v5 使用 `$spacer`）。

```html
<!-- v5 -->
<ol class="breadcrumb">
  <li class="breadcrumb-item"><a href="#">Home</a></li>
  <li class="breadcrumb-item active">Library</li>
</ol>

<!-- v6 -->
<ol class="breadcrumb">
  <li class="breadcrumb-item"><a class="breadcrumb-link" href="#">Home</a></li>
  <li class="breadcrumb-divider"></li>
  <li class="breadcrumb-item"><a class="breadcrumb-link active" href="#">Library</a></li>
</ol>
```

---

## 步骤 4：JavaScript

### 仅 ESM

所有 dist 文件现在都是 ES 模块。不再有 UMD bundle 或 `window.bootstrap` 全局。

```html
<!-- v5 -->
<script src="bootstrap.bundle.min.js"></script>

<!-- v6 -->
<script type="module" src="bootstrap.bundle.min.js"></script>
```

用导入替换全局命名空间访问：

```js
// v5 —— 全局命名空间
const tooltip = bootstrap.Tooltip.getOrCreateInstance(el)
```

```js
// v6 —— 显式导入
import { Tooltip } from './bootstrap.bundle.min.js'

const tooltip = Tooltip.getOrCreateInstance(el)
```

在你添加 `type="module"` 之后，data API 初始化仍会自动运行。应用本技能中的组件和数据属性重命名。打包器导入（`import { X } from 'bootstrap'`）与之前一样工作。

bundle 构建包含 Floating UI 和 Vanilla Calendar Pro。独立构建需要已安装的 peer 或浏览器导入映射。

### 重命名的 JS 导出

| v5 | v6 |
| --- | --- |
| `Modal` | `Dialog` |
| `Offcanvas` | `Drawer` |
| `Dropdown` | `Menu` |

### Popper -> Floating UI

用 `@floating-ui/dom` 替换 `@popperjs/core`。在 Tooltip、Popover 和 Menu 上将 `popperConfig` 选项重命名为 `floatingConfig`。

### 生命周期方法返回 promise

`show()`、`hide()`、`toggle()` 和 `close()` 现在返回一个在过渡结束时解析的 promise。你可以 `await` 它们，而无需监听 `shown.bs.*` / `hidden.bs.*`。事件仍会触发。

悬停和焦点工具提示在指针或焦点位于提示本身之上时保持打开（WCAG 1.4.13）。按 Escape 或离开触发器和提示以隐藏它。

弹出式日期选择器在外部交互、按下 <kbd>Escape</kbd> 或焦点离开输入和日历时关闭。

### TypeScript 声明

Bootstrap 的源码现在是 TypeScript。包包含类型声明，因此移除 `@types/bootstrap`。深层 `.js` 导入解析为编译后的 `js/dist` 文件。

### 已移除

- jQuery 支持
- `bootstrap.esm.js` / `bootstrap.esm.min.js` —— 使用 `bootstrap.js`
- `js/index.umd.js`

### 校验 JS

```js
// v5
document.querySelectorAll('.needs-validation')
form.classList.add('was-validated')

// v6
document.querySelectorAll('form[data-bs-validate]')
// 完全移除 was-validated 那一行
```

---

## 步骤 5：Sass

### 重命名的文件

| v5 | v6 |
| --- | --- |
| `_variables.scss` | `_config.scss` |
| `_variables-dark.scss` | 已移除（合并到 `_theme.scss`） |
| `_maps.scss` | 已移除 |
| `_placeholders.scss` | `_placeholder.scss` |
| `_spinners.scss` | `_spinner.scss` |
| `_form-check.scss` | `_check.scss`、`_radio.scss`、`_switch.scss` |
| `mixins/_forms.scss` | `mixins/_form-validation.scss` |
| `forms/_form-variables.scss` | 已移除 |
| `vendor/_rfs.scss` | 已移除 |

### 重命名的变量和函数

| v5 | v6 |
| --- | --- |
| `$grid-breakpoints` | `$breakpoints` |
| `$border-radius`、`$border-radius-sm/lg/xl/xxl`、`$border-radius-pill` | 已移除 —— 参见下面的圆角尺度 |
| `$text-muted` | 使用 secondary 颜色 |
| `$hr-bg-color` | `$hr-border-color` |
| `$hr-height` | `$hr-border-width` |
| `$zindex-dropdown` | `$zindex-menu` |
| `$zindex-offcanvas` | `$zindex-drawer` |
| `$form-validation-states` | `$validation-states` |
| `$btn-close-white-filter` | 已移除 —— 图标使用 `currentcolor` |
| `$enable-negative-margins` | 已移除 —— 负外边距总是生成；自定义 `$negative-spacers` |
| `add()` / `subtract()` | `calc()` |
| `breakpoint-infix()` | `breakpoint-prefix()`（返回 `"md\:"` 而不是 `"-md"`） |
| 循环 mixin 中的 `$infix` | `$prefix` |
| `$prefix`（CSS 变量前缀） | 已移除 —— 改用 PostCSS |

### 边框圆角尺度

`$border-radius-*` 变量已消失。v6 使用单一基准 `$radius: .5rem` 和一个 `$radii` 映射（键 `0`–`9`，例如 `5: $radius`、`9: $radius * 2`），以 `--radius-0`–`--radius-9` 令牌（外加 `--radius-pill`）暴露。`.rounded-*` 工具类现在跨越 `0`–`9`，且映射到与 v5 不同的值，因此要上调类编号以保持相同的圆度（例如 `.rounded-1` → `.rounded-3`、`.rounded-3` → `.rounded-5`）。覆盖基准或映射条目，而非旧的按尺寸变量：

```scss
// $radius 位于 _config.scss，因此先配置该模块再加载 Bootstrap
@use "bootstrap/scss/config" with (
  $radius: .375rem // 缩放整个映射
);
@use "bootstrap/scss/bootstrap";
```

### 已移除（无替代）

- `$nested-kbd-font-weight`
- `$enable-dark-mode` —— 深色模式总是编译
- `$enable-validation-icons`
- `$enable-caret`、`$caret-width`、`$caret-vertical-align`、`$caret-spacing`
- `$accordion-button-focus-border-color`、`$tooltip-arrow-color`
- `$popover-arrow-color`、`$popover-arrow-outer-color`
- `$alert-bg-scale`、`$alert-border-scale`、`$alert-color-scale`
- `$list-group-item-bg-scale`、`$list-group-item-color-scale`
- `$carousel-dark-indicator-active-bg`、`$carousel-dark-control-icon-filter`
- `$dropdown-header-padding`
- 所有 `*-focus-box-shadow` 变量 —— 使用 `focus-ring()` mixin 配合 `--focus-ring-*` CSS 自定义属性
- RFS mixin —— 使用 `clamp()` 进行响应式尺寸设置
- `create-css-vars()` mixin
- Caret mixin（`caret()`、`caret-down()`、`caret-up()`、`caret-end()`、`caret-start()`）—— 改为在切换器标记中添加图标
- 文本颜色工具类映射中的 `muted`、`black-50`、`white-50`

### 工具类 API

移除了 `css-var`、`css-variable-name` 和 `local-vars` 选项。改用 `property` 映射和 `variables`。

### 主题映射合并

`$theme-colors`、`$theme-bgs`、`$theme-fgs`、`$theme-borders`、`$badge-variants` 和其他全局映射使用 `defaults()`。通过 `@use ... with ()` 只传入你想更改的键。将某个键设为 `null` 以丢弃它。嵌套的主题色映射会合并一层深度 —— 传整个子映射以更改某个角色。

根令牌在 `:root, :host` 上输出。如果你使用影子 DOM，请在 `:host` 上重复 `:root` 覆盖。

### 强制颜色

v6 包含强制颜色模式（例如 Windows 高对比度主题）的样式，由新的 `$enable-forced-colors` 选项（默认 `true`）和 `forced-colors()` mixin 控制。

- 移除任何为 v5 组件添加强制颜色修复的单独样式表。它的规则可能与 v6 的冲突。
- 将你自己的 `@media (forced-colors: active)` 规则包裹在 `@include forced-colors() { … }` 中，使它们遵循 `$enable-forced-colors`。
- 要从构建中移除这些样式，请在 `config` 中设置 `$enable-forced-colors: false`。

---

## 重建的行为和新组件

除上述重命名外，有几处改变了 v5 项目的行为或可用内容。完整标记/选项请查看文档。

### Carousel —— 基于 CSS scroll-snap 重建

标记（`.carousel` → `.carousel-inner` → `.carousel-item`）和 JS API（`next`/`prev`/`to`/`cycle`/`pause`、`slide`/`slid` 事件）保持不变，但有几处改变：

- **`ride` → `autoplay`（布尔值，需选择加入）。** `data-bs-ride="carousel"` 变为 `data-bs-autoplay="true"`；`{ ride: 'carousel' }` 变为 `{ autoplay: true }`。默认是 `autoplay: false`，因此会自动前进的 v5 轮播现在会静止不动，直到你选择加入。与自动播放的轮播交互现在会**永久停止**它（WCAG 2.2.2）。
- **`wrap` → `ends`。** `wrap: true` → `ends: "wrap"`（或新的默认值 `"loop"`）；`wrap: false` → `ends: "stop"`。通过 `data-bs-ends` 设置。`touch` 选项已移除（原生滚动会处理它）。
- **移除的类：** `.carousel-control-prev/next`（组合 `.btn-icon` + `data-bs-slide` + `.carousel-icon-prev/next`）、`.carousel-caption`（使用你自己的标记）、`.carousel-dark`（使用 `data-bs-theme="dark"`）、`.carousel-stacked`（现在是默认值），以及过渡性的 `.carousel-item-start/end/next/prev`。叠加的控件现在需要 `.carousel-overlay`。控件图标类重命名：`.carousel-control-prev-icon` → `.carousel-icon-prev`（以及 `-next`）。

### ScrollSpy —— 基于 IntersectionObserver 重建

`data-bs-spy="scroll"` 标记和 `activate.bs.scrollspy` 事件不变，但检测现在由**激活线**驱动（不再轮询滚动位置），且选项发生了变化：

- **移除了已弃用的 `offset` 和 `method` 选项**（自 v5.1.3 起弃用）—— 不再解析。
- **添加了 `topMargin`**（默认 `12%`）—— 从滚动根顶部以 `%` 或 `px` 值定位激活线（例如 `96px` 使其位于粘性导航栏下方）。这是日常使用的旋钮；用它代替 `rootMargin`。
- **`rootMargin`** 现在是高级覆盖（默认 `null`，原为 `'0px 0px -25%'`）；设置时它优先于 `topMargin` 并直接传递给观察者。
- **`threshold`** 默认值从 `[0.1, 0.5, 1]` 改为 `[0]`。
- 使用 **`smoothScroll`** 时，点击链接现在会恢复 URL 哈希（`history.replaceState`），并在滚动稳定后将焦点移到目标（更好的键盘/辅助技术导航）。
- 目标 `id` 通过 `getElementById` 解析，因此含点、冒号、斜杠或百分号编码的 id 无需手动转义即可工作。

### Collapse —— 简化的状态和过渡

- 移除依赖 `.collapsing` 的选择器和测试。Collapse 现在切换 `.show` 并使用原生尺寸插值。
- 将触发器的 `.collapsed` 选择器替换为 `[aria-expanded="false"]`。
- 移除 `toggle` 构造函数选项。当初始化必须改变状态时调用 `show()` 或 `hide()`。

### 新组件（v5 中不存在）

| 组件 | 触发器 / 钩子 | 用途 |
| --- | --- | --- |
| Combobox | `data-bs-toggle="combobox"` | 可编辑的单项或多项选择，以及可选的自由输入，基于 Menu 构建 |
| Chip | `.chip` | 独立的标签 / 令牌呈现 |
| Datepicker | `data-bs-toggle="datepicker"` | 日期选择器（peer 依赖 `vanilla-calendar-pro`） |
| Range | `.form-range`（+ `data-bs-bubble`、刻度） | 带值气泡的增强范围滑块 |
| Strength | `data-bs-strength` | 密码强度计 |
| OTP 输入 | `data-bs-otp` | 一次性验证码输入 |
| 导航溢出 | 围绕 `.nav` 的 `.nav-overflow` 包装器 | 将溢出的导航条目折叠进菜单 |
| Toggler | `data-bs-toggle="toggler"` | 通用的类/属性切换器 |
| Submenu | `.submenu`（Menu 内） | 嵌套菜单（`submenuTrigger`、`submenuDelay`） |
| Stepper | `.stepper` | 多步骤工作流（仅 CSS） |
| Avatar | `.avatar` | 带尺寸、状态的头像，`.avatar-stack`（仅 CSS） |
| 表单装饰 | `.form-adorn` | 输入上的图标/文本装饰（仅 CSS） |
| Prose | `.prose` / `.not-prose` | 富排版作用域（仅 CSS） |

### 已移除 / 改变的内部实现

- **`util/backdrop.js`、`util/focustrap.js` 和 `util/scrollbar.js` 已移除。** Dialog 和 Drawer 使用原生 `<dialog>` 元素，它提供背景（`::backdrop`）、焦点陷阱和惰性顶层；body 滚动锁定现在是 CSS（`:root.dialog-open`）。如果你直接导入过 `bootstrap/js/src/util/backdrop`、`.../focustrap` 或 `.../scrollbar`，它们已不存在。
- **CSS `@layer`。** 组件样式包裹在级联层中（`colors, theme, config, root, reboot, layout, content, forms, components, custom, helpers, utilities`）。在任何层之外编写的 CSS 现在会胜过 Bootstrap，无论源码顺序如何 —— 如果你的 v5 覆盖依赖特异性或加载顺序，请重新检查它们。
- **`--bs-*-rgb` 变量已移除。** `$*-rgb` Sass 变量和 `--bs-*-rgb` 自定义属性已消失。用 `color-mix(in oklab, var(--bs-primary), transparent 50%)` 替换 `rgba(var(--bs-primary-rgb), .5)`（或直接使用颜色）。

---

## 步骤 6：验证

1. 构建项目并修复任何编译错误。
2. 搜索剩余的 v5 模式：
   - `modal` 类/属性（应为 `dialog`）
   - `offcanvas`（应为 `drawer`）
   - `dropdown`（应为 `menu`）
   - `d-md-`、`d-lg-`、`col-md-` 等（应使用 `md:` 前缀语法）
   - `btn-primary`、`btn-outline-`（应使用 `.btn-solid .theme-*`）
   - `.text-primary`、`.text-danger`（应为 `.fg-*`）
   - Sass 中的 `@import`（应为 `@use`）
   - `@use "bootstrap/scss/bootstrap"` 之后裸的 Bootstrap 变量、函数或 mixin（添加 `bootstrap.` 命名空间，或用 `as *` 加载 Bootstrap）   - `form-select`（应为 `form-control`）
   - `was-validated`、`needs-validation`（应为 `data-bs-validate`）
   - `popperConfig`（应为 `floatingConfig`）
   - `form-check`（应为 `check`、`radio` 或 `switch`）
   - `var(--bs-*-rgb)` / `rgba(var(--bs-…-rgb)`（已移除 —— 使用 `color-mix()`）
   - `$border-radius` Sass 变量（已移除 —— 使用 `$radius` / `$radii` / `--radius-*`）
   - `.btn-close` 内的子 `<svg>`（应为空 —— 图标是 CSS mask）
   - `.btn-close-white`（已移除 —— 改为设置文本 `color`）
   - `<div class="drawer">`（必须是原生 `<dialog class="drawer">`）
   - `data-bs-ride`（重命名为 `data-bs-autoplay`）；`wrap:` 轮播选项（现在为 `ends:`）
   - `.carousel-control-prev/next`、`.carousel-caption`、`.carousel-dark`、`.carousel-stacked`（均已移除）
   - `.fs-1`–`.fs-6`（应为 `.fs-4xl` … `.fs-md`）
   - `.link-offset-*` / `.link-underline-*`（现在为 `.underline-offset-*` / `.underline-*`）
   - ScrollSpy `offset` / `method` 选项（已移除 —— 使用 `topMargin`）
   - `.check` 内的内联 SVG（图标是输入上的 CSS mask）
   - `$theme-colors` 全映射替换（v6 通过 `defaults()` 合并）
   - `.collapsing`、`.collapsed` 触发器选择器，以及 Collapse 的 `toggle` 选项
   - 没有查询容器的响应式堆栈、CSS Grid、导航栏、列表组、卡片组和堆叠表格
3. 在浏览器中测试 —— v6 需要支持 `oklch()` 和 `color-mix()`。