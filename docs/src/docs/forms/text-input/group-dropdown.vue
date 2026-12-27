<template>
  <div class="input-group mb-3">
    <BvDropdown toggle-class="btn btn-outline-secondary dropdown-toggle rounded-end-0">
      <template #toggle>Dropdown</template>
      <button type="button" class="dropdown-item">Action</button>
      <button type="button" class="dropdown-item">Another action</button>
      <button type="button" class="dropdown-item">Something else here</button>
      <hr class="dropdown-divider" />
      <button type="button" class="dropdown-item">Separated link</button>
    </BvDropdown>
    <input type="text" class="form-control" aria-label="Text input with dropdown button" v-model="inputVal" />
  </div>

  <div class="input-group mb-3">
    <input type="text" class="form-control" aria-label="Text input with dropdown button" v-model="inputVal" />
    <BvDropdown toggle-class="btn btn-outline-secondary dropdown-toggle" placement="bottom-end">
      <template #toggle>Dropdown</template>
      <button type="button" class="dropdown-item">Action</button>
      <button type="button" class="dropdown-item">Another action</button>
      <button type="button" class="dropdown-item">Something else here</button>
      <hr class="dropdown-divider" />
      <button type="button" class="dropdown-item">Separated link</button>
    </BvDropdown>
  </div>

  <div class="input-group mb-3">
    <button type="button" class="btn btn-outline-secondary">Action</button>
    <BvDropdown toggle-class="btn btn-outline-secondary dropdown-toggle dropdown-toggle-split rounded-end-0">
      <template #toggle>
        <span class="visually-hidden">Toggle Dropdown</span>
      </template>
      <button type="button" class="dropdown-item">Action</button>
      <button type="button" class="dropdown-item">Another action</button>
      <button type="button" class="dropdown-item">Something else here</button>
      <hr class="dropdown-divider" />
      <button type="button" class="dropdown-item">Separated link</button>
    </BvDropdown>
    <input type="text" class="form-control" aria-label="Text input with segmented dropdown button" v-model="inputVal" />
  </div>

  <div class="input-group">
    <input type="text" class="form-control" aria-label="Text input with segmented dropdown button" v-model="inputVal" />
    <button type="button" class="btn btn-outline-secondary">Action</button>
    <BvDropdown toggle-class="btn btn-outline-secondary dropdown-toggle dropdown-toggle-split" placement="bottom-end">
      <template #toggle>
        <span class="visually-hidden">Toggle Dropdown</span>
      </template>
      <button type="button" class="dropdown-item">Action</button>
      <button type="button" class="dropdown-item">Another action</button>
      <button type="button" class="dropdown-item">Something else here</button>
      <hr class="dropdown-divider" />
      <button type="button" class="dropdown-item">Separated link</button>
    </BvDropdown>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const inputVal = ref('');
</script>
