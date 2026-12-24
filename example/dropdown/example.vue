<template>
  <BvDropdown placement="bottom-start">
    <template #toggle>Dropdown button</template>
    <a class="dropdown-item" href="#action" @click.prevent>Action</a>
    <a class="dropdown-item" href="#another-action" @click.prevent>Another action</a>
    <hr class="dropdown-divider" />
    <button type="button" class="dropdown-item">Something else here</button>
  </BvDropdown>
</template>
