<template>
  <section class="mb-4">
    <p class="fw-bold">————— Vue 组件 —————</p>
    <BvDropdown placement="bottom-start">
      <template #toggle>Dropdown button</template>
      <a class="dropdown-item" href="#" @click.prevent>Action</a>
      <a class="dropdown-item" href="#" @click.prevent>Another action</a>
      <hr class="dropdown-divider" />
      <button type="button" class="dropdown-item">Something else here</button>
    </BvDropdown>
  </section>
</template>
