---
name: bootstrap-component-js
description: 为 Bootstrap 6 组件添加 JavaScript 行为。适用于编写组件的 TypeScript 源码、扩展 BaseComponent、接入 data API、添加事件或配置选项，或集成 Floating UI 或第三方库时。
guide: /getting-started/javascript
---

# Bootstrap 6 组件 JavaScript

每个 Bootstrap 插件都是 `js/src/` 中一个扩展 `BaseComponent` 的 TypeScript 模块，`BaseComponent` 负责实例注册、配置合并和销毁清理。遵循共享结构，组件就能免费获得 `getInstance()`、`getOrCreateInstance()`、`data-bs-*` 配置、带命名空间的事件和 `dispose()`，无需自己编写其中任何一项。

源码是 TypeScript，但运行时模式与 v5 相同，只是在其上叠加了类型。Bootstrap 将它们编译为 JavaScript 并生成自己的声明文件，因此使用者不需要 `@types/bootstrap`。

关于组件的样式，请参阅 `bootstrap-component` 技能。

## 工作流

- [ ] 步骤 1：搭建模块骨架
- [ ] 步骤 2：定义配置选项
- [ ] 步骤 3：实现行为与事件
- [ ] 步骤 4：接入 data API
- [ ] 步骤 5：使用 Floating UI 定位（可选）
- [ ] 步骤 6：封装第三方库（可选）
- [ ] 步骤 7：在 dispose() 中清理
- [ ] 步骤 8：注册并测试
- [ ] 步骤 9：验证

---

## 步骤 1：搭建模块骨架

创建 `js/src/<name>.ts`。先阅读 `js/src/alert.ts` —— 它是最小的完整示例。

```ts
/**
 * --------------------------------------------------------------------------
 * Bootstrap widget.ts
 * Licensed under MIT (https://github.com/twbs/bootstrap/blob/main/LICENSE)
 * --------------------------------------------------------------------------
 */

import BaseComponent from './base-component.js'
import EventHandler from './dom/event-handler.js'

/**
 * Constants
 */

const NAME = 'widget'
const DATA_KEY = 'bs.widget'
const EVENT_KEY = `.${DATA_KEY}`
const DATA_API_KEY = '.data-api'

const EVENT_SHOW = `show${EVENT_KEY}`
const EVENT_SHOWN = `shown${EVENT_KEY}`
const EVENT_CLICK_DATA_API = `click${EVENT_KEY}${DATA_API_KEY}`

const CLASS_NAME_SHOW = 'show'
const SELECTOR_DATA_TOGGLE = '[data-bs-toggle="widget"]'

/**
 * Class definition
 */

class Widget extends BaseComponent {
  // Getters
  static override get NAME(): string {
    return NAME
  }
}

export default Widget
```

- `NAME` 是唯一必需的静态成员。`BaseComponent` 由它派生出 `DATA_KEY`（`bs.<name>`）和 `EVENT_KEY`（`.bs.<name>`），用 `Data.set()` 将实例存储在元素上，并销毁绑定到同一元素的任何先前实例。
- 保留分节注释（`Constants`、`Class definition`、`Data API implementation`）和成员分组（`constructor`、`// Getters`、`// Public`、`// Private`、`// Static`）—— `js/src/` 中的每个模块看起来都一样。
- 仓库风格：仅 ES 模块、不加分号、2 空格缩进、单引号，并且每个覆盖 `BaseComponent` 或 `Config` 的成员都要加 `override`。
- 相对导入保留 ESM 的 `.js` 扩展名，尽管磁盘上的文件是 `.ts`，因为 `tsconfig.json` 设置了 `moduleResolution: nodenext`。Rolldown、Vite 和 Vitest 都会将说明符映射回 `.ts` 源码。
- 编译器在某些方面是严格的，值得在编写前了解：`verbatimModuleSyntax` 要求标记类型导入（`import EventHandler, { type BootstrapEvent } from './dom/event-handler.js'`），而 `erasableSyntaxOnly` 排除了枚举、命名空间和构造函数参数属性。
- 将实例状态声明为 `protected declare _foo: Type`，并在构造函数中赋值，就像 `toast.ts` 那样。`declare` 仅作用于类型；一个没有初始化器的真实字段会在 `useDefineForClassFields` 下输出 `_foo = undefined`，并清除基类构造函数设置的任何内容。
- v6 **没有 `defineJQueryPlugin`**，**也没有 `js/src/util.ts`**。辅助函数位于 `js/src/util/`；DOM 包装器位于 `js/src/dom/`（`event-handler`、`selector-engine`、`manipulator`、`data`）。

