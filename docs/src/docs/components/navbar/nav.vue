<template>
  <nav class="navbar navbar-expand-lg bg-body-tertiary">
    <div class="container-fluid">
      <a class="navbar-brand" href="#navbar-nav">站点名称</a>
      <ul class="navbar-nav">
        <li class="nav-item"><a class="nav-link active" aria-current="page" href="#navbar-nav">首页</a></li>
        <li class="nav-item dropdown">
          <BvDropdown toggle-class="nav-link dropdown-toggle" placement="bottom-start">
            <template #toggle>页面菜单</template>
            <a class="dropdown-item" href="#navbar-nav">概览</a>
            <a class="dropdown-item" href="#navbar-nav">配置</a>
            <a class="dropdown-item" href="#navbar-nav">帮助</a>
          </BvDropdown>
        </li>
      </ul>
      <form class="d-flex gap-2" role="search" @submit.prevent>
        <input class="form-control" type="search" placeholder="搜索文档" aria-label="搜索文档" />
        <button class="btn btn-outline-success text-nowrap" type="submit">搜索</button>
      </form>
    </div>
  </nav>
</template>
