<template>
  <div class="d-flex flex-wrap justify-content-center gap-3 py-5">
    <BvPopover placement="top" title="上方" content="placement 设置弹出框的期望位置。">上方</BvPopover>
    <BvPopover placement="right" :offset="16" title="右侧" content="offset 设置触发器与弹出框之间的间距。">右侧，间距 16</BvPopover>
    <BvPopover placement="bottom" max-width="12rem" title="较窄内容" content="max-width 限制弹出框最大宽度，内容较长时会自动换行。">最大宽度 12rem</BvPopover>
    <BvPopover placement="left" max-width="24rem" title="较宽内容" content="可以根据内容需要调整弹出框的最大宽度。">最大宽度 24rem</BvPopover>
  </div>
</template>