---

## 步骤 2：定义配置选项

将配置形状、默认值和运行时类型声明为模块常量，然后将它们作为静态成员公开：

```ts
type WidgetConfig = {
  animation: boolean
  delay: number
}

const Default: WidgetConfig = {
  animation: true,
  delay: 5000
}

const DefaultType = {
  animation: 'boolean',
  delay: 'number'
}

class Widget extends BaseComponent {
  protected declare _config: WidgetConfig
  protected declare _timeout: number | null

  constructor(element?: string | Element | null, config?: Partial<WidgetConfig> | null) {
    super(element, config)

    this._timeout = null
  }

  // Getters
  static override get Default(): WidgetConfig {
    return Default
  }

  static override get DefaultType(): Record<string, string> {
    return DefaultType
  }

  static override get NAME(): string {
    return NAME
  }
}

export default Widget
export type { WidgetConfig }
```

- 配置类型身兼两职：`Default` 用它来标注类型，构造函数接受它的 `Partial<>`，因为调用方只传一部分，而重新声明 `protected declare _config: WidgetConfig` 缩小了 `BaseComponent` 松散配置的类型范围，使 `this._config.delay` 成为 `number`。`DefaultType` 保持为普通的字符串映射 —— 它驱动运行时检查，而非编译器。导出该类型；类型测试会导入它。
- 合并顺序由 `Config._mergeConfigObj()` 应用（后者优先）：`Default` → `data-bs-config` 中的 JSON → 各个 `data-bs-*` 属性 → 传给构造函数的对象。这些内容你都不需要编写。
- 读取 `data-bs-*` 名称时会转为驼峰式，因此 `data-bs-auto-hide="false"` 变成 `autoHide: false`。
- `DefaultType` 中的每个键都会进行校验，不匹配时抛出 `TypeError`。值以正则匹配，因此联合类型可用：`'boolean'`、`'(number|string)'`、`'(string|element|function)'`。
- 通过覆盖 `_configAfterMerge(config)` 在校验前规范化值 —— 通常在此处将选择器字符串解析为元素，或强制转换简写。

---

## 步骤 3：实现行为与事件

```ts
class Widget extends BaseComponent {
  // Public
  show(): void {
    const showEvent = EventHandler.trigger(this._element, EVENT_SHOW)

    if (showEvent.defaultPrevented) {
      return
    }

    this._element.classList.add(CLASS_NAME_SHOW)

    this._queueCallback(() => {
      EventHandler.trigger(this._element, EVENT_SHOWN)
    }, this._element, this._config.animation)
  }
}
```

- 事件成对出现：动作之前触发的不定式事件（`show.bs.widget`，可取消）和动作之后触发的过去分词事件（`shown.bs.widget`）。当“之前”事件是 `defaultPrevented` 时始终退出。
- `_queueCallback(callback, element, isAnimated)` 在 `element` 上的 CSS 过渡结束后运行回调，如果实例在过渡期间被销毁则跳过。从配置传入动画标志，使非动画组件立即触发。
- 当监听器需要上下文时添加负载：`EventHandler.trigger(this._element, EVENT_SHOWN, { relatedTarget })`。`trigger()` 返回 `BootstrapEvent`，即一个被负载键拓宽的 `Event`，因此在处理器中读回它们无需强制转换。
- 使用 `SelectorEngine`（`findOne`、`find`、`next`、`prev`、`getElementFromSelector`）查询，而非原始的 `querySelector`，并使用 `Manipulator` 读写属性。
- 使用带命名空间的常量，通过 `EventHandler.on(this._element, EVENT_MOUSEOVER, …)` 绑定内部监听器，这样 `dispose()` 可以在一次调用中移除它们。

---

## 步骤 4：接入 data API

data API 位于模块底部、类之后，作为导入的副作用：

```ts
/**
 * Data API implementation
 */

EventHandler.on(document, EVENT_CLICK_DATA_API, SELECTOR_DATA_TOGGLE, function (event) {
  event.preventDefault()
  Widget.getOrCreateInstance(this).toggle()
})
```

