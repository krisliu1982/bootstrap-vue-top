<template>
  <section class="mb-4">
    <p class="fw-bold">————— 基本示例 —————</p>
    <div class="d-flex gap-3 flex-wrap align-items-start">
      <div class="card" style="width: 18rem">
        <img src="https://picsum.photos/id/110/400/200" class="card-img-top" alt="picsum image" />
        <div class="card-body">
          <h5 class="card-title">Card title</h5>
          <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
          <a href="#" class="btn btn-primary">Go somewhere</a>
        </div>
      </div>

      <div class="card" style="width: 18rem">
        <div class="card-body">
          <h5 class="card-title">Card title</h5>
          <h6 class="card-subtitle mb-2 text-body-secondary">Card subtitle</h6>
          <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
          <a href="#" class="card-link">Card link</a>
          <a href="#" class="card-link">Another link</a>
        </div>
      </div>

      <div class="card" style="width: 18rem">
        <img src="https://picsum.photos/id/110/400/200" class="card-img-top" alt="picsum image" />
        <div class="card-body">
          <h5 class="card-title">Card title</h5>
          <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
        </div>
        <ul class="list-group list-group-flush">
          <li class="list-group-item">An item</li>
          <li class="list-group-item">A second item</li>
          <li class="list-group-item">A third item</li>
        </ul>
        <div class="card-body">
          <a href="#" class="card-link">Card link</a>
          <a href="#" class="card-link">Another link</a>
        </div>
      </div>

      <div class="card">
        <div class="card-header">Featured</div>
        <div class="card-body">
          <h5 class="card-title">Special title treatment</h5>
          <p class="card-text">With supporting text below as a natural lead-in to additional content.</p>
          <a href="#" class="btn btn-primary">Go somewhere</a>
        </div>
        <div class="card-footer text-body-secondary">2 days ago</div>
      </div>
    </div>
  </section>

  <section class="mb-4">
    <p class="fw-bold">————— 尺寸 —————</p>
    <div class="row">
      <div class="col-sm-6 mb-3 mb-sm-0">
        <div class="card">
          <div class="card-body">
            <h5 class="card-title">Special title treatment</h5>
            <p class="card-text">With supporting text below as a natural lead-in to additional content.</p>
            <a href="#" class="btn btn-primary">Go somewhere</a>
          </div>
        </div>
      </div>
      <div class="col-sm-6">
        <div class="card">
          <div class="card-body">
            <h5 class="card-title">Special title treatment</h5>
            <p class="card-text">With supporting text below as a natural lead-in to additional content.</p>
            <a href="#" class="btn btn-primary">Go somewhere</a>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="mb-4">
    <p class="fw-bold">————— 文本对齐 —————</p>
    <div class="card mb-3" style="width: 18rem">
      <div class="card-body">
        <h5 class="card-title">Special title treatment</h5>
        <p class="card-text">With supporting text below as a natural lead-in to additional content.</p>
        <a href="#" class="btn btn-primary">Go somewhere</a>
      </div>
    </div>

    <div class="card text-center mb-3" style="width: 18rem">
      <div class="card-body">
        <h5 class="card-title">Special title treatment</h5>
        <p class="card-text">With supporting text below as a natural lead-in to additional content.</p>
        <a href="#" class="btn btn-primary">Go somewhere</a>
      </div>
    </div>

    <div class="card text-end" style="width: 18rem">
      <div class="card-body">
        <h5 class="card-title">Special title treatment</h5>
        <p class="card-text">With supporting text below as a natural lead-in to additional content.</p>
        <a href="#" class="btn btn-primary">Go somewhere</a>
      </div>
    </div>
  </section>

  <section class="mb-4">
    <p class="fw-bold">————— 与导航组合 —————</p>
    <div class="card text-center">
      <div class="card-header">
        <ul class="nav nav-tabs card-header-tabs">
          <li class="nav-item">
            <a class="nav-link active" aria-current="true" href="#">Active</a>
          </li>
          <li class="nav-item">
            <a class="nav-link" href="#">Link</a>
          </li>
          <li class="nav-item">
            <a class="nav-link disabled" aria-disabled="true">Disabled</a>
          </li>
        </ul>
      </div>
      <div class="card-body">
        <h5 class="card-title">Special title treatment</h5>
        <p class="card-text">With supporting text below as a natural lead-in to additional content.</p>
        <a href="#" class="btn btn-primary">Go somewhere</a>
      </div>
    </div>
  </section>

  <section class="mb-4">
    <p class="fw-bold">————— 图片封面 —————</p>
    <div class="card mb-3">
      <img src="https://picsum.photos/id/112/800/400" class="card-img-top" alt="picsum image" />
      <div class="card-body">
        <h5 class="card-title">Card title</h5>
        <p class="card-text">
          This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.
        </p>
        <p class="card-text"><small class="text-body-secondary">Last updated 3 mins ago</small></p>
      </div>
    </div>
    <div class="card">
      <div class="card-body">
        <h5 class="card-title">Card title</h5>
        <p class="card-text">
          This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.
        </p>
        <p class="card-text"><small class="text-body-secondary">Last updated 3 mins ago</small></p>
      </div>
      <img src="https://picsum.photos/id/112/800/400" class="card-img-bottom" alt="picsum image" />
    </div>
  </section>

  <section class="mb-4">
    <p class="fw-bold">————— 图片叠加 —————</p>
    <div class="card text-bg-dark">
      <img src="https://picsum.photos/id/112/800/400" class="card-img" alt="picsum image" />
      <div class="card-img-overlay">
        <h5 class="card-title">Card title</h5>
        <p class="card-text">
          This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.
        </p>
        <p class="card-text"><small>Last updated 3 mins ago</small></p>
      </div>
    </div>
  </section>

  <section class="mb-4">
    <p class="fw-bold">————— 水平排列 —————</p>
    <div class="card mb-3" style="max-width: 540px">
      <div class="row g-0">
        <div class="col-md-4">
          <img src="https://picsum.photos/id/110/400/400" class="img-fluid rounded-start" alt="picsum image" />
        </div>
        <div class="col-md-8">
          <div class="card-body">
            <h5 class="card-title">Card title</h5>
            <p class="card-text">
              This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.
            </p>
            <p class="card-text"><small class="text-body-secondary">Last updated 3 mins ago</small></p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="mb-4">
    <p class="fw-bold">————— 卡片样式 —————</p>
    <div class="card text-bg-primary mb-3" style="max-width: 18rem">
      <div class="card-header">Header</div>
      <div class="card-body">
        <h5 class="card-title">primary card title</h5>
        <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
      </div>
    </div>
    <div class="card text-bg-secondary mb-3" style="max-width: 18rem">
      <div class="card-header">Header</div>
      <div class="card-body">
        <h5 class="card-title">secondary card title</h5>
        <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
      </div>
    </div>
    <div class="card text-bg-success mb-3" style="max-width: 18rem">
      <div class="card-header">Header</div>
      <div class="card-body">
        <h5 class="card-title">success card title</h5>
        <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
      </div>
    </div>
    <div class="card text-bg-danger mb-3" style="max-width: 18rem">
      <div class="card-header">Header</div>
      <div class="card-body">
        <h5 class="card-title">danger card title</h5>
        <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
      </div>
    </div>
    <div class="card text-bg-warning mb-3" style="max-width: 18rem">
      <div class="card-header">Header</div>
      <div class="card-body">
        <h5 class="card-title">warning card title</h5>
        <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
      </div>
    </div>
    <div class="card text-bg-info mb-3" style="max-width: 18rem">
      <div class="card-header">Header</div>
      <div class="card-body">
        <h5 class="card-title">info card title</h5>
        <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
      </div>
    </div>
    <div class="card text-bg-light mb-3" style="max-width: 18rem">
      <div class="card-header">Header</div>
      <div class="card-body">
        <h5 class="card-title">light card title</h5>
        <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
      </div>
    </div>
    <div class="card text-bg-dark mb-3" style="max-width: 18rem">
      <div class="card-header">Header</div>
      <div class="card-body">
        <h5 class="card-title">dark card title</h5>
        <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
      </div>
    </div>
  </section>

  <section class="mb-4">
    <p class="fw-bold">————— 边框 —————</p>
    <div class="card border-primary mb-3" style="max-width: 18rem">
      <div class="card-header">Header</div>
      <div class="card-body text-primary">
        <h5 class="card-title">primary card title</h5>
        <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
      </div>
    </div>
    <div class="card border-secondary mb-3" style="max-width: 18rem">
      <div class="card-header">Header</div>
      <div class="card-body text-secondary">
        <h5 class="card-title">secondary card title</h5>
        <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
      </div>
    </div>
    <div class="card border-success mb-3" style="max-width: 18rem">
      <div class="card-header">Header</div>
      <div class="card-body text-success">
        <h5 class="card-title">success card title</h5>
        <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
      </div>
    </div>
    <div class="card border-danger mb-3" style="max-width: 18rem">
      <div class="card-header">Header</div>
      <div class="card-body text-danger">
        <h5 class="card-title">danger card title</h5>
        <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
      </div>
    </div>
    <div class="card border-warning mb-3" style="max-width: 18rem">
      <div class="card-header">Header</div>
      <div class="card-body">
        <h5 class="card-title">warning card title</h5>
        <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
      </div>
    </div>
    <div class="card border-info mb-3" style="max-width: 18rem">
      <div class="card-header">Header</div>
      <div class="card-body">
        <h5 class="card-title">info card title</h5>
        <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
      </div>
    </div>
    <div class="card border-light mb-3" style="max-width: 18rem">
      <div class="card-header">Header</div>
      <div class="card-body">
        <h5 class="card-title">light card title</h5>
        <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
      </div>
    </div>
    <div class="card border-dark mb-3" style="max-width: 18rem">
      <div class="card-header">Header</div>
      <div class="card-body">
        <h5 class="card-title">dark card title</h5>
        <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
      </div>
    </div>
  </section>

  <section class="mb-4">
    <p class="fw-bold">————— 混合样式 —————</p>
    <div class="card border-success mb-3" style="max-width: 18rem">
      <div class="card-header bg-transparent border-success">Header</div>
      <div class="card-body text-success">
        <h5 class="card-title">Success card title</h5>
        <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
      </div>
      <div class="card-footer bg-transparent border-success">Footer</div>
    </div>
  </section>

  <section class="mb-4">
    <p class="fw-bold">————— 卡片组 —————</p>

    <div class="card-group">
      <div class="card">
        <img src="https://picsum.photos/id/110/400/200" class="card-img-top" alt="picsum image" />
        <div class="card-body">
          <h5 class="card-title">Card title</h5>
          <p class="card-text">
            This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.
          </p>
        </div>
        <div class="card-footer">
          <small class="text-body-secondary">Last updated 3 mins ago</small>
        </div>
      </div>
      <div class="card">
        <img src="https://picsum.photos/id/110/400/200" class="card-img-top" alt="picsum image" />
        <div class="card-body">
          <h5 class="card-title">Card title</h5>
          <p class="card-text">This card has supporting text below as a natural lead-in to additional content.</p>
        </div>
        <div class="card-footer">
          <small class="text-body-secondary">Last updated 3 mins ago</small>
        </div>
      </div>
      <div class="card">
        <img src="https://picsum.photos/id/110/400/200" class="card-img-top" alt="picsum image" />
        <div class="card-body">
          <h5 class="card-title">Card title</h5>
          <p class="card-text">
            This is a wider card with supporting text below as a natural lead-in to additional content. This card has even longer content than the first to show
            that equal height action.
          </p>
        </div>
        <div class="card-footer">
          <small class="text-body-secondary">Last updated 3 mins ago</small>
        </div>
      </div>
    </div>
  </section>

  <section class="mb-4">
    <p class="fw-bold">————— 网格卡片 —————</p>
    <div class="row row-cols-1 row-cols-md-3 g-4">
      <div class="col">
        <div class="card">
          <img src="https://picsum.photos/id/110/400/200" class="card-img-top" alt="picsum image" />
          <div class="card-body">
            <h5 class="card-title">Card title</h5>
            <p class="card-text">
              This is a longer card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.
            </p>
          </div>
        </div>
      </div>
      <div class="col">
        <div class="card">
          <img src="https://picsum.photos/id/110/400/200" class="card-img-top" alt="picsum image" />
          <div class="card-body">
            <h5 class="card-title">Card title</h5>
            <p class="card-text">
              This is a longer card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.
            </p>
          </div>
        </div>
      </div>
      <div class="col">
        <div class="card">
          <img src="https://picsum.photos/id/110/400/200" class="card-img-top" alt="picsum image" />
          <div class="card-body">
            <h5 class="card-title">Card title</h5>
            <p class="card-text">This is a longer card with supporting text below as a natural lead-in to additional content.</p>
          </div>
        </div>
      </div>
      <div class="col">
        <div class="card">
          <img src="https://picsum.photos/id/110/400/200" class="card-img-top" alt="picsum image" />
          <div class="card-body">
            <h5 class="card-title">Card title</h5>
            <p class="card-text">
              This is a longer card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="mb-4">
    <p class="fw-bold">————— 等高网格卡片 —————</p>
    <div class="row row-cols-1 row-cols-md-3 g-4">
      <div class="col">
        <div class="card h-100">
          <img src="https://picsum.photos/id/110/400/200" class="card-img-top" alt="picsum image" />
          <div class="card-body">
            <h5 class="card-title">Card title</h5>
            <p class="card-text">
              This is a longer card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.
            </p>
          </div>
        </div>
      </div>
      <div class="col">
        <div class="card h-100">
          <img src="https://picsum.photos/id/110/400/200" class="card-img-top" alt="picsum image" />
          <div class="card-body">
            <h5 class="card-title">Card title</h5>
            <p class="card-text">This is a short card.</p>
          </div>
        </div>
      </div>
      <div class="col">
        <div class="card h-100">
          <img src="https://picsum.photos/id/110/400/200" class="card-img-top" alt="picsum image" />
          <div class="card-body">
            <h5 class="card-title">Card title</h5>
            <p class="card-text">This is a longer card with supporting text below as a natural lead-in to additional content.</p>
          </div>
        </div>
      </div>
      <div class="col">
        <div class="card h-100">
          <img src="https://picsum.photos/id/110/400/200" class="card-img-top" alt="picsum image" />
          <div class="card-body">
            <h5 class="card-title">Card title</h5>
            <p class="card-text">
              This is a longer card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
