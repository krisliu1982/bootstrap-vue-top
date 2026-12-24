<template>
  <section class="mb-4">
    <p class="fw-bold">————— Vue 组件 —————</p>
    <BvPopover title="Popover title" content="Floating UI positions this Bootstrap-styled popover." placement="top">
      <template #reference>
        <button type="button">Vue 组件</button>
      </template>
    </BvPopover>
  </section>

  <section class="mb-4">
    <p class="fw-bold">————— Bootstrap 指令 —————</p>
    <button
      type="button"
      class="btn btn-primary"
      v-popover
      data-bs-toggle="popover"
      data-bs-title="Popover title"
      data-bs-content="And here’s some amazing content. It’s very engaging. Right?"
    >
      Toggle popover
    </button>
  </section>
</template>
