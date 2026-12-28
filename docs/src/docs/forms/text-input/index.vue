<template>
  <article class="docs-content">
    <h1>{{ title }}</h1>
    <p class="lead">{{ description }}</p>

    <div class="docs-callout docs-callout-info">
      单行输入框基于 <a href="https://bootstrap-zh.cn/docs/5.3/forms/form-control">Bootstrap 表单控件</a>。以下示例使用原生
      <code>&lt;input&gt;</code> 元素，配合 Bootstrap 样式类与 Vue 的 <code>v-model</code> 实现，原生属性与 Bootstrap 类名均可直接使用。
    </div>

    <h2 id="basic-usage">基础用法<a class="anchor-link" href="#basic-usage" aria-label="基础用法"></a></h2>
    <p>
      使用原生 <code>&lt;input type="text"&gt;</code> 元素并添加 <code>.form-control</code> 样式类，通过
      <code>v-model</code> 双向绑定输入值。密码、数字、日期、时间、邮箱、电话和搜索等其他类型见下文对应章节。
    </p>
    <div class="docs-example">
      <BasicUsage />
    </div>
    <CodeWrapper :code="BasicUsageCode" />

    <h2 id="with-label">普通标签<a class="anchor-link" href="#with-label" aria-label="普通标签"></a></h2>
    <p>
      使用 <code>&lt;label&gt;</code> 的 <code>for</code> 属性关联输入框的
      <code>id</code>，既能提升可访问性，也能在点击标签时聚焦输入框。示例包含基础标签、水平排列的表单标签（<code>.col-form-label</code>），以及配合
      <code>.form-control-sm</code>、<code>.form-control-lg</code> 和 <code>.col-form-label-sm</code>、<code>.col-form-label-lg</code>
      使用的小、大尺寸组合。
    </p>
    <div class="docs-example">
      <WithLabel />
    </div>
    <CodeWrapper :code="WithLabelCode" />

    <h2 id="float-label">浮动标签<a class="anchor-link" href="#float-label" aria-label="浮动标签"></a></h2>
    <p>
      将 <code>&lt;input&gt;</code> 和 <code>&lt;label&gt;</code> 放在 <code>.form-floating</code> 容器中即可启用浮动标签。输入框必须具有非空的
      <code>placeholder</code> 属性，<strong>并且必须放在 <code>&lt;label&gt;</code> 前面</strong>。更多示例见
      <a href="https://bootstrap-zh.cn/docs/5.3/forms/floating-labels/">Bootstrap 浮动标签</a>。
    </p>
    <div class="docs-example">
      <FloatLabel />
    </div>
    <CodeWrapper :code="FloatLabelCode" />

    <h2 id="size">尺寸<a class="anchor-link" href="#size" aria-label="尺寸"></a></h2>
    <p>使用 <code>.form-control-lg</code> 和 <code>.form-control-sm</code> 调整输入框的高度、内边距和字号；不添加尺寸类时为默认大小。</p>
    <div class="docs-example">
      <Size />
    </div>
    <CodeWrapper :code="SizeCode" />

    <h2 id="text-tip">文本提示<a class="anchor-link" href="#text-tip" aria-label="文本提示"></a></h2>
    <p>
      输入框下方的文本提示可以使用 <code>.form-text</code> 设置样式。如果使用块级元素，则会添加上外边距，以便与上方的输入框之间留出间距。示例中的密码框通过
      <code>aria-describedby</code> 关联到下方的提示文本。
    </p>
    <div class="docs-callout docs-callout-warning">
      <strong>无障碍提示：</strong>应使用 <code>aria-describedby</code> 属性，将文本提示的 <code>id</code>
      关联到它所属的表单控件。这能确保屏幕阅读器等辅助技术在用户聚焦或进入控件时朗读该提示。
    </div>
    <div class="docs-example">
      <TextTip />
    </div>
    <CodeWrapper :code="TextTipCode" />

    <h2 id="disabled-status">禁用状态<a class="anchor-link" href="#disabled-status" aria-label="禁用状态"></a></h2>
    <p>
      在输入框上添加 <code>disabled</code> 布尔属性可使其显示为灰色、移除指针事件并阻止聚焦，其值也不会随表单提交。示例包含仅设置
      <code>disabled</code> 的输入框，以及同时设置 <code>disabled</code> 和 <code>readonly</code> 的写法。
    </p>
    <div class="docs-example">
      <DisabledStatus />
    </div>
    <CodeWrapper :code="DisabledStatusCode" />

    <h2 id="readonly-status">只读状态<a class="anchor-link" href="#readonly-status" aria-label="只读状态"></a></h2>
    <p>
      在输入框上添加 <code>readonly</code> 布尔属性可阻止用户修改输入框的值，但值仍会随表单提交。<code>readonly</code> 输入框仍然可以聚焦和选中，而
      <code>disabled</code> 输入框则不能。
    </p>
    <div class="docs-example">
      <ReadonlyStatus />
    </div>
    <CodeWrapper :code="ReadonlyStatusCode" />

    <h2 id="readonly-text">只读纯文本<a class="anchor-link" href="#readonly-text" aria-label="只读纯文本"></a></h2>
    <p>
      如果你希望表单中的 <code>&lt;input readonly&gt;</code> 元素以纯文本样式显示，请将 <code>.form-control</code> 替换为
      <code>.form-control-plaintext</code>，以移除默认的表单字段样式并保留正确的 <code>margin</code> 和
      <code>padding</code>。示例上方是只读纯文本用户名，下方是普通可编辑的地址输入框，便于对比两者的布局与样式。
    </p>
    <div class="docs-example">
      <ReadonlyText />
    </div>
    <CodeWrapper :code="ReadonlyTextCode" />

    <h2 id="group">组合型输入框<a class="anchor-link" href="#group" aria-label="组合型输入框"></a></h2>
    <p>
      通过在输入框的左侧或右侧添加文本、按钮或按钮组来扩展输入框，多个附加项和输入框需放在同一个
      <code>.input-group</code> 中。更多示例见 <a href="https://bootstrap-zh.cn/docs/5.3/forms/input-group/">Bootstrap 输入框组</a>。
    </p>
    <h3 id="group-text">文本附加项<a class="anchor-link" href="#group-text" aria-label="文本附加项"></a></h3>
    <p>
      将文本放入 <code>.input-group-text</code> 即可作为附加项，可以只放在输入框左侧或右侧，也可以同时在两侧放置。示例还展示了在输入框组外使用
      <code>.form-text</code> 显示帮助文本，以及将附加项与 <code>.form-floating</code> 浮动标签组合使用。
    </p>
    <div class="docs-example">
      <GroupText />
    </div>
    <CodeWrapper :code="GroupTextCode" />
    <h3 id="group-button">按钮附加项<a class="anchor-link" href="#group-button" aria-label="按钮附加项"></a></h3>
    <p>
      将按钮放入输入框组即可作为附加项，按钮可以位于输入框左侧或右侧，也可以在同一侧放置多个按钮。示例中右侧带有清除图标的按钮会在点击时将输入框的绑定值清空。
    </p>
    <div class="docs-example">
      <GroupButton />
    </div>
    <CodeWrapper :code="GroupButtonCode" />
    <h3 id="group-many">多个输入框<a class="anchor-link" href="#group-many" aria-label="多个输入框"></a></h3>
    <p>
      在同一个 <code>.input-group</code> 中放入多个
      <code>.form-control</code>，即可将多个输入框组合在一起。示例以一个文本附加项配合“名”和“姓”两个输入框，每个输入框都通过 <code>aria-label</code> 说明用途。
    </p>
    <div class="docs-example">
      <GroupMany />
    </div>
    <CodeWrapper :code="GroupManyCode" />
    <h3 id="group-dropdown">下拉菜单附加项<a class="anchor-link" href="#group-dropdown" aria-label="下拉菜单附加项"></a></h3>
    <p>
      使用 <code>BvDropdown</code> 组件可以在输入框左侧或右侧添加下拉菜单，并通过 <code>toggle-class</code> 保留按钮样式；右侧按钮通过
      <code>placement="bottom-end"</code> 让菜单右对齐。也可以将普通按钮与添加了 <code>.dropdown-toggle-split</code> 样式的
      <code>BvDropdown</code> 组合成分段式按钮，放在输入框的任一侧。位于输入框左侧的按钮需要添加 <code>.rounded-end-0</code>，原因如下。
    </p>
    <div class="docs-callout docs-callout-warning">
      <strong class="d-block mb-1">为什么左侧下拉按钮要添加 <code>.rounded-end-0</code>？</strong>
      <p class="mb-0">
        Bootstrap 的 <code>.input-group</code> 依赖子元素的位置选择器（如
        <code>:first-child</code>、<code>:last-child</code>、<code>:nth-last-child(n+3)</code>）自动分配各控件的左右圆角，并对
        <code>.dropdown-toggle</code>、<code>.dropdown-menu</code> 设置了单独的匹配条件；当输入框组带有
        <code>.has-validation</code> 时，所需的兄弟节点数量还会增加。由于 <code>BvDropdown</code> 不使用
        <code>.dropdown</code>
        包裹层，组件结构（例如菜单是否作为兄弟节点渲染）以及校验反馈元素都会影响兄弟节点的数量与位置，这些位置选择器可能无法命中，导致按钮右侧仍保留圆角，与后面的输入框拼接时出现圆角缝隙或边框重叠。
      </p>
      <p class="mt-2 mb-0">
        在左侧下拉按钮（包括分段按钮中的下拉切换按钮）的 <code>toggle-class</code> 中显式添加 Bootstrap 工具类
        <code>.rounded-end-0</code
        >，即可强制移除按钮右侧圆角，使其与右侧输入框无缝衔接。右侧按钮本身就位于输入框组末尾，应保留右侧圆角，因此不需要添加该工具类。
      </p>
    </div>
    <div class="docs-example">
      <GroupDropdown />
    </div>
    <CodeWrapper :code="GroupDropdownCode" />
    <h3 id="group-check-radio">复选框和单选框<a class="anchor-link" href="#group-check-radio" aria-label="复选框和单选框"></a></h3>
    <p>
      在 <code>.input-group-text</code> 中放置复选框或单选框，即可将其作为输入框组的附加项。当附加项中没有可见文本时，建议为 <code>.form-check-input</code> 添加
      <code>.mt-0</code>，以避免垂直对齐偏移。
    </p>
    <div class="docs-example">
      <GroupCheckRadio />
    </div>
    <CodeWrapper :code="GroupCheckRadioCode" />
    <h3 id="group-size">组合型尺寸<a class="anchor-link" href="#group-size" aria-label="组合型尺寸"></a></h3>
    <p>
      将 <code>.input-group-sm</code> 或 <code>.input-group-lg</code> 添加到
      <code>.input-group</code> 本身，组内的输入框和附加项会自动调整尺寸，无需在每个元素上重复设置尺寸类；不添加时为默认尺寸。
    </p>
    <p><strong>不支持仅对输入框组中的单个元素设置尺寸。</strong></p>
    <div class="docs-example">
      <GroupSize />
    </div>
    <CodeWrapper :code="GroupSizeCode" />

    <h2 id="input-len-limit">输入长度限制<a class="anchor-link" href="#input-len-limit" aria-label="输入长度限制"></a></h2>
    <p>
      通过 <code>maxlength</code> 属性设置最大输入长度。示例使用 <code>v-model</code> 绑定文本，并通过字符串的
      <code>length</code> 实时显示已输入字数，分别演示了在输入框组内显示计数，以及在输入框下方以 <code>.form-text</code>
      右对齐显示计数两种样式。两个输入框共用同一个绑定值，因此内容和计数会保持同步。
    </p>
    <p class="small text-body-secondary">
      <code>maxlength</code> 由浏览器限制用户的输入长度，但仍应在服务端校验最终提交的数据；另外 <code>length</code> 按 UTF-16 码元计数，部分字符（如
      emoji）会占用两个长度。
    </p>
    <div class="docs-example">
      <InputLenLimit />
    </div>
    <CodeWrapper :code="InputLenLimitCode" />

    <h2 id="datalist">数据列表 datalist<a class="anchor-link" href="#datalist" aria-label="数据列表 datalist"></a></h2>
    <p>
      通过输入框的 <code>list</code> 属性关联 <code>&lt;datalist&gt;</code> 的 <code>id</code>，即可为输入框提供一组可自动完成或供选择的
      <code>&lt;option&gt;</code> 建议。与 <code>&lt;select&gt;</code> 不同，<code>&lt;datalist&gt;</code>
      只提供建议，用户仍然可以输入列表之外的值。虽然大多数浏览器和操作系统都提供了一定支持，但下拉菜单的样式和交互并不一致。
    </p>
    <div class="docs-example">
      <Datalist />
    </div>
    <CodeWrapper :code="DatalistCode" />

    <h2 id="password">密码输入<a class="anchor-link" href="#password" aria-label="密码输入"></a></h2>
    <p>
      <code>&lt;input type="password"&gt;</code>
      用于输入密码等敏感信息。它提供视觉遮蔽（字符显示为圆点或星号），但<strong>不提供任何实质性的安全保护</strong>——值在 DOM 中仍是明文，传输安全依赖 HTTPS。
    </p>
    <p><code>autocomplete</code> 属性直接影响密码管理器的识别与填充行为，常见取值如下：</p>
    <div class="table-responsive">
      <table class="table">
        <thead>
          <tr>
            <th>场景</th>
            <th>推荐值</th>
            <th>描述</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>登录时的当前密码</td>
            <td><code>current-password</code></td>
            <td>用于填写已有账号的密码，便于密码管理器自动填充已保存的凭据。用错会导致密码管理器无法正确识别字段。</td>
          </tr>
          <tr>
            <td>注册时的新密码</td>
            <td><code>new-password</code></td>
            <td>用于注册或修改密码，密码管理器可据此提供生成强密码的建议，而不是自动填充旧密码。</td>
          </tr>
          <tr>
            <td>一次性验证码</td>
            <td><code>one-time-code</code></td>
            <td>
              用于一次性验证码（如短信验证码），移动端可在键盘或自动填充栏中直接建议收到的验证码，减少手动切换应用复制粘贴的麻烦。通常用于验证码输入框，也可以用于密码框。
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <p>
      示例分别以基础输入框、带锁图标的输入框组和浮动标签三种布局，演示了 <code>current-password</code>、<code>new-password</code> 和
      <code>one-time-code</code> 的用法。
    </p>
    <div class="docs-example">
      <Password />
    </div>
    <CodeWrapper :code="PasswordCode" />

    <h2 id="number">数字输入<a class="anchor-link" href="#number" aria-label="数字输入"></a></h2>
    <p>
      <code>&lt;input type="number"&gt;</code> 用于输入数字，浏览器通常会提供步进按钮，移动端则倾向于唤起数字键盘。示例通过
      <code>v-model</code> 绑定数值，并分别展示默认样式与添加 <code>.border-primary</code> 自定义边框颜色的效果。
    </p>
    <p class="small text-body-secondary">
      <strong>注意：</strong>不同浏览器对数字输入的步进、限制和小数输入表现存在差异，<code>min</code>、<code>max</code>、<code>step</code>
      等属性仅提供客户端约束，始终应在服务端校验提交的值。
    </p>
    <div class="docs-example">
      <Number />
    </div>
    <CodeWrapper :code="NumberCode" />

    <h2 id="date">日期输入<a class="anchor-link" href="#date" aria-label="日期输入"></a></h2>
    <p>
      <code>&lt;input type="date"&gt;</code> 提供浏览器原生的日期选择器，绑定值的格式为 <code>YYYY-MM-DD</code>。示例通过 <code>min</code> 和 <code>max</code>
      限制可选日期范围，并展示两种布局：独立日期输入框，以及右侧带有清除按钮的输入框组——点击按钮会将绑定值置空。下方
      <code>&lt;output&gt;</code> 实时显示当前值；两个输入框共用同一个绑定值。
    </p>
    <p class="small text-body-secondary">
      <strong>注意：</strong>原生日期控件的界面和交互因浏览器与操作系统而异，<code>min</code> / <code>max</code>
      仅提供客户端约束，始终应在服务端再次校验日期范围。
    </p>
    <div class="docs-example">
      <Date />
    </div>
    <CodeWrapper :code="DateCode" />

    <h2 id="time">时间输入<a class="anchor-link" href="#time" aria-label="时间输入"></a></h2>
    <p>
      <code>&lt;input type="time"&gt;</code> 提供浏览器原生的时间选择器，绑定值通常为
      <code>HH:mm</code>（设置秒或小数秒时可能包含秒）。示例展示独立时间输入框，以及右侧带有清除按钮的输入框组——点击按钮会将绑定值置空，下方
      <code>&lt;output&gt;</code> 实时显示当前值；两个输入框共用同一个绑定值。
    </p>
    <p class="small text-body-secondary">
      <strong>注意：</strong>原生时间控件的界面和精度因浏览器、操作系统而异，且 <code>min</code>、<code>max</code>、<code>step</code>
      等属性在不同设备上的支持度不同，使用前请做好目标浏览器测试，并始终在服务端校验。
    </p>
    <div class="docs-example">
      <Time />
    </div>
    <CodeWrapper :code="TimeCode" />

    <h2 id="email">邮件输入<a class="anchor-link" href="#email" aria-label="邮件输入"></a></h2>
    <p>
      <code>&lt;input type="email"&gt;</code> 用于输入电子邮箱地址。在移动设备上，它通常会唤起带有 <code>@</code> 键优化的键盘，便于快速输入。示例使用
      <code>.form-control</code> 与 <code>v-model</code> 绑定邮箱值。
    </p>
    <p class="small text-body-secondary">
      <strong>注意：</strong>浏览器的原生校验只会检查邮箱格式是否基本符合要求，不会验证地址是否真实存在，始终应在服务端校验。
    </p>
    <div class="docs-example">
      <Email />
    </div>
    <CodeWrapper :code="EmailCode" />

    <h2 id="tel">电话输入<a class="anchor-link" href="#tel" aria-label="电话输入"></a></h2>
    <p>
      <code>&lt;input type="tel"&gt;</code>
      用于输入电话号码。它的主要价值在于移动端唤起便于输入号码的键盘，以及配合 <code>autocomplete</code> 实现自动填充；但浏览器不会像处理
      <code>email</code> 那样校验其格式，因为各国电话号码格式差异很大。示例使用 <code>.form-control</code> 与 <code>v-model</code> 绑定号码。
    </p>
    <p class="small text-body-secondary">
      <strong>注意：</strong>始终应在服务端校验电话号码是否有效，如有需要可结合 <code>pattern</code> 属性做简单的客户端格式限制。
    </p>
    <div class="docs-example">
      <Tel />
    </div>
    <CodeWrapper :code="TelCode" />

    <h2 id="search">搜索词输入<a class="anchor-link" href="#search" aria-label="搜索词输入"></a></h2>
    <p>
      <code>&lt;input type="search"&gt;</code>
      用于输入搜索关键词。示例展示两种提交方式：第一种直接监听输入框的 <code>Enter</code> 键（<code>@keydown.enter</code>），第二种将输入框与提交按钮放入
      <code>&lt;form&gt;</code>，通过表单的 <code>submit</code> 事件处理。两个输入框都设置了
      <code>enterkeyhint="search"</code>，提示移动端键盘将回车键显示为“搜索”，并使用 <code>v-model.trim</code> 自动去除首尾空白；<code>handleSearch</code>
      会在关键词非空时调用 <code>alertMessage</code> 弹出提示，用于演示搜索动作。
    </p>
    <p>与 <code>type="text"</code> 相比，主要差异有两点：</p>
    <ul class="ps-3">
      <li>浏览器可能会显示内置的清除按钮，点击即可立即清空搜索词；在部分浏览器（如 Chrome）中按 <kbd>Esc</kbd> 键也可清除。</li>
      <li>浏览器倾向于保存用户在该站点输入过的搜索历史，并在后续输入时作为自动完成建议展示。</li>
    </ul>
    <div class="docs-example">
      <Search />
    </div>
    <CodeWrapper :code="SearchCode" />

    <DocsPager />
  </article>

  <nav v-scrollspy class="docs-toc" aria-label="本页目录">
    <ul>
      <li><a href="#basic-usage">基础用法</a></li>
      <li><a href="#with-label">普通标签</a></li>
      <li><a href="#float-label">浮动标签</a></li>
      <li><a href="#size">尺寸</a></li>
      <li><a href="#text-tip">文本提示</a></li>
      <li><a href="#disabled-status">禁用状态</a></li>
      <li><a href="#readonly-status">只读状态</a></li>
      <li><a href="#readonly-text">只读纯文本</a></li>
      <li>
        <a href="#group">组合型输入框</a>
        <ul>
          <li><a href="#group-text">文本附加项</a></li>
          <li><a href="#group-button">按钮附加项</a></li>
          <li><a href="#group-many">多个输入框</a></li>
          <li><a href="#group-dropdown">下拉菜单附加项</a></li>
          <li><a href="#group-check-radio">复选框和单选框</a></li>
          <li><a href="#group-size">组合型尺寸</a></li>
        </ul>
      </li>
      <li><a href="#input-len-limit">输入长度限制</a></li>
      <li><a href="#datalist">数据列表 datalist</a></li>
      <li><a href="#password">密码输入</a></li>
      <li><a href="#number">数字输入</a></li>
      <li><a href="#date">日期输入</a></li>
      <li><a href="#time">时间输入</a></li>
      <li><a href="#email">邮件输入</a></li>
      <li><a href="#tel">电话输入</a></li>
      <li><a href="#search">搜索词输入</a></li>
    </ul>
  </nav>
