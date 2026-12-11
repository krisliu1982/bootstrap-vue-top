<template>
  <bv-tabs :default-active-index="0">
    <bv-tab-pane label="Home">
      <div class="display-1 py-3">Home Tab</div>
    </bv-tab-pane>
    <bv-tab-pane label="Profile">
      <div class="display-1 py-3">Profile Tab</div>
    </bv-tab-pane>
    <bv-tab-pane label="Contact">
      <div class="display-1 py-3">Contact Tab</div>
    </bv-tab-pane>
    <bv-tab-pane label="Disabled" disabled> disabled </bv-tab-pane>
  </bv-tabs>
</template>
