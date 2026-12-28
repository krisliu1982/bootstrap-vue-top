<template>
  <nav class="navbar bg-body-tertiary">
    <div class="container-fluid">
      <a class="navbar-brand" href="#navbar-offcanvas">Offcanvas 导航</a>
      <button class="navbar-toggler" type="button" aria-controls="navbarOffcanvas" aria-label="打开导航菜单" @click="offcanvasRef.toggle()">
        <span class="navbar-toggler-icon"></span>
      </button>
      <BvOffcanvas ref="offcanvasRef" id="navbarOffcanvas" title="站点导航" offcanvas-class="offcanvas offcanvas-end">
        <ul class="navbar-nav justify-content-end flex-grow-1 pe-3">
          <li class="nav-item"><a class="nav-link active" aria-current="page" href="#navbar-offcanvas">首页</a></li>
          <li class="nav-item"><a class="nav-link" href="#navbar-offcanvas">指南</a></li>
          <li class="nav-item"><a class="nav-link" href="#navbar-offcanvas">参考</a></li>
        </ul>
      </BvOffcanvas>
    </div>
  </nav>
</template>

<script setup>
import { ref } from 'vue';

const offcanvasRef = ref(null);
</script>
