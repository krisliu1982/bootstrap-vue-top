<template>
  <section class="mb-4">
    <p class="fw-bold">————— 基础示例 —————</p>
    <form>
      <div class="mb-3">
        <label for="formGroupExampleInput" class="form-label">Example label</label>
        <input type="text" class="form-control" id="formGroupExampleInput" placeholder="Example input placeholder" />
      </div>
      <div class="mb-3">
        <label for="formGroupExampleInput2" class="form-label">Another label</label>
        <input type="text" class="form-control" id="formGroupExampleInput2" placeholder="Another input placeholder" />
      </div>
    </form>
  </section>
  <section class="mb-4">
    <p class="fw-bold">————— 表单网格 —————</p>
    <form>
      <div class="row">
        <div class="col">
          <input type="text" class="form-control" placeholder="First name" aria-label="First name" />
        </div>
        <div class="col">
          <input type="text" class="form-control" placeholder="Last name" aria-label="Last name" />
        </div>
      </div>
    </form>
  </section>

  <section class="mb-4">
    <p class="fw-bold">————— 表单项间距 —————</p>
    <form>
      <div class="row g-3">
        <div class="col">
          <input type="text" class="form-control" placeholder="First name" aria-label="First name" />
        </div>
        <div class="col">
          <input type="text" class="form-control" placeholder="Last name" aria-label="Last name" />
        </div>
      </div>
    </form>
  </section>
</template>
