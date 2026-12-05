---
name: bootstrap-utility-api
description: 使用、扩展和自定义 Bootstrap 6 的工具类 API。适用于添加自定义工具类、修改或移除 Bootstrap 的默认工具类、启用响应式或状态变体，或精简生成的工具类 CSS 时。
guide: /utilities/api
---

# Bootstrap 6 工具类 API

Bootstrap 提供的每个工具类都由一个 Sass 映射 `$utilities` 生成。每个条目描述一个类族 —— 它设置的属性、接受的值，以及要生成的变体。自定义工具类意味着编辑该映射，而不是编写 CSS。

## 工作流

- [ ] 步骤 1：理解生成机制
- [ ] 步骤 2：阅读工具类定义
- [ ] 步骤 3：添加工具类
- [ ] 步骤 4：修改、重命名或移除默认工具类
- [ ] 步骤 5：生成响应式、状态、打印和深色变体
- [ ] 步骤 6：使用自定义属性和高级选择器组合值
- [ ] 步骤 7：精简生成的 CSS
- [ ] 步骤 8：向 Bootstrap 本身添加工具类
- [ ] 步骤 9：验证

---

## 步骤 1：理解生成机制

`scss/utilities/_api.scss` 就是整条管道：

```scss
@include generate-utility-at-properties($utilities);

@layer utilities {
  @include generate-utilities-loop($utilities, $breakpoints);
}
```

在你动手之前，有三点后果值得了解：

- **工具类是最后一个级联层**，因此无需 `!important` 即可胜过组件样式。只有通过 `important: true` 选择加入的组才会添加它。
- **`@property` 注册发生在层之外。** 工具类赋值的每个自定义属性（`--bg`、`--fg`、`--bc`、`--rounded-size` 等）都以 `syntax: "*"; inherits: false` 注册，因此应用 `.border-inverse` 不会将其组合后的值泄漏到后代。赋值自定义属性的新工具类会自动获得这一点。
- **映射是在 `config` 模块上配置的，而不是 `bootstrap`。** `$utilities` 在 `scss/_config.scss` 中声明，仅在 `scss/_utilities.scss` 中被*填充*（后者通过 `@use "config" as *` 加载 config）。配置错误的模块会失败：

```scss
// 不起作用 —— "This variable was not declared with !default in the @used module."
@use "bootstrap/scss/bootstrap" with (
  $utilities: (…)
);

// 有效 —— 先配置 config，再加载 Bootstrap
@use "bootstrap/scss/config" with (
  $utilities: (…)
);
@use "bootstrap/scss/bootstrap";
```

这同样适用于任何位于 `_config.scss` 中的变量（`$radius`、`$spacers`、`$breakpoints`、`$zindex-levels`）。在 `bootstrap.scss` 转发的部分文件中声明的变量 —— `$root-tokens`、`$colors`、`$blue` —— 可以直接在 `bootstrap` 上配置。

---

## 步骤 2：阅读工具类定义

一个组是一个映射。最简单的形式需要两个键：

```scss
"overflow": (
  property: overflow,
  values: auto hidden visible scroll,
),
```

完整的选项集，由 `generate-utility()` 校验：

| 键 | 必需 | 作用 |
| --- | --- | --- |
| `property` | 是 | 属性名、以空格分隔的名称列表，或属性到值的映射 |
| `values` | 是 | 列表（类后缀等于值）或映射（键成为后缀；`null` 键省略后缀） |
| `class` | 否 | 代替属性名使用的类名 |
| `selector` | 否 | `class`（默认）、`attr-starts` 或 `attr-includes` |
| `child-selector` | 否 | 后代选择器，包裹在 `:where()` 中以实现零特异性 |
| `variables` | 否 | 要输出的自定义属性 —— 静态值的映射，或每个都接收工具类值的列表 |
| `state` | 否 | 要生成的伪类变体，例如 `hover focus` |
| `responsive` | 否 | 每个断点生成一个类（默认 `false`） |
| `print` | 否 | 生成 `print:` 前缀的类（默认 `false`） |
| `dark` | 否 | 在 `prefers-color-scheme: dark` 内生成 `dark:` 前缀的类（默认 `false`） |
| `important` | 否 | 追加 `!important`（默认 `false`） |
| `enabled` | 否 | 设为 `false` 以抑制输出而保留定义（默认 `true`） |

