<template>
  <div class="d-flex flex-wrap gap-3">
    <BvPopover trigger="click" title="点击触发" content="单击按钮可打开或关闭弹出框。">点击</BvPopover>
    <BvPopover trigger="hover" title="悬停触发" content="指针移入按钮时打开，移出后关闭。">悬停</BvPopover>
    <BvPopover trigger="focus" title="聚焦触发" content="按钮获得焦点时打开，焦点移出后关闭。">聚焦（Tab）</BvPopover>
    <BvPopover trigger="hover focus" title="悬停或聚焦触发" content="同时支持鼠标悬停和键盘聚焦。">悬停或聚焦</BvPopover>
  </div>
</template>