- 从 `document` 进行委托，并用 `.data-api` 给事件加命名空间，使其与用户监听器保持可区分。
- 当你需要委托元素时使用 `function` 而非箭头函数：`EventHandler` 为回调的 `this` 标注类型，因此 `this` 就是与 `SELECTOR_DATA_TOGGLE` 匹配的元素。仅在需要实际点击目标时才使用箭头函数并访问 `event.target`。
- 优先使用 `js/src/util/component-functions.ts` 中的共享辅助函数，而非手工编写的处理器：
  - `enableDismissTrigger(Widget)` 将 `[data-bs-dismiss="widget"]` 连接到 `hide()`。对于其他任何情况，传入方法名：`enableDismissTrigger(Alert, 'close')`。
  - `eventActionOnPlugin(Widget, 'click', SELECTOR_DATA_TOGGLE, 'toggle')` 处理“触发器通过 `data-bs-target` 指向一个或多个目标”的情况，并跳过被禁用的元素。
- 由于这些是副作用，data API 仅在模块被导入后才存在。任何导入单个组件文件的东西都会获得该组件的 data API，别无其他。

---

## 步骤 5：使用 Floating UI 定位（可选）

菜单、工具提示和弹出框使用 `@floating-ui/dom` 定位，这是一个可选的 peer 依赖。在调用 `super()` 之前在构造函数中为它做防护 —— 这里合法，因为类声明了它的字段而非初始化它们：

```ts
import { autoUpdate, computePosition } from '@floating-ui/dom'

class Widget extends BaseComponent {
  protected declare _floatingCleanup: (() => void) | null

  constructor(element?: string | Element | null, config?: Partial<WidgetConfig> | null) {
    if (typeof computePosition === 'undefined') {
      throw new TypeError('Bootstrap\'s widgets require Floating UI (https://floating-ui.com)')
    }

    super(element, config)
    this._floatingCleanup = null
  }
}
```

在元素显示时创建定位器，并保留清理函数以便取消它：

```ts
class Widget extends BaseComponent {
  // Private
  protected _createFloating(): void {
    this._updateFloatingPosition()
    this._floatingCleanup = autoUpdate(this._element, this._floatingEl, () => this._updateFloatingPosition())
  }

  protected _disposeFloating(): void {
    if (this._floatingCleanup) {
      this._floatingCleanup()
      this._floatingCleanup = null
    }
  }
}
```

`js/src/util/floating-ui.ts` 处理定位，因此你无需重新实现：`getDefaultPlacement()` 为 RTL 翻转 `-start` / `-end`，`parseResponsivePlacement()` 和 `getResponsivePlacement()` 支持 `data-bs-placement="bottom-start md:top-end"`，而 `createBreakpointListeners()` / `disposeBreakpointListeners()` 在断点变化时重新定位。

---

## 步骤 6：封装第三方库（可选）

`js/src/datepicker.ts` 封装了 `vanilla-calendar-pro`，是此模式的参考：

1. 保留 Bootstrap 的配置面。用户设置 `data-bs-*` 选项；一个私有构造器（`_buildCalendarOptions()`）将它们转换为该库的选项形状。
2. 在从构造函数调用的私有初始化器中实例化，并将实例保存在一个用该库自身类型标注的私有字段中（`protected declare _calendar: Calendar | null`）。
3. 将该库的回调重新作为带命名空间的 Bootstrap 事件发出，使使用者只需了解一个 API。
4. 在 `dispose()` 中、`super.dispose()` 之前调用该库的清理，并将字段置为 null。
5. 将包添加到 `package.json` 的 `peerDependencies`，为其缺失做防护，并在组件的文档页面上记录额外的安装步骤。

不要分叉或内嵌该库，也不要将其实例作为公共 API 暴露 —— 用户需要的任何东西都应是 Bootstrap 类上的方法或事件。

---

## 步骤 7：在 dispose() 中清理

```ts
class Widget extends BaseComponent {
  // Public
  override dispose(): void {
    clearTimeout(this._timeout!)
    this._observer?.disconnect()
    this._disposeFloating()

    super.dispose()
  }
}
```

`super.dispose()` 移除 `Data` 条目、移除在 `EVENT_KEY` 下绑定到 `this._element` 的每个监听器，并将实例自身的属性置空。其余的一切都需要你先撤销：定时器、`MutationObserver` / `ResizeObserver` 实例、绑定在 `document` 或 `window` 上的监听器、Floating UI 的清理，以及第三方实例。这里的泄漏会表现为失败的 “should dispose” 规格。

---

## 步骤 8：注册并测试

1. 将导出添加到 `js/src/index.ts`：

   ```ts
   export { default as Widget } from './widget.js'
   ```

   该桶文件是包的入口点，同时供给 `dist/js/bootstrap.js` 和 bundle。无需更新其他东西：Rolldown 从 `js/src/index.ts` 构建，`build/build-plugins.mjs` 用 glob 匹配 `js/src/**/*.ts` 生成 `js/dist/` 中的每插件文件，而 Vitest 会拾取 `js/tests/unit/**/*.spec.js`。

