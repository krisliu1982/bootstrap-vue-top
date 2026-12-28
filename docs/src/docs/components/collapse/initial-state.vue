<template>
  <div class="text-center">
    <div class="card">
      <div class="card-header">
        <button type="button" class="btn btn-primary" v-collapse="'collapseDefaultOpenExample'" aria-expanded="true" aria-controls="collapseDefaultOpenExample">
          默认展开
        </button>
      </div>
      <div id="collapseDefaultOpenExample" class="collapse show">
        <div class="card-body">这个面板初始带有 <code>.show</code> 类。点击上方的“默认展开”按钮可以将其收起，再次点击即可展开。</div>
      </div>
    </div>
  </div>
</template>
