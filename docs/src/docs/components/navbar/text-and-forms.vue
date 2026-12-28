<template>
  <div class="d-grid gap-3">
    <nav class="navbar bg-body-tertiary">
      <div class="container-fluid align-items-baseline">
        <span class="navbar-brand mb-0 h1">响应式导航栏</span>
        <span class="navbar-text">当前页面有 3 条未读通知</span>
      </div>
    </nav>
    <nav class="navbar bg-body-tertiary">
      <div class="container-fluid flex-wrap gap-2">
        <span class="navbar-text"> 已同步，<a href="#text-and-forms" class="link-primary">查看记录</a> </span>
        <form class="d-flex gap-2" role="search" @submit.prevent>
          <input class="form-control" type="search" placeholder="搜索站点" aria-label="搜索站点" />
          <button class="btn btn-outline-primary text-nowrap" type="submit">搜索</button>
        </form>
      </div>
    </nav>
  </div>
</template>
