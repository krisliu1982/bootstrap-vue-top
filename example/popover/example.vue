<template>
  <BvPopover title="Popover title" content="Floating UI positions this Bootstrap-styled popover." placement="top">
    <template #reference>Vue Popover</template>
  </BvPopover>

  <button
    type="button"
    class="btn btn-primary"
    v-popover
    data-bs-toggle="popover"
    data-bs-title="Popover title"
    data-bs-content="And here’s some amazing content. It’s very engaging. Right?"
  >
    Bootstrap Popover directive
  </button>
</template>
