<template>
  <div class="card">
    <div class="card-body">
      <h5 class="card-title">相关文档</h5>
      <p class="card-text">两处入口都可以展开或收起同一份说明，所有触发器的状态会同步更新。</p>
      <div class="d-flex flex-wrap gap-2">
        <button
          type="button"
          class="btn btn-primary collapsed"
          v-collapse="'collapseSharedExample'"
          aria-expanded="false"
          aria-controls="collapseSharedExample"
        >
          相关链接
        </button>
        <a href="#" class="btn btn-link collapsed" v-collapse="'collapseSharedExample'" aria-expanded="false" aria-controls="collapseSharedExample">
          跳转到详情
        </a>
      </div>
      <div id="collapseSharedExample" class="collapse">
        <div class="border-top mt-3 pt-3">
          <h6 class="fw-bold">折叠详情</h6>
          <p class="mb-0">两个触发器共用同一个目标 ID，因此不需要为它们分别创建折叠状态。切换完成后，另一个触发器的文字颜色和展开标记也会同步变化。</p>
        </div>
      </div>
    </div>
  </div>
</template>
