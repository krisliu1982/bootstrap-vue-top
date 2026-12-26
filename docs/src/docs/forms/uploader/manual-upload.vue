<template>
<div>
  <label for="formFile" class="form-label">手动上传示例</label>
  <div class="input-group">
  <input class="form-control" type="file" id="formFile">
    <button class="btn btn-primary" type="button" @click="handleUpload">上传</button>
  </div>
  <div class="form-text">请上传小于 2MB 的文件。</div>
</div>
</template>

<script setup>
function handleUpload() {
  const fileEl = document.getElementById('formFile')
  const file = fileEl.files[0];
  console.log(file.size, file.name, file.type);
  //这里处理验证，上传等逻辑
}
</script>