生成器在生成过程中进行校验，这使得错误易于发现：缺少 `property` 或 `values` 是硬性 `@error`，非布尔的 `responsive` 是硬性 `@error`，而拼错的键是列出有效键的 `@warn`。

---

## 步骤 3：添加工具类

你的映射会合并到 Bootstrap 的默认值之上，因此只传新增的内容：

```scss
@use "bootstrap/scss/config" with (
  $utilities: (
    "cursor": (
      property: cursor,
      class: cursor,
      responsive: true,
      values: auto pointer grab,
    ),
  )
);
@use "bootstrap/scss/bootstrap";
```

这会生成 `.cursor-auto`、`.cursor-pointer`、`.cursor-grab`，以及从 `.sm:cursor-*` 到 `.2xl:cursor-*`。

值的形状控制类名：

```scss
// 列表 —— 后缀就是值本身：.cursor-pointer
values: auto pointer grab,

// 映射 —— 键成为后缀：.tint-brand
values: (brand: var(--purple-500), muted: var(--gray-200)),

// null 键 —— 完全没有后缀：.shout
values: (null: uppercase),
```

---

## 步骤 4：修改、重命名或移除默认工具类

合并是**浅层**的：提供现有组键会替换整个组。只覆盖一个选项而省略其余会显式报错 ——

```scss
// 报错："Utility is missing required `property` key"
"overflow": (
  responsive: true,
  values: visible hidden scroll auto,
),
```

因此请从 `scss/_utilities.scss` 复制完整定义并添加你的更改：

```scss
@use "bootstrap/scss/config" with (
  $utilities: (
    // 让 overflow 支持响应式
    "overflow": (
      property: overflow,
      values: auto hidden visible scroll,
      responsive: true,
    ),
    // 完全移除一个类族
    "width": null,
    // 将 .ms-* 重命名为 v4 风格的 .ml-*：移除原始项，添加替代项
    "margin-start": null,
    "margin-start-alias": (
      property: margin-inline-start,
      class: ml,
      responsive: true,
      values: (0: 0, 1: var(--spacer-1), 2: var(--spacer-2), auto: auto),
    ),
  )
);
@use "bootstrap/scss/bootstrap";
```

注意最后一组中的 CSS 令牌。配置 `config` 的文件无法读取 Bootstrap 的 Sass 成员 —— `$spacers`、`$negative-spacers` 和 `map-merge-multiple()` 等辅助函数尚未在作用域内 —— 因此请将值重述为 CSS 令牌（`var(--spacer-2)`，它跟踪 spacer 尺度）或字面量。

若要*扩展*现有类族而不复制其定义，请注册一个复用相同 `class` 的新组：

```scss
"width-extra": (
  property: width,
  class: w,
  responsive: true,
  values: (10: 10%, 15: 15%),
),
```

这在 Bootstrap 的 `.w-25` … `.w-100` 旁边添加了 `.w-10` 和 `.w-15`，通常是更好的选择 —— 它能经受住会更改原始组的 Bootstrap 更新。

当你希望定义在映射中保持可见时（在一个共享配置中，组有文档但有意关闭时有用），优先使用 `enabled: false` 而非 `null`。

---

## 步骤 5：生成响应式、状态、打印和深色变体

v6 使用**前缀**，而非中缀或后缀。所有四种变体类型都与基础类名组合：

| 选项 | 生成的类 | 说明 |
| --- | --- | --- |
| `responsive: true` | `.md:cursor-pointer` | 对 `$breakpoints` 中的每个键执行一次；在 CSS 中写作 `.md\:` |
| `state: hover focus` | `.hover:cursor-pointer` | 选择器为 `.hover\:cursor-pointer:hover` |
| `print: true` | `.print:d-none` | 包裹在 `@media print` 中 |
| `dark: true` | `.dark:bg-black` | 包裹在 `@media (prefers-color-scheme: dark)` 中 |

`responsive` 和 `state` 可以叠加，生成 `.md:hover:cursor-pointer`。每个变体都会成倍增加生成的 CSS，因此按组启用它们，而非全局启用。

---

## 步骤 6：使用自定义属性和高级选择器组合值

