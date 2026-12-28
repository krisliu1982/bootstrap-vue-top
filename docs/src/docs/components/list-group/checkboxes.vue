<template>
  <ul class="list-group">
    <li v-for="item in items" :key="item.id" class="list-group-item p-0">
      <label class="form-check mb-0 d-flex align-items-center gap-2 w-100 p-3">
        <input v-model="selected" class="form-check-input m-0 flex-shrink-0" type="checkbox" :value="item.id" />
        {{ item.label }}
      </label>
    </li>
  </ul>
</template>

<script setup>
import { ref } from 'vue';

const selected = ref(['library']);

const items = [
  { id: 'home', label: 'Home' },
  { id: 'library', label: 'Library' },
  { id: 'notifications', label: 'Notifications' }
];
</script>