2. 扩展两个类型测试。`js/tests/types/api.ts` 针对源码断言公共表面；`js/tests/types/consumer.ts` 针对随附的 `js/dist/*.d.ts` 断言同样的表面，通过包名导入，就像下游项目那样。将类、其配置类型及其方法添加到两者 —— 声明生成的 bug 会通过第一个而失败于第二个。

3. 在 `js/tests/unit/<name>.spec.js` 添加规格。规格是纯 JavaScript，并通过 Vitest 浏览器模式在真实的 Chromium 中运行：

   ```js
   import Widget from '../../src/widget.js'
   import { clearFixture, getFixture } from '../helpers/fixture.js'

   describe('Widget', () => {
     let fixtureEl

     beforeAll(() => {
       fixtureEl = getFixture()
     })

     afterEach(() => {
       clearFixture()
     })

     it('should expose the plugin name and data key', () => {
       expect(Widget.NAME).toEqual('widget')
       expect(Widget.DATA_KEY).toEqual('bs.widget')
     })
   })
   ```

   - `describe`、`it`、`expect` 和这些钩子是全局的（`js/tests/vitest.config.mts` 中 `globals: true`），因此不要导入它们。当你需要间谍或假定时器时从 `vitest` 导入 `vi` —— 这是新规格的首选 API。
   - `js/tests/vitest-setup.js` 将旧规格所针对的 Jasmine API 映射到 Vitest，因此 `spyOn`、`jasmine.clock()`、`toHaveClass`、`toBeTrue`、`toBeFalse` 和 `toHaveSize` 仍然有效。两个陷阱：垫片后的 `spyOn` 会打桩该方法（要调用真实方法请添加 `.and.callThrough()`），并且 Vitest 4 移除了 `done` 回调，因此异步测试返回一个 promise 并从监听器解析它。
   - 用选择器和元素覆盖构造函数、来自 `data-bs-*` 的配置、每个公共方法、包括可取消事件在内的两个事件、无需手动实例化的 data API，以及 `dispose()`。覆盖率统计 `js/src` 中的每个文件，因此没有规格的组件会把运行拖到 `js/tests/vitest.config.mts` 中的阈值以下（语句、函数和行 90%；分支 88%），并使构建失败。

4. 在组件的文档页面上记录它：将 `js: optional`（或 `js: required`）添加到 frontmatter，在 `### Options` 部分添加 `<JsDataAttributes />`，并为选项、方法和事件添加 `<BsTable>` 表格。演示片段位于 `site/src/assets/partials/snippets.js`，用 `<JsDocs name="live-widget" file="site/src/assets/partials/snippets.js" />` 渲染。

---

## 步骤 9：验证

1. `npm run js-lint`
2. `npm run js-typecheck` —— 对 `js/src` 和类型测试运行 `tsc --noEmit`。
3. `npm run js-test-unit`，或运行 `npm run js-test` 以添加两个 Rolldown 集成 bundle，它们证明模块是可 tree-shake 的。Playwright 每台机器需要安装一次浏览器（`npx playwright install chromium`），而 `npm run js-debug` 会在可见浏览器中运行规格。
4. `npm run js` —— Rolldown 将源码编译到 `dist/js` 和 `js/dist`，terser 压缩，`tsc` 输出 `.d.ts` 文件。检查 bundle 的增长大致符合预期；`npm run bundlewatch` 强制实施大小预算。
5. `npm start` 并在其文档页面上试用组件，既用键盘也用鼠标。

---

## 在你自己的项目中

`package.json` 将 `bootstrap/js/src/*.js` 映射到编译后的 `js/dist/*.js` 及其声明，因此相同的说明符在 JavaScript 和 TypeScript 中都能工作，自定义组件也可以基于同一个基类构建：

```ts
import BaseComponent from 'bootstrap/js/src/base-component.js'
import EventHandler from 'bootstrap/js/src/dom/event-handler.js'

class Widget extends BaseComponent {
  static override get NAME(): string {
    return 'widget'
  }
}
```

有两点需要记住。导入 Bootstrap 组件模块会作为副作用运行其 data API，这在应用入口点中是想要的，但在库内部则不是。并且 `DATA_KEY` 派生为 `bs.<name>`，因此要选择一个不与 Bootstrap 插件冲突的 `NAME`，否则你的实例会在共享元素上替换它们的实例。