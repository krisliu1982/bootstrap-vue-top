<template>
  <div class="input-group mb-3">
    <BvDropdown toggle-class="btn btn-outline-secondary dropdown-toggle">
      <template #toggle>Dropdown</template>
      <a class="dropdown-item" href="#" @click.prevent>Action</a>
      <a class="dropdown-item" href="#" @click.prevent>Another action</a>
      <a class="dropdown-item" href="#" @click.prevent>Something else here</a>
      <hr class="dropdown-divider" />
      <a class="dropdown-item" href="#" @click.prevent>Separated link</a>
    </BvDropdown>
    <input type="text" class="form-control" aria-label="Text input with dropdown button" v-model="inputVal" />
  </div>

  <div class="input-group mb-3">
    <input type="text" class="form-control" aria-label="Text input with dropdown button" v-model="inputVal" />
    <BvDropdown toggle-class="btn btn-outline-secondary dropdown-toggle" placement="bottom-end">
      <template #toggle>Dropdown</template>
      <a class="dropdown-item" href="#" @click.prevent>Action</a>
      <a class="dropdown-item" href="#" @click.prevent>Another action</a>
      <a class="dropdown-item" href="#" @click.prevent>Something else here</a>
      <hr class="dropdown-divider" />
      <a class="dropdown-item" href="#" @click.prevent>Separated link</a>
    </BvDropdown>
  </div>

  <div class="input-group mb-3">
    <button type="button" class="btn btn-outline-secondary">Action</button>
    <BvDropdown toggle-class="btn btn-outline-secondary dropdown-toggle dropdown-toggle-split">
      <template #toggle>
        <span class="visually-hidden">Toggle Dropdown</span>
      </template>
      <a class="dropdown-item" href="#" @click.prevent>Action</a>
      <a class="dropdown-item" href="#" @click.prevent>Another action</a>
      <a class="dropdown-item" href="#" @click.prevent>Something else here</a>
      <hr class="dropdown-divider" />
      <a class="dropdown-item" href="#" @click.prevent>Separated link</a>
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
      <a class="dropdown-item" href="#" @click.prevent>Action</a>
      <a class="dropdown-item" href="#" @click.prevent>Another action</a>
      <a class="dropdown-item" href="#" @click.prevent>Something else here</a>
      <hr class="dropdown-divider" />
      <a class="dropdown-item" href="#" @click.prevent>Separated link</a>
    </BvDropdown>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const inputVal = ref('');
</script>
