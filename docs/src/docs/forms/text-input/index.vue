<template>
  <article class="docs-content">
    <h1>{{ title }}</h1>
    <p class="lead">{{ description }}</p>

    <div class="docs-callout docs-callout-info">
      单行输入框是基于 <a href="https://bootstrap-zh.cn/docs/5.3/forms/form-control">Bootstrap 表单控件</a> 做了一些 Vue 示例，其官方 API 可直接使用。
    </div>

    <h2 id="basic-usage">基础用法<a class="anchor-link" href="#basic-usage" aria-label="基础用法"></a></h2>
    <p>HTML 原生实现方式 <code>&lt;input type="text | password | number | date | time | email | tel | search"&gt;</code>。</p>
    <div class="docs-example">
      <BasicUsage />
    </div>
    <CodeWrapper :code="BasicUsageCode" />

    <h2 id="with-label">普通标签<a class="anchor-link" href="#with-label" aria-label="普通标签"></a></h2>
    <p>用 <code>label</code> 关联 <code>input</code> 可提升可访问性，点击标签也能聚焦输入框。</p>
    <div class="docs-example">
      <WithLabel />
    </div>
    <CodeWrapper :code="WithLabelCode" />

    <h2 id="float-label">浮动标签<a class="anchor-link" href="#float-label" aria-label="浮动标签"></a></h2>
    <p>
      <code>&lt;input&gt;</code> 都必须具有非空的 <code>placeholder</code> 属性。<strong>另外请注意</strong>，<code>&lt;input&gt;</code>
      必须放在前面。更多示例见 <a href="https://bootstrap-zh.cn/docs/5.3/forms/floating-labels/">Bootstrap 浮动标签</a>。
    </p>
    <div class="docs-example">
      <FloatLabel />
    </div>
    <CodeWrapper :code="FloatLabelCode" />

    <h2 id="size">尺寸<a class="anchor-link" href="#size" aria-label="尺寸"></a></h2>
    <p>使用 <code>.form-control-lg</code> 和 <code>.form-control-sm</code> 等类设置高度。</p>
    <div class="docs-example">
      <Size />
    </div>
    <CodeWrapper :code="SizeCode" />

    <h2 id="text-tip">文本提示<a class="anchor-link" href="#text-tip" aria-label="文本提示"></a></h2>
    <p>输入框下方的文本提示可以使用 <code>.form-text</code> 设置样式。如果使用块级元素，则会添加上外边距，以便与上方的输入框之间留出间距。</p>
    <p class="text-bg-warning">
      如有无障碍需求，应使用
      <code>aria-describedby</code> 属性将表单文本明确关联到它所属的表单控件。这将确保辅助技术——例如屏幕阅读器——在用户聚焦或进入控件时朗读该文本提示。
    </p>
    <div class="docs-example">
      <TextTip />
    </div>
    <CodeWrapper :code="TextTipCode" />

    <h2 id="disabled-status">禁用状态<a class="anchor-link" href="#disabled-status" aria-label="禁用状态"></a></h2>
    <p>在输入框上添加 <code>disabled</code> 布尔属性可使其显示为灰色、移除指针事件并阻止聚焦。</p>
    <div class="docs-example">
      <DisabledStatus />
    </div>
    <CodeWrapper :code="DisabledStatusCode" />

    <h2 id="readonly-status">只读状态<a class="anchor-link" href="#readonly-status" aria-label="只读状态"></a></h2>
    <p>
      在输入框上添加 <code>readonly</code> 布尔属性可阻止修改输入框的值。<code>readonly</code> 输入框仍然可以聚焦和选中，而 <code>disabled</code> 输入框则不能。
    </p>
    <div class="docs-example">
      <ReadonlyStatus />
    </div>
    <CodeWrapper :code="ReadonlyStatusCode" />

    <h2 id="readonly-text">只读纯文本<a class="anchor-link" href="#readonly-text" aria-label="只读纯文本"></a></h2>
    <p>
      如果你希望表单中的 <code>&lt;input readonly&gt;</code> 元素以纯文本样式显示，请将 <code>.form-control</code> 替换为
      <code>.form-control-plaintext</code>，以移除默认的表单字段样式并保留正确的 <code>margin</code> 和 <code>padding</code>。
    </p>
    <div class="docs-example">
      <ReadonlyText />
    </div>
    <CodeWrapper :code="ReadonlyTextCode" />

    <h2 id="group">组合型输入框<a class="anchor-link" href="#group" aria-label="组合型输入框"></a></h2>
    <p>
      通过在输入框的任意一侧添加文本、按钮或按钮组，轻松扩展输入框。更多示例见
      <a href="https://bootstrap-zh.cn/docs/5.3/forms/input-group/">Bootstrap 输入框组</a>。
    </p>
    <h3 id="group-text">文本附加项<a class="anchor-link" href="#group-text" aria-label="文本附加项"></a></h3>
    <p>在输入框的任一侧放置一个文本。你也可以在输入框的两侧各放置一个。</p>
    <div class="docs-example">
      <GroupText />
    </div>
    <CodeWrapper :code="GroupTextCode" />
    <h3 id="group-button">按钮附加项<a class="anchor-link" href="#group-button" aria-label="按钮附加项"></a></h3>
    <div class="docs-example">
      <GroupButton />
    </div>
    <CodeWrapper :code="GroupButtonCode" />
    <h3 id="group-many">多个输入框<a class="anchor-link" href="#group-many" aria-label="多个输入框"></a></h3>
    <div class="docs-example">
      <GroupMany />
    </div>
    <CodeWrapper :code="GroupManyCode" />
    <h3 id="group-dropdown">下拉菜单附加项<a class="anchor-link" href="#group-dropdown" aria-label="下拉菜单附加项"></a></h3>
    <div class="docs-example">
      <GroupDropdown />
    </div>
    <CodeWrapper :code="GroupDropdownCode" />
    <h3 id="group-check-radio">复选框和单选框<a class="anchor-link" href="#group-check-radio" aria-label="复选框和单选框"></a></h3>
    <p>
      在输入框组的附加项中放置任意复选框或单选框选项，而不是文本。当输入框旁边没有可见文本时，我们建议为 <code>.form-check-input</code> 添加
      <code>.mt-0</code>。
    </p>
    <div class="docs-example">
      <GroupCheckRadio />
    </div>
    <CodeWrapper :code="GroupCheckRadioCode" />
    <h3 id="group-size">组合型尺寸<a class="anchor-link" href="#group-size" aria-label="组合型尺寸"></a></h3>
    <p>将输入框组尺寸类添加到 <code>.input-group</code> 本身，其中的内容将自动调整尺寸——无需在每个元素上重复输入框组尺寸类。</p>
    <p><strong>不支持对单个输入框组元素设置尺寸。</strong></p>
    <div class="docs-example">
      <GroupSize />
    </div>
    <CodeWrapper :code="GroupSizeCode" />

    <h2 id="input-len-limit">输入长度限制<a class="anchor-link" href="#input-len-limit" aria-label="输入长度限制"></a></h2>
    <p>通过 <code>maxlength</code> 属性设置最大输入长度。</p>
    <div class="docs-example">
      <InputLenLimit />
    </div>
    <CodeWrapper :code="InputLenLimitCode" />

    <h2 id="datalist">数据列表 datalist<a class="anchor-link" href="#datalist" aria-label="数据列表 datalist"></a></h2>
    <p>
      数据列表允许你创建一组可以在 <code>&lt;input&gt;</code> 中访问（并自动完成）的 <code>&lt;option&gt;</code>。它们与
      <code>&lt;select&gt;</code> 元素类似，但在菜单样式方面有更多的限制和差异。虽然大多数浏览器和操作系统都对
      <code>&lt;datalist&gt;</code> 元素提供了一定支持，但它们最多只能算样式不一致。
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
    <p><code>autocomplete</code> 是密码字段最重要的属性，直接影响密码管理器的行为：</p>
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
            <td>current-password</td>
            <td>用于填充已保存的密码。用错会导致密码管理器无法正确识别字段</td>
          </tr>
          <tr>
            <td>注册时的新密码</td>
            <td>new-password</td>
            <td>会提示密码管理器生成强密码</td>
          </tr>
          <tr>
            <td>一次性验证码</td>
            <td>one-time-code</td>
            <td>从而在移动端键盘或自动填充栏中建议收到的短信验证码，减少手动切换应用复制粘贴的麻烦。通常用于验证码框，也可以用密码框。</td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="docs-example">
      <Password />
    </div>
    <CodeWrapper :code="PasswordCode" />

    <h2 id="number">数字输入<a class="anchor-link" href="#number" aria-label="数字输入"></a></h2>
    <p><strong>注意</strong>，始终在服务端校验输入是否有效。</p>
    <div class="docs-example">
      <Number />
    </div>
    <CodeWrapper :code="NumberCode" />

    <h2 id="date">日期输入<a class="anchor-link" href="#date" aria-label="日期输入"></a></h2>
    <p>通过 <code>min/max</code> 属性设置允许的最小/最大值。<strong>注意</strong>，始终在服务端再次校验日期范围。</p>
    <div class="docs-example">
      <Date />
    </div>
    <CodeWrapper :code="DateCode" />

    <h2 id="time">时间输入<a class="anchor-link" href="#time" aria-label="时间输入"></a></h2>
    <p><strong>注意</strong>，始终在服务端校验输入是否有效。因为 min / max / step 属性在不同设备支持度不一样，在使用这些属性前请做好目标浏览器测试。</p>
    <div class="docs-example">
      <Time />
    </div>
    <CodeWrapper :code="TimeCode" />

    <h2 id="email">邮件输入<a class="anchor-link" href="#email" aria-label="邮件输入"></a></h2>
    <p><strong>注意</strong>，始终在服务端校验输入是否有效。在移动设备上，type="email" 通常会唤起带有 @ 键优化的键盘。</p>
    <div class="docs-example">
      <Email />
    </div>
    <CodeWrapper :code="EmailCode" />

    <h2 id="tel">电话输入<a class="anchor-link" href="#tel" aria-label="电话输入"></a></h2>
    <p><strong>注意</strong>，始终在服务端校验输入是否有效。核心价值在于移动端唤起优化的数字键盘，以及配合 autocomplete 实现自动填充。</p>
    <div class="docs-example">
      <Tel />
    </div>
    <CodeWrapper :code="TelCode" />

    <h2 id="search">搜索词输入<a class="anchor-link" href="#search" aria-label="搜索词输入"></a></h2>
    <p>与 type="text" 的核心差异有2点：</p>
    <ul class="ps-3">
      <li>自带清除按钮点击可立即清空搜索词；在 Chrome 中按 Escape 键也会触发此动作。</li>
      <li>浏览器倾向于自动存储用户在该域输入过的历史搜索词，并在后续输入时作为自动完成选项展示。</li>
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
const description = '浏览器原生提供的单行输入框，只能输入一行文本，通常用于收集短文本信息。';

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
