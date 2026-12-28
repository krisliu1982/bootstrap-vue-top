<template>
  <div class="btn-group-vertical" role="group" aria-label="Vertical button group with dropdowns">
    <BvDropdown toggle-class="btn btn-primary dropdown-toggle rounded-bottom-0">
      <button type="button" class="dropdown-item">Dropdown item</button>
      <button type="button" class="dropdown-item">Dropdown item</button>
    </BvDropdown>
    <button type="button" class="btn btn-primary">Button</button>
    <button type="button" class="btn btn-primary">Button</button>
    <BvDropdown toggle-class="btn btn-primary dropdown-toggle rounded-bottom-0" placement="left-start">
      <button type="button" class="dropdown-item">Dropdown item</button>
      <button type="button" class="dropdown-item">Dropdown item</button>
    </BvDropdown>
    <BvDropdown toggle-class="btn btn-primary dropdown-toggle rounded-bottom-0" placement="right-start">
      <button type="button" class="dropdown-item">Dropdown item</button>
      <button type="button" class="dropdown-item">Dropdown item</button>
    </BvDropdown>
    <BvDropdown toggle-class="btn btn-primary dropdown-toggle" placement="top-start">
      <button type="button" class="dropdown-item">Dropdown item</button>
      <button type="button" class="dropdown-item">Dropdown item</button>
    </BvDropdown>
  </div>
</template>
