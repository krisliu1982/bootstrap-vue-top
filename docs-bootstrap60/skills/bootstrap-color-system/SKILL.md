---
name: bootstrap-color-system
description: 使用 Sass 和 CSS 处理 Bootstrap 6 的颜色系统。适用于自定义颜色、添加或覆盖主题色、处理颜色模式，或使用色阶、语义令牌和主题类时。
guide: /customize/color
---

# Bootstrap 6 颜色系统

Bootstrap 6 的颜色流经一条固定的管道：少量的 `oklch()` 色相生成完整的色阶，其中一部分色阶被赋予语义角色，组件只读取角色 —— 而不是色相本身。自定义颜色意味着挑选正确的层级去修改，所以先弄清你的任务属于哪一层。

## 工作流

- [ ] 步骤 1：定位你需要修改的层级
- [ ] 步骤 2：基础色相与色阶
- [ ] 步骤 3：主题色
- [ ] 步骤 4：背景、前景和边框的层级颜色
- [ ] 步骤 5：颜色模式
- [ ] 步骤 6：编译时覆盖
- [ ] 步骤 7：运行时覆盖
- [ ] 步骤 8：函数与工具类
- [ ] 步骤 9：验证

---

## 步骤 1：定位你需要修改的层级

整条管道，以及每个阶段所属的文件：

1. **基础色相** —— `scss/_colors.scss` 定义了 16 个 `oklch()` 标量色相，并将它们收集到 `$colors` 中。
2. **色阶** —— 同一文件使用 `color-mix()` 从每个色相派生出 `025`–`975` 各个阶梯，并在 `:root` 中输出 `--blue-500`、`--red-200` 等令牌。
3. **主题色** —— `scss/_theme.scss` 将语义名称（`primary`、`danger` 等）一次映射一个角色，对应到这些色阶令牌。
4. **根令牌** —— `scss/_root.scss` 将每个主题角色输出为 `--<name>-<role>`（`--danger-bg-subtle`），同时输出层级颜色令牌。
5. **主题类** —— `scss/helpers/_theme-colors.scss` 在 `@layer helpers` 中输出 `.theme-<name>`，将 `--<name>-<role>` 重映射到通用的 `--theme-<role>`。
6. **组件与工具类** —— 读取 `--theme-*`（带中性回退值）以及层级令牌。没有任何东西读取原始色相。

将任务与层级对应起来：换一个品牌蓝是第 1 阶段，新增一个语义色是第 3 阶段，为单个组件换样式属于组件令牌（参见 `bootstrap-component` 技能），而应用中的一次性调整则是运行时 CSS 变量覆盖。

---

## 步骤 2：基础色相与色阶

每个色相是一个单一的 `oklch()` 值，锚定 500 这一档：

```scss
$blue: oklch(60% 0.24 240) !default;
```

这 16 个色相是 blue、indigo、violet、purple、pink、red、orange、amber、yellow、lime、green、teal、cyan、brown、gray 和 pewter，外加 `$white` 和 `$black`。`$colors` 通过 `defaults()` 收集它们，因此这个映射是合并而不是替换。

色阶是生成的，而非手工挑选。每个色相在 `$color-mix-space` 色彩空间（`lab`）中，对 `025 050 100 200 300 400` 各档向 `$tint-color`（`var(--white)`）混合，对 `600 700 800 900 950 975` 各档向 `$shade-color`（`var(--black)`）混合。改动一个色相，它的整个色阶都会被重新派生。

通过向 `$colors` 合并来添加色相 —— 其完整色阶以及由 `$colors` 构建的任何颜色工具类都会自动获得：

```scss
@use "bootstrap/scss/bootstrap" with (
  $colors: (
    "slate": oklch(55% 0.04 250),
  )
);
```

加深与变浅的百分比（`$color-tints`、`$color-shades`）、混合空间以及混合目标都可以用同样方式配置。单个阶梯可以通过 `$color-tokens` 覆盖。

混合是刻意针对 `var(--white)` / `var(--black)` 进行的：这样能让 `color-mix()` 在输出中保持动态，而不会被 CSS 压缩器压平成静态的 `lab()` 值。

---

## 步骤 3：主题色

`scss/_theme.scss` 中的 `$theme-colors` 定义了八种语义颜色 —— `primary`、`accent`、`success`、`danger`、`warning`、`info`、`inverse`、`secondary` —— 每一种都是包含九个角色的嵌套映射：

| 角色 | 用途 |
| --- | --- |
| `base` | 原始品牌色，其余颜色由它派生 |
| `bg` | 实体背景，例如实心按钮或徽章 |
| `bg-subtle` | 用于警告框、轻量按钮、提示框的浅色调表面 |
| `bg-muted` | 比 subtle 强一档 |
| `fg` | 浅色表面上的文字 |
| `fg-emphasis` | 浅色表面上更高对比度的文字 |
| `contrast` | 位于 `base` / `bg` 之上的文字和图标 |
| `border` | 浅色表面上的边框 |
| `focus-ring` | 焦点轮廓颜色 |

