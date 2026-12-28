<template>
  <div class="list-group">
    <a href="#" class="list-group-item list-group-item-action active" aria-current="true" @click.prevent> The current link item </a>
    <a href="#" class="list-group-item list-group-item-action" @click.prevent>A second link item</a>
    <a href="#" class="list-group-item list-group-item-action" @click.prevent>A third link item</a>
    <a href="#" class="list-group-item list-group-item-action" @click.prevent>A fourth link item</a>
    <a href="#" class="list-group-item list-group-item-action disabled" aria-disabled="true">A disabled link item</a>
  </div>
  <div class="list-group mt-3">
    <button type="button" class="list-group-item list-group-item-action active" aria-current="true">The current button</button>
    <button type="button" class="list-group-item list-group-item-action">A second button item</button>
    <button type="button" class="list-group-item list-group-item-action">A third button item</button>
    <button type="button" class="list-group-item list-group-item-action">A fourth button item</button>
    <button type="button" class="list-group-item list-group-item-action" disabled>A disabled button item</button>
  </div>
</template>
