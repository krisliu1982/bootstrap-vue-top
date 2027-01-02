<template>
  <div class="progress-stacked">
    <div class="progress" style="width: 20%" role="progressbar" aria-label="已完成" aria-valuenow="20" aria-valuemin="0" aria-valuemax="100">
      <div class="progress-bar"></div>
    </div>
    <div class="progress" style="width: 15%" role="progressbar" aria-label="进行中" aria-valuenow="15" aria-valuemin="0" aria-valuemax="100">
      <div class="progress-bar bg-info"></div>
    </div>
    <div class="progress" style="width: 25%" role="progressbar" aria-label="待处理" aria-valuenow="25" aria-valuemin="0" aria-valuemax="100">
      <div class="progress-bar bg-warning"></div>
    </div>
  </div>
</template>