</template>

<script setup>
const title = '单行输入框';
const description = '浏览器原生提供的单行输入控件，支持文本、密码、数字、日期、时间、邮箱、电话和搜索等类型，适用于收集短文本信息。';

import BasicUsage from './basic-usage.vue';
import WithLabel from './with-label.vue';
import FloatLabel from './float-label.vue';
import Size from './size.vue';
import TextTip from './text-tip.vue';
import DisabledStatus from './disabled-status.vue';
import ReadonlyStatus from './readonly-status.vue';
import ReadonlyText from './readonly-text.vue';
import GroupText from './group-text.vue';
import GroupButton from './group-button.vue';
import GroupMany from './group-many.vue';
import GroupDropdown from './group-dropdown.vue';
import GroupCheckRadio from './group-check-radio.vue';
import GroupSize from './group-size.vue';
import InputLenLimit from './input-len-limit.vue';
import Datalist from './datalist.vue';
import Password from './password.vue';
import Number from './number.vue';
import Date from './date.vue';
import Time from './time.vue';
import Email from './email.vue';
import Tel from './tel.vue';
import Search from './search.vue';

import BasicUsageCode from './basic-usage.vue?raw';
import WithLabelCode from './with-label.vue?raw';
import FloatLabelCode from './float-label.vue?raw';
import SizeCode from './size.vue?raw';
import TextTipCode from './text-tip.vue?raw';
import DisabledStatusCode from './disabled-status.vue?raw';
import ReadonlyStatusCode from './readonly-status.vue?raw';
import ReadonlyTextCode from './readonly-text.vue?raw';
import GroupTextCode from './group-text.vue?raw';
import GroupButtonCode from './group-button.vue?raw';
import GroupManyCode from './group-many.vue?raw';
import GroupDropdownCode from './group-dropdown.vue?raw';
import GroupCheckRadioCode from './group-check-radio.vue?raw';
import GroupSizeCode from './group-size.vue?raw';
import InputLenLimitCode from './input-len-limit.vue?raw';
import DatalistCode from './datalist.vue?raw';
import PasswordCode from './password.vue?raw';
import NumberCode from './number.vue?raw';
import DateCode from './date.vue?raw';
import TimeCode from './time.vue?raw';
import EmailCode from './email.vue?raw';
import TelCode from './tel.vue?raw';
import SearchCode from './search.vue?raw';

import CodeWrapper from '@/components/CodeWrapper.vue';
import DocsPager from '@/components/DocsPager.vue';
import { useSeoMeta } from '@unhead/vue';
import data from '@/assets/data.js';
useSeoMeta({
  title: `${title} - ${data.title}`,
  description: description
});
</script>
