<template>
  <Teleport to="body">
    <div
      v-if="props.backdrop !== false && phase !== 'closed'"
      ref="backdropEl"
      class="modal-backdrop fade"
      :class="{ show: phase === 'open' }"
      :style="{ zIndex: backdropZIndex }"
      aria-hidden="true"
      @click="handleBackdropClick"
    ></div>
    <div
      v-if="phase !== 'closed'"
      :id="id"
      ref="modalEl"
      class="modal fade"
      :class="{ show: phase === 'open' }"
      :style="{ display: 'block', zIndex: modalZIndex }"
      tabindex="-1"
      role="dialog"
      aria-modal="true"
      :aria-labelledby="`${id}-label`"
      @click.self="handleBackdropClick"
    >
      <div ref="dialogEl" class="modal-dialog" :class="props.dialogClass" @transitionend="handleTransitionEnd">
        <div class="modal-content">
          <div class="modal-header">
            <h2 class="modal-title fs-5" :id="`${id}-label`">{{ props.title }}</h2>
            <button type="button" class="btn-close" aria-label="Close" @click="hide"></button>
          </div>
          <div class="modal-body">
            <slot></slot>
          </div>
          <div v-if="$slots.footer" class="modal-footer">
            <slot name="footer"></slot>
          </div>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script setup>
import { createFocusTrap } from 'focus-trap';
import { nextTick, onBeforeUnmount, ref, useId } from 'vue';
import { getTopModal, isTopModal, registerModal, unregisterModal } from './modal-stack.js';

const emit = defineEmits(['modal-shown']);
const props = defineProps({
  title: {
    type: String,
    default: 'Modal'
  },
  backdrop: {
    type: [String, Boolean],
    default: true
  },
  dialogClass: {
    type: String,
    default: null
  }
});

const id = useId();
const phase = ref('closed');
const modalEl = ref(null);
const dialogEl = ref(null);
const backdropEl = ref(null);
const modalZIndex = ref(1055);
const backdropZIndex = ref(1050);

let previousFocus = null;
let transitionTimeout = null;
let animationFrame = null;
let focusTrap = null;
let focusTrapActive = false;
let registered = false;
let shownEmitted = false;

const modalInstance = {
  hide,
  getElement: () => modalEl.value,
  modalZIndex,
  backdropZIndex
};

function activateFocusTrap() {
  if (!modalEl.value) return;

  if (!focusTrap) {
    focusTrap = createFocusTrap(modalEl.value, {
      initialFocus: () => modalEl.value,
      fallbackFocus: () => modalEl.value,
      allowOutsideClick: (event) => Boolean(backdropEl.value && backdropEl.value.contains(event.target)),
      escapeDeactivates: false,
      returnFocusOnDeactivate: false
    });
  }
  if (!focusTrapActive) {
    focusTrap.activate();
    focusTrapActive = true;
  }
}

function deactivateFocusTrap() {
  if (focusTrap && focusTrapActive) focusTrap.deactivate();
  focusTrap = null;
  focusTrapActive = false;
}

function releaseActiveResources(restoreFocus) {
  const wasTopModal = registered && unregisterModal(modalInstance);
  registered = false;
  deactivateFocusTrap();

  const focusTarget = previousFocus;
  previousFocus = null;
  if (!restoreFocus || !wasTopModal) return;

  const topModal = getTopModal();
  const topModalEl = topModal && topModal.getElement();
  const target = topModalEl
    ? focusTarget && topModalEl.contains(focusTarget)
      ? focusTarget
      : topModalEl
    : focusTarget;
  if (target && target.isConnected && typeof target.focus === 'function') target.focus();
}

function parseCssTime(value) {
  const time = Number.parseFloat(value) || 0;
  return value.trim().endsWith('ms') ? time : time * 1000;
}

function getTransitionDuration(element) {
  const styles = window.getComputedStyle(element);
  const durations = styles.transitionDuration.split(',').map(parseCssTime);
  const delays = styles.transitionDelay.split(',').map(parseCssTime);
  return Math.max(0, ...durations.map((duration, index) => duration + delays[index % delays.length]));
}

function scheduleTransitionFallback() {
  if (transitionTimeout !== null) {
    clearTimeout(transitionTimeout);
    transitionTimeout = null;
  }

  nextTick(() => {
    if (!dialogEl.value || (phase.value !== 'open' && phase.value !== 'closing')) return;
    const duration = getTransitionDuration(dialogEl.value);
    transitionTimeout = setTimeout(finishTransition, duration > 0 ? duration + 50 : 0);
  });
}

function finishTransition() {
  if (transitionTimeout !== null) {
    clearTimeout(transitionTimeout);
    transitionTimeout = null;
  }

  if (phase.value === 'open') {
    if (!shownEmitted) {
      shownEmitted = true;
      emit('modal-shown');
    }
  } else if (phase.value === 'closing') {
    phase.value = 'closed';
    releaseActiveResources(true);
  }
}

function handleTransitionEnd(event) {
  if (event.target === dialogEl.value && event.propertyName === 'transform') finishTransition();
}

function show() {
  if (phase.value === 'open' || phase.value === 'opening') return;
  if (transitionTimeout !== null) {
    clearTimeout(transitionTimeout);
    transitionTimeout = null;
  }

  if (phase.value === 'closed') {
    previousFocus = document.activeElement;
    registerModal(modalInstance);
    registered = true;
  }
  shownEmitted = false;
  phase.value = 'opening';

  nextTick(() => {
    if (phase.value !== 'opening') return;
    animationFrame = requestAnimationFrame(() => {
      animationFrame = null;
      if (phase.value !== 'opening') return;

      phase.value = 'open';
      nextTick(() => {
        if (phase.value !== 'open') return;
        activateFocusTrap();
        scheduleTransitionFallback();
      });
    });
  });
}

function hide() {
  if (phase.value === 'closed' || phase.value === 'closing') return;
  if (animationFrame !== null) {
    cancelAnimationFrame(animationFrame);
    animationFrame = null;
  }

  if (phase.value === 'opening') {
    phase.value = 'closed';
    releaseActiveResources(true);
    return;
  }

  phase.value = 'closing';
  scheduleTransitionFallback();
}

function toggle() {
  if (phase.value === 'closed' || phase.value === 'closing') {
    show();
  } else {
    hide();
  }
}

function handleBackdropClick() {
  if (isTopModal(modalInstance) && props.backdrop !== false && props.backdrop !== 'static') hide();
}

onBeforeUnmount(() => {
  if (transitionTimeout !== null) clearTimeout(transitionTimeout);
  if (animationFrame !== null) cancelAnimationFrame(animationFrame);
  if (registered) releaseActiveResources(false);
  else deactivateFocusTrap();
});

defineExpose({ show, hide, toggle });
</script>
