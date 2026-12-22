<template>
  <section class="mb-4">
    <p class="fw-bold">————— 基础示例 —————</p>
    <div class="alert alert-primary" role="alert">A simple primary alert—check it out!</div>
    <div class="alert alert-secondary" role="alert">A simple secondary alert—check it out!</div>
    <div class="alert alert-success" role="alert">A simple success alert—check it out!</div>
    <div class="alert alert-danger" role="alert">A simple danger alert—check it out!</div>
    <div class="alert alert-warning" role="alert">A simple warning alert—check it out!</div>
    <div class="alert alert-info" role="alert">A simple info alert—check it out!</div>
    <div class="alert alert-light" role="alert">A simple light alert—check it out!</div>
    <div class="alert alert-dark" role="alert">A simple dark alert—check it out!</div>
  </section>
  <section class="mb-4">
    <p class="fw-bold">————— 链接颜色 —————</p>
    <div class="alert alert-primary" role="alert">
      A simple primary alert with <a href="#" class="alert-link">an example link</a> . Give it a click if you like.
    </div>
    <div class="alert alert-secondary" role="alert">
      A simple secondary alert with <a href="#" class="alert-link">an example link</a> . Give it a click if you like.
    </div>
    <div class="alert alert-success" role="alert">
      A simple success alert with <a href="#" class="alert-link">an example link</a> . Give it a click if you like.
    </div>
    <div class="alert alert-danger" role="alert">
      A simple danger alert with <a href="#" class="alert-link">an example link</a> . Give it a click if you like.
    </div>
    <div class="alert alert-warning" role="alert">
      A simple warning alert with <a href="#" class="alert-link">an example link</a> . Give it a click if you like.
    </div>
    <div class="alert alert-info" role="alert">A simple info alert with <a href="#" class="alert-link">an example link</a> . Give it a click if you like.</div>
    <div class="alert alert-light" role="alert">
      A simple light alert with <a href="#" class="alert-link">an example link</a> . Give it a click if you like.
    </div>
    <div class="alert alert-dark" role="alert">A simple dark alert with <a href="#" class="alert-link">an example link</a> . Give it a click if you like.</div>
  </section>
  <section class="mb-4">
    <p class="fw-bold">————— 附加内容 —————</p>
    <div class="alert alert-success" role="alert">
      <h4 class="alert-heading">Well done!</h4>
      <p>
        Aww yeah, you successfully read this important alert message. This example text is going to run a bit longer so that you can see how spacing within an
        alert works with this kind of content.
      </p>
      <hr />
      <p class="mb-0">Whenever you need to, be sure to use margin utilities to keep things nice and tidy.</p>
    </div>
  </section>
  <section class="mb-4">
    <p class="fw-bold">————— 图标 —————</p>
    <div class="alert alert-primary d-flex align-items-center" role="alert">
      <bi-exclamation-triangle class="flex-shrink-0 me-2" />
      <div>An example alert with an icon</div>
    </div>
  </section>
  <section class="mb-4">
    <p class="fw-bold">————— 关闭 —————</p>
    <div class="alert alert-warning alert-dismissible fade show" role="alert">
      <strong>Holy guacamole!</strong> You should check in on some of those fields below.
      <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    </div>
  </section>
</template>
