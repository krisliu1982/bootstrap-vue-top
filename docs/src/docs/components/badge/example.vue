<template>
  <section class="mb-4">
    <p class="fw-bold">————— 标题 —————</p>
    <h1>Example heading <span class="badge text-bg-secondary">New</span></h1>
    <h2>Example heading <span class="badge text-bg-secondary">New</span></h2>
    <h3>Example heading <span class="badge text-bg-secondary">New</span></h3>
    <h4>Example heading <span class="badge text-bg-secondary">New</span></h4>
    <h5>Example heading <span class="badge text-bg-secondary">New</span></h5>
    <h6>Example heading <span class="badge text-bg-secondary">New</span></h6>
  </section>
  <section class="mb-4">
    <p class="fw-bold">————— 按钮 —————</p>
    <button type="button" class="btn btn-primary">Notifications <span class="badge text-bg-secondary">4</span></button>
  </section>
  <section class="mb-4">
    <p class="fw-bold">————— 定位 —————</p>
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
  </section>
  <section class="mb-4">
    <p class="fw-bold">————— 背景颜色 —————</p>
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
  </section>
  <section class="mb-4">
    <p class="fw-bold">————— 胶丸徽章 —————</p>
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
  </section>
</template>