大多数角色是 `light-dark(…)` 配对，每个值都是对色阶令牌的 `var()` 引用，而不是字面颜色：

```scss
"danger": (
  "base": var(--red-500),
  "fg": light-dark(var(--red-600), var(--red-400)),
  "bg-subtle": light-dark(var(--red-100), var(--red-900)),
  "border": light-dark(var(--red-300), var(--red-600)),
  "contrast": var(--white)
),
```

这个映射产生两样东西：`:root, :host` 上的 `--danger-fg` 风格令牌，以及一个 `.theme-danger` 类，将令牌赋值给通用的 `--theme-fg`、`--theme-bg-subtle` 等。这种间接性正是关键所在 —— 针对 `--theme-*` 编写的组件只需一条规则即可支持所有颜色，无论是现在还是将来。

在嵌套的子树中使用 `.theme-reset`，可将这些 `--theme-*` 令牌设为 `initial`，让子元素恢复为组件默认值。

`primary`、`success` 和 `danger` 键是必需的；其他代码（链接、焦点环、表单状态、选中控件）会读取它们的令牌。重命名或移除它们会破坏构建。

---

## 步骤 4：背景、前景和边框的层级颜色

中性表面不在 `$theme-colors` 中。`scss/_theme.scss` 中三个独立的映射负责它们：

- `$theme-bgs` → `--bg-body`、`--bg-1` 到 `--bg-4`（越来越有对比度的表面），以及 `--bg-white`、`--bg-black`、`--bg-transparent`。
- `$theme-fgs` → `--fg-body`、`--fg-1` 到 `--fg-4`（强调程度递减）。
- `$theme-borders` → `--border-body`、`--border-subtle`、`--border-muted`、`--border-emphasized`。

将它们用作组件令牌中的*无主题*回退值：`var(--theme-bg-subtle, var(--bg-1))`、`var(--theme-border, var(--border-color))`。注意 `--border-color` 是 `$root-tokens` 中一个独立的全局令牌 —— 组件的默认边框颜色 —— 与这里的 `--border-*` 系列不同。

与 `$theme-colors` 不同，这些是扁平映射，因此很容易用额外的表面阶梯来扩展。这四个映射都通过 `defaults()` 合并，所以只传你要更改的键。

---

## 步骤 5：颜色模式

Bootstrap 6 不会按模式重新声明变量。每个自适应令牌都是 `light-dark()` 配对，CSS 从继承的 `color-scheme` 解析它：

- `:root, :host` 设置 `color-scheme: light dark`，因此默认值跟随操作系统偏好。
- `[data-bs-theme="dark"]` 和 `[data-bs-theme="light"]` 在该子树上设置 `color-scheme`，强制某个模式。它可在任何元素上工作、可嵌套，且不需要 JavaScript。

因此，切换模式只需设置一个属性，编写自适应颜色只需使用 `light-dark()`，而不必编写深色模式覆盖块。

对于 `light-dark()` 无法覆盖的情况，有两个 mixin：

```scss
// 非颜色值无法通过 light-dark() 处理
@include color-mode(dark, $root: true) {
  --shadow-strength: 2.4;
}
```

`color-mode($mode, $root)` 遵循 `$color-mode-type` 配置，其默认为 `"media-query"`（输出 `@media (prefers-color-scheme: …)`）；将其设为 `"data"` 则可改为输出 `[data-bs-theme="…"]` 选择器。`color-scheme($name)` 是当你始终需要媒体查询时的普通包装。

自定义模式同理：添加你自己的 `[data-bs-theme="blue"]` 选择器，并在其中覆盖令牌。

---

## 步骤 6：编译时覆盖

用 `defaults()` 构建的映射 —— `$colors`、`$color-tokens`、`$root-tokens`、`$theme-colors`、`$theme-bgs`、`$theme-fgs`、`$theme-borders`，以及每个组件的 `$*-tokens` —— 都会**合并**。只传你要更改的键，传 `null` 可移除某个键。

嵌套的主题色映射会合并一层深度。要更改内置主题的某个角色，需传该主题的整个子映射。不完整的子映射会替换该主题的其他角色。

重新调整现有主题色，最简单的方式仍然是下探一层 —— 改动色相，所有由它派生的东西都会跟着更新：

```scss
@use "bootstrap/scss/bootstrap" with (
  $blue: oklch(58% 0.21 250)
);
```

要添加或重新设计一个主题色，通过主入口点传入一个部分的 `$theme-colors` 映射。`defaults()` 会保留内置项。除非你替换它们整个子映射，否则请保留 `primary`、`success` 和 `danger`：

