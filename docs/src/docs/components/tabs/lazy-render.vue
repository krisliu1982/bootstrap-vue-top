<template>
  <bv-tabs tabs-class="nav-tabs">
    <bv-tab-pane label="Home">
      <div class="display-1 py-3">Home Tab</div>
    </bv-tab-pane>
    <bv-tab-pane label="Profile" lazy>
      <div class="display-1 py-3">Profile Tab</div>
    </bv-tab-pane>
    <bv-tab-pane label="Contact" lazy>
      <div class="display-1 py-3">Contact Tab</div>
    </bv-tab-pane>
    <bv-tab-pane label="Disabled" disabled> disabled </bv-tab-pane>
  </bv-tabs>
</template>
