<template>
  <div class="border rounded p-3">
    <p class="text-body-secondary">向下滚动内容区域，再看整体滚回顶部，观察导航栏吸附并随内容一起滚出。</p>
    <div class="border rounded overflow-y-auto" style="height: 7rem">
      <nav class="navbar sticky-top bg-body-tertiary">
        <div class="container-fluid">
          <a class="navbar-brand" href="#navbar-sticky">吸顶导航</a>
          <ul class="navbar-nav flex-row gap-2">
            <li class="nav-item"><a class="nav-link active" aria-current="page" href="#navbar-sticky">文档</a></li>
            <li class="nav-item"><a class="nav-link" href="#navbar-sticky">更新</a></li>
          </ul>
        </div>
      </nav>
      <div class="p-3">
        <p class="mb-3">导航栏从页面顶部滚动至当前内容区顶部时，会贴在滚动容器的上边缘。</p>
        <p class="mb-3">在移动端打开导航菜单后，请先把菜单滚回可见区域，再进行导航操作。</p>
        <p class="mb-0">如果上方有内容被导航栏挡住，可以调整 <code>scroll-padding-top</code> 为锚点预留空间。</p>
      </div>
    </div>
  </div>
</template>
