<template>
  <div class="card" style="max-width: 24rem">
    <img src="https://picsum.photos/id/112/800/400" class="card-img-top" height="180" alt="Bootstrap 示例图片" />
    <div class="card-body d-flex justify-content-between align-items-start gap-3">
      <div>
        <h5 class="card-title">自然风景</h5>
        <p class="card-text text-body-secondary">查看图片详情时，可将喜欢的内容加入收藏。</p>
      </div>
      <button
        type="button"
        class="btn d-inline-flex align-items-center gap-2 flex-shrink-0"
        :class="liked ? 'btn-danger' : 'btn-outline-secondary'"
        :aria-pressed="liked"
        aria-label="收藏"
        @click="liked = !liked"
      >
        <bi-heart-fill v-if="liked" aria-hidden="true" />
        <bi-heart v-else aria-hidden="true" />
        {{ liked ? '已收藏' : '收藏' }}
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';

const liked = ref(false);
</script>
