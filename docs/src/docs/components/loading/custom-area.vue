<template>
  <div class="card">
    <div class="card-body">
      <BvLoading :loading="loading">
        <h5 class="card-title">账户概览</h5>
        <p class="card-text">此区域可以在显示加载遮罩时保留现有内容。</p>
        <p class="card-text text-body-secondary mb-2">{{ loading ? '正在更新…' : '已是最新数据' }}</p>
        <button type="button" class="btn btn-primary" :disabled="loading" @click="refresh">刷新数据</button>
      </BvLoading>
    </div>
  </div>
</template>

<script setup>
import { onBeforeUnmount, ref } from 'vue';
import { BvLoading } from 'bootstrap-vue-top';

const loading = ref(false);
let timer = null;

function refresh() {
  if (loading.value) return;
  loading.value = true;
  timer = setTimeout(() => {
    loading.value = false;
    timer = null;
  }, 1200);
}

onBeforeUnmount(() => {
  if (timer !== null) clearTimeout(timer);
});
</script>
