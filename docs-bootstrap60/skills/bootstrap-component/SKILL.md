---
name: bootstrap-component
description: 构建 Bootstrap 6 组件的 CSS 和标记。适用于创建新组件、添加修饰符或变体类，或使用 Bootstrap 的 Sass 令牌映射和主题覆盖编写组件样式时。
guide: /customize/components
---

# Bootstrap 6 组件 CSS

编写组件的样式和标记 —— 非 JavaScript 的部分。Bootstrap 6 组件由以下部分组成：一个 CSS 自定义属性的 Sass 映射（令牌映射）、一个输出这些令牌的基础类，以及覆盖它们的修饰符类。

关于交互行为，请参阅 `bootstrap-component-js` 技能。关于调色板、主题色和颜色模式，请参阅 `bootstrap-color-system` 技能。

## 工作流

- [ ] 步骤 1：规划组件
- [ ] 步骤 2：创建部分文件和令牌映射
- [ ] 步骤 3：编写基础类
- [ ] 步骤 4：添加修饰符、变体和尺寸
- [ ] 步骤 5：接入主题色
- [ ] 步骤 6：标记与无障碍
- [ ] 步骤 7：注册部分文件
- [ ] 步骤 8：撰写组件文档
- [ ] 步骤 9：验证

---

## 步骤 1：规划组件

1. 选择一个单数、kebab-case 风格（短横线连接）的名称。它决定了一切：部分文件 `scss/_<name>.scss`、基础类 `.<name>`、令牌前缀 `--<name>-*`，以及映射 `$<name>-tokens`。
2. 编写 CSS 之前，先确定组件需要什么：
   - **仅令牌** —— 一种外观，通过 CSS 变量自定义。参考 `scss/_alert.scss`。
   - **变体** —— 如 `.badge-subtle` 这样的上下文颜色处理。参考 `scss/_badge.scss`。
   - **变体和尺寸** —— 参考 `scss/buttons/_button.scss`。
3. 检查现有组件是否已满足需求。用修饰符扩展现有组件，优于添加一个几乎重复的组件。

绝不要编辑 `dist/`、`js/dist/` 或 `_site/` 中生成的输出。源码位于 `scss/` 和 `js/src/`。

---

## 步骤 2：创建部分文件和令牌映射

创建 `scss/_<name>.scss`。先声明空映射，然后通过 `defaults()` 填充它：

```scss
@use "config" as *;
@use "functions" as *;
@use "mixins/border-radius" as *;
@use "mixins/tokens" as *;

$widget-tokens: () !default;

// scss-docs-start widget-tokens
// stylelint-disable-next-line scss/dollar-variable-default
$widget-tokens: defaults(
  (
    --widget-gap: var(--spacer-2),
    --widget-padding-x: var(--spacer-4),
    --widget-padding-y: var(--spacer-2),
    --widget-color: var(--theme-fg, inherit),
    --widget-bg: var(--theme-bg-subtle, var(--bg-1)),
    --widget-border-color: var(--theme-border, var(--border-color)),
    --widget-border-radius: var(--radius-5),
  ),
  $widget-tokens
);
// scss-docs-end widget-tokens
```

这里重要的规则：

- `$widget-tokens: () !default;` 这一行是让映射可被覆盖的关键 —— `@use "bootstrap/scss/bootstrap" with ($widget-tokens: (…))` 会写入它，而 `defaults()` 会把这些覆盖合并到你的默认值之上。为某个键传入 `null` 会完全移除该令牌。
- 第二次赋值需要 `stylelint-disable-next-line scss/dollar-variable-default` 注释，因为它有意在不带 `!default` 的情况下重新赋值。
- 令牌名称以组件为命名空间，书写时**不带前缀**。Bootstrap 的 dist 和 CDN CSS 会通过 PostCSS 添加 `--bs-` 前缀（`--bs-widget-bg`）；自行编译源码则保持无前缀。
- 使用现有的全局令牌来构建值 —— `var(--spacer-3)`、`var(--radius-5)`、`var(--border-width)`、`var(--font-weight-semibold)` —— 而不是硬编码长度，这样组件可以随框架其余部分一起缩放。
- `scss-docs-start` / `scss-docs-end` 标记是承重的：文档页面用 `<ScssDocs>` 渲染该映射，如果标记缺失会在构建时抛出错误。

---

## 步骤 3：编写基础类

声明放在级联层内，令牌映射输出在根选择器上：

