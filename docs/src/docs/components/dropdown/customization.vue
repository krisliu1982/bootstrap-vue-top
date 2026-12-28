<template>
  <div class="d-flex flex-wrap gap-5">
    <BvDropdown toggle-class="btn btn-success dropdown-toggle" :menu-class="['dropdown-menu-dark', 'border-success']">
      <template #toggle>
        <span>菜单样式</span>
      </template>
      <button type="button" class="dropdown-item">Action</button>
      <button type="button" class="dropdown-item text-success">Another action</button>
      <hr class="dropdown-divider" />
      <button type="button" class="dropdown-item" disabled>Disabled action</button>
    </BvDropdown>
    <BvDropdown toggle-class="btn btn-link">
      <template #toggle>链接按钮</template>
      <button type="button" class="dropdown-item">Action</button>
      <button type="button" class="dropdown-item">Another action</button>
    </BvDropdown>
    <BvDropdown disabled toggle-class="btn btn-outline-secondary dropdown-toggle">
      <template #toggle>禁用按钮</template>
      <button type="button" class="dropdown-item">Action</button>
    </BvDropdown>
  </div>
</template>
