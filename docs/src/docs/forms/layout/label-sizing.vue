<template>
  <form>
    <div class="row mb-3">
      <label for="smallLabelEmail" class="col-sm-2 col-form-label col-form-label-sm">邮箱</label>
      <div class="col-sm-10">
        <input type="email" class="form-control form-control-sm" id="smallLabelEmail" placeholder="小尺寸标签" autocomplete="email" />
      </div>
    </div>
    <div class="row mb-3">
      <label for="defaultLabelEmail" class="col-sm-2 col-form-label">邮箱</label>
      <div class="col-sm-10">
        <input type="email" class="form-control" id="defaultLabelEmail" placeholder="默认尺寸标签" autocomplete="email" />
      </div>
    </div>
    <div class="row">
      <label for="largeLabelEmail" class="col-sm-2 col-form-label col-form-label-lg">邮箱</label>
      <div class="col-sm-10">
        <input type="email" class="form-control form-control-lg" id="largeLabelEmail" placeholder="大尺寸标签" autocomplete="email" />
      </div>
    </div>
  </form>
</template>
