<template>
  <div class="d-flex justify-content-around align-items-center flex-wrap gap-4">
    <div class="dropdown">
      <BvDropdown placement="top-start" :offset="8">
        <template #toggle>Top start · 8px</template>
        <button type="button" class="dropdown-item">Action</button>
        <button type="button" class="dropdown-item">Another action</button>
      </BvDropdown>
    </div>
    <div class="dropdown">
      <BvDropdown toggle-class="btn btn-primary dropdown-toggle">
        <template #toggle>Bottom start</template>
        <button type="button" class="dropdown-item">Action</button>
        <button type="button" class="dropdown-item">Another action</button>
      </BvDropdown>
    </div>
    <div class="dropdown">
      <BvDropdown placement="bottom-end" toggle-class="btn btn-outline-primary">
        <template #toggle>Bottom end · 图标</template>
        <button type="button" class="dropdown-item">Action</button>
        <button type="button" class="dropdown-item">Another action</button>
      </BvDropdown>
    </div>
  </div>
</template>
