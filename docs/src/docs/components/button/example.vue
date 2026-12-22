<template>
  <section class="mb-4">
    <p class="fw-bold">————— 基础类 —————</p>
    <button type="button" class="btn">Base class</button>
  </section>
  <section class="mb-4">
    <p class="fw-bold">————— 变体按钮 —————</p>
    <div class="hstack gap-3 flex-wrap">
      <button type="button" class="btn btn-primary">primary</button>
      <button type="button" class="btn btn-secondary">secondary</button>
      <button type="button" class="btn btn-success">success</button>
      <button type="button" class="btn btn-danger">danger</button>
      <button type="button" class="btn btn-warning">warning</button>
      <button type="button" class="btn btn-info">info</button>
      <button type="button" class="btn btn-light">light</button>
      <button type="button" class="btn btn-dark">dark</button>
      <button type="button" class="btn btn-link">Link</button>
    </div>
  </section>
  <section class="mb-4">
    <p class="fw-bold">————— 标签按钮 —————</p>
    <div class="hstack gap-3 flex-wrap">
      <a class="btn btn-primary" href="#" role="button">Link</a>
      <button class="btn btn-primary" type="submit">Button</button>
      <input class="btn btn-primary" type="button" value="Input" />
      <input class="btn btn-primary" type="submit" value="Submit" />
      <input class="btn btn-primary" type="reset" value="Reset" />
    </div>
  </section>
  <section class="mb-4">
    <p class="fw-bold">————— 轮廓按钮 —————</p>
    <div class="hstack gap-3 flex-wrap">
      <button type="button" class="btn btn-outline-primary">primary</button>
      <button type="button" class="btn btn-outline-secondary">secondary</button>
      <button type="button" class="btn btn-outline-success">success</button>
      <button type="button" class="btn btn-outline-danger">danger</button>
      <button type="button" class="btn btn-outline-warning">warning</button>
      <button type="button" class="btn btn-outline-info">info</button>
      <button type="button" class="btn btn-outline-light">light</button>
      <button type="button" class="btn btn-outline-dark">dark</button>
    </div>
  </section>

  <section class="mb-4">
    <p class="fw-bold">————— 尺寸 —————</p>
    <div class="hstack gap-3 flex-wrap">
      <button type="button" class="btn btn-primary btn-lg">Large button</button>
      <button type="button" class="btn btn-primary btn-sm">Small button</button>
      <button type="button" class="btn btn-primary" style="--bs-btn-padding-y: 0.25rem; --bs-btn-padding-x: 0.5rem; --bs-btn-font-size: 0.75rem">
        Custom button
      </button>
    </div>
  </section>

  <section class="mb-4">
    <p class="fw-bold">————— 禁用状态 —————</p>
    <div class="hstack gap-3 flex-wrap">
      <button type="button" class="btn btn-primary" disabled>Primary button</button>
      <button type="button" class="btn btn-outline-primary" disabled>Primary button</button>
      <a href="#" class="btn btn-primary disabled" tabindex="-1" role="button" aria-disabled="true">Primary link</a>
    </div>
  </section>

  <section class="mb-4">
    <p class="fw-bold">————— 块级按钮 —————</p>
    <div class="d-grid gap-3">
      <button class="btn btn-primary" type="button">Button</button>
      <button class="btn btn-primary" type="button">Button</button>
    </div>
    <br />
    <div class="d-grid gap-3 col-6 mx-auto">
      <button class="btn btn-primary" type="button">Button</button>
      <button class="btn btn-primary" type="button">Button</button>
    </div>
  </section>

  <section class="mb-4">
    <p class="fw-bold">————— 响应式块级按钮 —————</p>
    <div class="d-grid gap-3 d-md-flex">
      <button class="btn btn-primary" type="button">Button</button>
      <button class="btn btn-primary" type="button">Button</button>
    </div>
    <br />
    <div class="d-grid gap-3 d-md-flex justify-content-md-end">
      <button class="btn btn-primary" type="button">Button</button>
      <button class="btn btn-primary" type="button">Button</button>
    </div>
  </section>
</template>
