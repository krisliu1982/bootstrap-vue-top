<template>
  <!--标题-->
  <h1>Example heading <span class="badge text-bg-secondary">New</span></h1>
  <h6>Example heading <span class="badge text-bg-secondary">New</span></h6>
  <hr />
  <!--按钮-->
  <button type="button" class="btn btn-primary">Notifications <span class="badge text-bg-secondary">4</span></button>
  <hr />
  <!--定位-->
  <div class="d-flex gap-5">
    <button type="button" class="btn btn-primary position-relative">
      Inbox
      <span class="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
        99+
        <span class="visually-hidden">unread messages</span>
      </span>
    </button>
    <button type="button" class="btn btn-primary position-relative">
      Profile
      <span class="position-absolute top-0 start-100 translate-middle p-2 bg-danger border border-light rounded-circle">
        <span class="visually-hidden">New alerts</span>
      </span>
    </button>
  </div>
  <hr />
  <!--背景颜色-->
  <div class="d-flex gap-3 flex-wrap">
    <span class="badge text-bg-primary">primary</span>
    <span class="badge text-bg-secondary">secondary</span>
    <span class="badge text-bg-success">success</span>
    <span class="badge text-bg-danger">danger</span>
    <span class="badge text-bg-warning">warning</span>
    <span class="badge text-bg-info">info</span>
    <span class="badge text-bg-light">light</span>
    <span class="badge text-bg-dark">dark</span>
  </div>
  <hr />
  <!--药丸徽章-->
  <div class="d-flex gap-3 flex-wrap">
    <span class="badge rounded-pill text-bg-primary">primary</span>
    <span class="badge rounded-pill text-bg-secondary">secondary</span>
    <span class="badge rounded-pill text-bg-success">success</span>
    <span class="badge rounded-pill text-bg-danger">danger</span>
    <span class="badge rounded-pill text-bg-warning">warning</span>
    <span class="badge rounded-pill text-bg-info">info</span>
    <span class="badge rounded-pill text-bg-light">light</span>
    <span class="badge rounded-pill text-bg-dark">dark</span>
  </div>
</template>
