<template>
  <nav class="navbar navbar-expand-lg bg-body-tertiary">
    <div class="container-fluid">
      <a class="navbar-brand" href="#navbar-basic">Navbar</a>
      <button
        class="navbar-toggler"
        type="button"
        v-collapse="'navbarBasicContent'"
        aria-controls="navbarBasicContent"
        aria-expanded="false"
        aria-label="切换导航菜单"
      >
        <span class="navbar-toggler-icon"></span>
      </button>
      <div id="navbarBasicContent" class="collapse navbar-collapse">
        <ul class="navbar-nav me-auto mb-2 mb-lg-0">
          <li class="nav-item">
            <a class="nav-link active" aria-current="page" href="#navbar-basic">首页</a>
          </li>
          <li class="nav-item">
            <a class="nav-link" href="#navbar-basic">链接</a>
          </li>
          <li class="nav-item dropdown">
            <BvDropdown toggle-class="nav-link dropdown-toggle" placement="bottom-start">
              <template #toggle>下拉菜单</template>
              <a class="dropdown-item" href="#navbar-basic">操作一</a>
              <a class="dropdown-item" href="#navbar-basic">操作二</a>
              <hr class="dropdown-divider" />
              <button type="button" class="dropdown-item">其他操作</button>
            </BvDropdown>
          </li>
          <li class="nav-item">
            <a class="nav-link disabled" role="link" aria-disabled="true">禁用项</a>
          </li>
        </ul>
        <form class="d-flex gap-2" role="search" @submit.prevent>
          <input class="form-control" type="search" placeholder="搜索" aria-label="搜索导航项" />
          <button class="btn btn-outline-success text-nowrap" type="submit">搜索</button>
        </form>
      </div>
    </div>
  </nav>
</template>