```scss
@layer components {
  .widget {
    @include tokens($widget-tokens);

    display: flex;
    gap: var(--widget-gap);
    align-items: center;
    padding: var(--widget-padding-y) var(--widget-padding-x);
    color: var(--widget-color);
    background-color: var(--widget-bg);
    border: var(--border-width) solid var(--widget-border-color);
    @include border-radius(var(--widget-border-radius));
  }
}
```

- 选择正确的层。组件使用 `@layer components`，表单控件使用 `@layer forms`，辅助类使用 `@layer helpers`。层的顺序在 `scss/_root.scss` 中声明一次：`colors, config, root, reboot, layout, content, forms, components, custom, helpers, utilities`。
- `@include tokens($widget-tokens)` 放在最前面，然后是声明，最后是嵌套规则。声明读取 `var(--widget-*)`，绝不直接读取 Sass 映射。
- 使用 `@include border-radius()` 和 `@include transition()`，而不是原始属性 —— stylelint 会拦截原始属性，因为这些 mixin 遵循 `$enable-rounded`、`$enable-transitions` 和 `prefers-reduced-motion`。
- 在强制颜色模式（例如 Windows 高对比度主题）下检查组件。浏览器会用系统颜色替换作者颜色，因此仅用背景色绘制的部分会消失。将每个修复放在其修正规则旁边的 `@include forced-colors() { … }` 中，绝不放在裸的 `@media (forced-colors: active)` 中，这样样式会遵循 `$enable-forced-colors`，并且在该模式之外不会改变任何东西。这包括透明轮廓（`outline: 1px solid transparent`），浏览器在强制颜色模式下会绘制它：放在 mixin 之外会替换可聚焦元素上的浏览器焦点环。当组件需要系统颜色（`CanvasText`、`Canvas`、`Highlight`）时使用它们。
- 使用逻辑属性（`padding-inline-start`、`margin-block-end`、`inset-inline-start`），这样组件无需覆盖即可在 RTL 下工作。
- 不要使用 `lighten()` / `darken()` —— 使用 `color-mix()`、相对的 `oklch()` 或 `light-dark()`。不要使用 `border: none` / `outline: none` —— 使用 `0`。

---

## 步骤 4：添加修饰符、变体和尺寸

修饰符只覆盖令牌；它不应重复基础声明：

```scss
.widget-lg {
  --widget-padding-x: var(--spacer-6);
  --widget-padding-y: var(--spacer-3);
  --widget-border-radius: var(--radius-7);
}
```

当一个组件有一组上下文处理时，由可覆盖的映射驱动它们，其值是**主题子键**，然后循环。这是 `scss/_badge.scss` 的模式：

```scss
// scss-docs-start widget-variants
$widget-variants: () !default;
$widget-variants: defaults(
  (
    "subtle": (
      "color": "fg",
      "bg": "bg-subtle",
      "border-color": "transparent"
    ),
    "outline": (
      "color": "fg",
      "bg": "transparent",
      "border-color": "border"
    )
  ),
  $widget-variants
);
// scss-docs-end widget-variants

@layer components {
  // scss-docs-start widget-variant-loop
  @each $variant, $properties in $widget-variants {
    .widget-#{$variant} {
      @each $property, $value in $properties {
        @if $value == "transparent" {
          --widget-#{$property}: transparent;
        } @else {
          --widget-#{$property}: var(--theme-#{$value});
        }
      }
    }
  }
  // scss-docs-end widget-variant-loop
}
```

映射到主题子键而非字面颜色，正是让 `.widget-outline.theme-success` 无需每个颜色对应一个变体爆炸式增长即可工作的原因。

尺寸遵循按钮模式：一个通过 `defaults()` 处理的列表，循环成类，将组件的令牌重新指向共享的 `--btn-input-<size>-*` 尺度。

```scss
$widget-sizes: () !default;
$widget-sizes: defaults(
  ("sm", "lg"),
  $widget-sizes
);
```

`defaults()` 会把列表转成映射，因此项目可以用 `$widget-sizes: ("sm": null)` 去掉某个尺寸，或添加自己的尺寸。

---

## 步骤 5：接入主题色

主题类（`.theme-primary`、`.theme-danger` 等）从 `$theme-colors` 生成，并设置一组固定的变量：`--theme-base`、`--theme-fg`、`--theme-fg-emphasis`、`--theme-bg`、`--theme-bg-subtle`、`--theme-bg-muted`、`--theme-border`、`--theme-focus-ring` 和 `--theme-contrast`。

组件通过带中性回退值读取这些变量即可免费获得主题支持，这就是步骤 2 中默认值看起来这样的原因：

```scss
--widget-color: var(--theme-fg, inherit),
--widget-bg: var(--theme-bg-subtle, var(--bg-1)),
--widget-border-color: var(--theme-border, var(--border-color)),
```

