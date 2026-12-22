<template>
  <div class="row g-3">
    <div class="col-sm-4">
      <input
        type="search"
        class="form-control"
        enterkeyhint="search"
        placeholder="Please input keyword"
        maxlength="20"
        v-model.trim="keyword"
        @keydown.enter="handleSearch"
      />
    </div>
    <div class="col-sm-4">
      <form @submit.prevent="handleSearch">
        <div class="input-group">
          <input type="search" class="form-control" enterkeyhint="search" placeholder="Please input keyword" maxlength="20" v-model.trim="keyword" />
          <button class="btn btn-primary" type="submit"><bi-search /></button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { alertMessage } from 'bootstrap-vue-top';

const keyword = ref('');

function handleSearch() {
  if (!keyword.value) return;
  alertMessage({ message: 'Search ......' });
}
</script>