```scss
@use "bootstrap/scss/bootstrap" with (
  $theme-colors: (
    "brand": (
      "base": var(--indigo-500),
      "fg": light-dark(var(--indigo-600), var(--indigo-400)),
      "fg-emphasis": light-dark(var(--indigo-800), var(--indigo-300)),
      "bg": var(--indigo-500),
      "bg-subtle": light-dark(var(--indigo-100), var(--indigo-900)),
      "bg-muted": light-dark(var(--indigo-200), var(--indigo-800)),
      "border": light-dark(var(--indigo-300), var(--indigo-600)),
      "focus-ring": light-dark(color-mix(in oklch, var(--indigo-500) 50%, var(--bg-body)), color-mix(in oklch, var(--indigo-500) 75%, var(--bg-body))),
      "contrast": var(--white)
    )
  )
);
```

如果你只想要*再多一个*主题色而不需要工具类，可以跳过 Sass 配置，自己编写类。组件只关心 `--theme-*` 令牌：

```scss
@layer helpers {
  .theme-brand {
    --theme-base: var(--purple-500);
    --theme-bg: var(--purple-500);
    --theme-bg-subtle: light-dark(var(--purple-100), var(--purple-900));
    --theme-fg: light-dark(var(--purple-600), var(--purple-400));
    --theme-border: light-dark(var(--purple-300), var(--purple-600));
    --theme-contrast: var(--white);
  }
}
```

之后 `.theme-brand` 即可用于每个感知主题的组件。代价是：工具类和 `--brand-*` 根令牌都从 `$theme-colors` 生成，因此 `.bg-brand` 和 `var(--brand-bg)` 将不存在。

---

## 步骤 7：运行时覆盖

每个令牌都是 CSS 自定义属性，因此大多数颜色更改根本不需要重新编译：

```css
/* 全局 —— 如果你在影子根中采用样式表，请在 :host 上重复 */
:root,
:host {
  --bs-primary-bg-subtle: #eef2ff;
}

/* 单个子树 */
.marketing-hero {
  --bs-theme-bg-subtle: #eef2ff;
}
```

在 Sass 中，令牌名称书写时**不带前缀**（`--primary-bg-subtle`）。Bootstrap 的 dist 和 CDN CSS 会通过 PostCSS 添加 `--bs-` 前缀，所以覆盖随附的 CSS 时使用 `--bs-*`，而自行编译源码时使用不带前缀的名称。

运行时覆盖是进行按页面或按租户主题化的正确工具；编译时配置则用于更改系统的默认值。

---

## 步骤 8：函数与工具类

`scss/_theme.scss` 中用于跨颜色映射读取的辅助函数，主要在生成工具类时使用：

- `theme-color-values($role)` —— 从颜色名称到该角色原始值的扁平映射。
- `theme-color-refs($role)` —— 同上，但以 `var(--<name>-<role>)` 引用的形式。
- `theme-token-refs($map, $prefix)` —— 用于层级颜色映射的等价函数。
- `theme-opacity-values($var, $fallback)` —— 使用 `color-mix()` 针对 `transparent` 构建的透明度阶梯。

`scss/_functions.scss` 中的 `color-contrast($background)` 使用 WCAG 对比度算法返回浅色、深色或黑色前景色。它作用于 Sass 颜色值，而非 `var()` 引用，因此适用于构建时的色块和生成的类 —— `$theme-colors` 中的 `contrast` 角色才是运行时的答案。

生成的工具类遵循角色名称：每个主题色都对应 `.fg-primary`、`.fg-emphasis-primary`、`.fg-contrast-primary`、`.bg-primary`、`.bg-subtle-primary`、`.bg-muted-primary`、`.border-primary` 和 `.border-subtle-primary`。层级颜色也得到同样处理（`.bg-1` 到 `.bg-4`、`.fg-1` 到 `.fg-4`、`.border-subtle`）。透明度是以 10 为步长的数字阶梯，同样遵循角色名称：`.fg-opacity-50`、`.bg-opacity-70`、`.border-opacity-30`。

当你想为整个元素设置主题，而不是只为某个属性重新着色时，请改用 `.theme-*`。

---

## 步骤 9：验证

1. 运行 `npm run css-lint`，然后运行 `npm run css`。
2. 在编译后的 `dist/css/bootstrap.css` 中 grep 你期望的令牌（`--bs-primary-bg-subtle`、`--bs-slate-500`），确认它们已被输出。
3. 检查两种颜色模式：操作系统偏好、`data-bs-theme="dark"`，以及其内部嵌套的 `data-bs-theme="light"`。
4. 验证任何新主题色的对比度 —— 至少检查两种模式下 `bg` 上的 `contrast`，以及 `bg-subtle` 上的 `fg`。
5. 如果你在 `$colors` 或 `$theme-colors` 中添加或移除了条目，请确认生成的工具类和 `.theme-*` 类相应发生了变化，并且 `npm run docs-build` 仍然通过（文档从这些映射渲染色块）。