大多数偏颜色的工具类不直接设置属性。它们赋值一个本地自定义属性，然后消费它，这正是让透明度和组合生效的原因：

```scss
"tint": (
  property: (
    "--tint": null,
    "background-color": var(--tint),
  ),
  class: tint,
  values: (brand: var(--purple-500)),
),
```

属性映射中的 `null` 值表示“接收工具类的值”；其他每个条目都按书写原样输出。上面的定义生成：

```css
.tint-brand {
  --tint: var(--purple-500);
  background-color: var(--tint);
}
```

相关机制：

- **`variables`** 输出额外的自定义属性。作为映射时，每个都在组内每个类上获得静态值；作为列表时，每个都接收工具类的值。
- **属性映射加映射值。** 当 `property` 是映射且 `values` 条目本身是按属性名键控的映射时，每个属性选取自己的值 —— 对于在不同值下设置多个相关属性的组很有用。
- **`selector: attr-starts` / `attr-includes`** 以 `[class^="…"]` / `[class*="…"]` 为目标，而非类，并要求一个 `class` 键。Bootstrap 使用它以便 `.ratio-16x9` 能通过 `--ratio` 供给 `aspect-ratio`。
- **`child-selector`** 将规则包裹在 `:where()` 中，例如 `:where(.stack-gap-1 > *)`。零特异性意味着子元素自身的样式仍然胜出。

在 Sass 中，自定义属性名称书写时**不带前缀**。Bootstrap 的 dist 和 CDN CSS 会运行 PostCSS 添加 `--bs-`，因此自行编译源码会保持它们无前缀。

---

## 步骤 7：精简生成的 CSS

工具类是 Bootstrap CSS 中最大的一块，而映射是最省事的削减之处：

1. 如果你不需要组件，从仅工具类的入口点开始：

   ```scss
   @use "bootstrap/scss/config" with ($utilities: (…));
   @use "bootstrap/scss/bootstrap-utilities";
   ```

2. 将未使用的组设为 `null`（或 `enabled: false`），而不是依赖压缩器或清除步骤。
3. 对只在一个断点使用的组关闭 `responsive` —— 一个响应式组会花费它自身的六份副本。
4. 当你只需要几个阶梯时，缩小 `values` 映射，而不是删除整个组。

有关更全面的情况（包括 Lightning CSS 和清除），请参阅[优化]([[docsref:/customize/optimize/]])。

---

## 步骤 8：向 Bootstrap 本身添加工具类

当为框架而非项目贡献工具类时：

1. 在 `scss/_utilities.scss` 的 `$utilities` 映射中，在相关组附近添加该组，包裹在 `// scss-docs-start utils-<name>` / `// scss-docs-end utils-<name>` 标记中。
2. 当工具类应与透明度或主题色交互时，优先通过自定义属性进行组合，并复用现有令牌值（`$spacers`、`$util-opacity`、`theme-color-refs()`）而非字面量。
3. 在 `site/src/content/docs/utilities/` 中匹配页面上记录它，用 `<ScssDocs name="utils-<name>" file="scss/_utilities.scss" />` 渲染定义，如果页面是新的，则添加一个 `site/data/sidebar.yml` 条目。
4. 在 `scss/tests/utilities/_api.test.scss` 中添加覆盖，它用一个 fixture 映射直接调用生成器 mixin。
5. 运行 `npm run css`。它的 `css-docs` 步骤会重新生成文档所读取的 `dist/css/bootstrap-utilities.metadata.json` —— 将其与你的更改一起提交。

---

## 步骤 9：验证

1. 运行 `npm run css-lint`，然后运行 `npm run css`。
2. 在编译后的 CSS 中 grep 你期望的类，包括转义的变体（`\.md\\:cursor-pointer`），并确认你移除的内容都不再存在。
3. 确认新的自定义属性出现在文件顶部的 `@property` 块中 —— 如果某个缺失，说明该工具类没有通过 `property` 或 `variables` 赋值它。
4. 留意 Sass 输出中关于未知键的 `@warn` 行；它们是某个选项被拼错并被静默忽略的最快信号。
5. 在浏览器中检查特异性：工具类应仅通过层顺序就覆盖组件样式，而无需 `!important`。