无主题的标记使用回退值；添加一个主题类即可为组件重新着色，无需额外 CSS：

```html
<div class="widget theme-danger">…</div>
```

在嵌套的子树中使用 `.theme-reset`，可丢弃继承的 `--theme-*` 令牌并恢复为这些回退值。

不要在组件令牌中硬编码 `var(--red-500)` 或某个特定主题色。添加或覆盖主题色本身由 `bootstrap-color-system` 技能涵盖。

---

## 步骤 6：标记与无障碍

- 从语义元素开始。仅在标记本身无法传达含义时添加 ARIA —— 例如实时消息上的 `role="alert"`、可展开触发器上的 `aria-expanded`。
- 交互部分必须可通过键盘访问，并显示可见的焦点环。`.focus-ring` 辅助类在 `:focus-visible` 上应用 `outline: var(--focus-ring-width) solid var(--theme-focus-ring, var(--focus-ring-color))`；感知主题的组件会自动继承正确的颜色。
- 为纯图标控件提供可访问名称，使用 `.visually-hidden` 文本或 `aria-label`。
- 绝不要仅通过颜色来传达状态；配以文本、图标或 ARIA 属性。
- 保持标记对 RTL 安全：在 CSS 中使用逻辑属性，在 DOM 顺序中不要有左/右假设。

---

## 步骤 7：注册部分文件

在 `scss/bootstrap.scss` 的组件块中转发部分文件，保持现有顺序：

```scss
@forward "widget";
```

位于子目录（`scss/buttons/`、`scss/forms/`、`scss/helpers/`）中的组件从该目录的 `index.scss` 桶文件转发，而桶文件又从 `scss/bootstrap.scss` 转发。这种情况下，将新文件添加到桶文件，而不是 `bootstrap.scss`。

---

## 步骤 8：撰写组件文档

1. 添加 `site/src/content/docs/components/<name>.mdx`：

   ```markdown
   ---
   title: Widget
   description: Documentation and examples for Bootstrap’s widget component.
   toc: true
   css_layer: components
   ---
   ```

   当组件附带 JavaScript 插件时，添加 `js: optional`（或 `js: required`）。

2. 在 `site/data/sidebar.yml` 的 Components 部分添加一个条目。侧边栏驱动导航、页面排序以及 `llms.txt` 的收录，因此没有条目的页面实际上是不可见的：

   ```yaml
   - title: Widget
     meta:
       - added: 6.0.0
   ```

3. 使用 `<Example>` 展示实时演示的用法，并在 `### Variables` 部分渲染令牌映射：

   ```markdown
   <CSSVariables component="Widgets" className="widget" />

   <ScssDocs name="widget-tokens" file="scss/_widget.scss" />
   ```

4. 使用 `[[docsref:/components/widget/]]` 进行内部链接，而不是硬编码带版本号的路径。

---

## 步骤 9：验证

1. `npm run css-lint` —— 捕捉不允许的属性、错误的声明顺序和缺失的逻辑属性。
2. `npm run css` —— 编译、添加前缀并压缩。确认令牌以 `--bs-` 前缀出现在 `dist/css/bootstrap.css` 中。
3. `npm run docs-build` —— 在 `docsref` 损坏、缺少侧边栏条目或缺少 `scss-docs` 标记时失败。
4. 在浏览器中检查组件：有无主题类、两种颜色模式下、`<html>` 上带有 `dir="rtl"` 时（v6 没有单独的 RTL 样式表 —— 逻辑属性完成这项工作），以及如果组件有动画则启用减少动画时。

---

## 在你自己的项目中

同样的模式也适用于你自己基于 Bootstrap 构建的组件。在 `custom.scss` 中，`@use` 你需要的部分，并原样遵循步骤 2–6：

```scss
@use "bootstrap/scss/config" as *;
@use "bootstrap/scss/mixins/tokens" as *;
@use "bootstrap/scss/bootstrap";

$widget-tokens: () !default;
$widget-tokens: defaults(
  (
    --widget-bg: var(--theme-bg-subtle, var(--bg-1)),
  ),
  $widget-tokens
);

@layer custom {
  .widget {
    @include tokens($widget-tokens);
    background-color: var(--widget-bg);
  }
}
```

使用 `custom` 层，它位于 `components` 之后、`helpers` 和 `utilities` 之前，这样你的样式会胜过组件默认值，而工具类仍然会覆盖你的样式。重新调整现有的 Bootstrap 组件不需要这些 —— 在运行时覆盖它的 CSS 变量，或在编译时通过 `with ()` 传入它的 `$*-tokens` 映射。