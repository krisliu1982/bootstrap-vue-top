<template>
  <div class="vstack gap-3">
    <div class="progress" role="progressbar" aria-label="条纹进度" aria-valuenow="40" aria-valuemin="0" aria-valuemax="100">
      <div class="progress-bar progress-bar-striped" style="width: 40%"></div>
    </div>
    <div class="progress" role="progressbar" aria-label="动画进度" aria-valuenow="65" aria-valuemin="0" aria-valuemax="100">
      <div class="progress-bar progress-bar-striped progress-bar-animated bg-success" style="width: 65%"></div>
    </div>
  </div>
</template>
