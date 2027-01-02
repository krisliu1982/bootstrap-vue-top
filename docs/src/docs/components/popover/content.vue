<template>
  <div class="d-flex flex-wrap gap-3">
    <BvPopover title="属性标题" content="通过 title 和 content 属性提供弹出框文本。">使用属性</BvPopover>

    <BvPopover>
      <template #title><span class="text-primary">插槽标题</span></template>
      <template #content>
        <p class="mb-0">插槽可以包含<strong>自定义格式</strong>和多行内容。</p>
      </template>
      使用插槽
    </BvPopover>
  </div>
</template>
