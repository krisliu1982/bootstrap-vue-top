<template>
  <div class="d-flex flex-wrap align-items-center gap-3">
    <button type="button" class="btn btn-primary d-inline-flex align-items-center gap-2">
      <bi-cloud-upload aria-hidden="true" />
      上传文件
    </button>
    <button type="button" class="btn btn-outline-secondary d-inline-flex align-items-center gap-2">
      <bi-share aria-hidden="true" />
      分享
    </button>
    <button type="button" class="btn btn-outline-secondary d-inline-flex align-items-center justify-content-center btn-icon" aria-label="删除通知">
      <bi-trash aria-hidden="true" />
    </button>
    <button type="button" class="btn btn-primary d-inline-flex align-items-center justify-content-center btn-icon" aria-label="搜索">
      <bi-search aria-hidden="true" />
    </button>
  </div>
</template>

<style scoped>
.btn-icon {
  padding: 0.5625rem;
}
</style>
