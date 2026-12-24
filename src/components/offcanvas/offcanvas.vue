<template>
  <Transition name="bv-offcanvas-backdrop">
    <div
      v-if="backdropEnabled && phase !== 'closed'"
      ref="backdropRef"
      class="offcanvas-backdrop show"
      aria-hidden="true"
      @click="handleBackdropClick"
    ></div>
  </Transition>

  <div
    ref="elementRef"
    :class="[
      props.offcanvasClass,
      {
        show: phase === 'open',
        showing: phase === 'opening',
        hiding: phase === 'closing'
      }
    ]"
    :style="props.offcanvasStyle"
    tabindex="-1"
    :id="id"
    role="dialog"
    :aria-modal="phase !== 'closed' ? 'true' : undefined"
    :aria-labelledby="`${id}Label`"
    @transitionend="handleTransitionEnd"
  >
    <div class="offcanvas-header">
      <h5 class="offcanvas-title" :id="`${id}Label`">{{ props.title }}</h5>
      <button type="button" class="btn-close" aria-label="Close" @click="hide"></button>
    </div>
    <div class="offcanvas-body">
      <slot></slot>
    </div>
  </div>
</template>

<script>
let bodyLockCount = 0;
let savedBodyOverflow = '';
let savedBodyPaddingRight = '';
const activeInstances = [];
</script>

<script setup>
import { computed, nextTick, onBeforeUnmount, ref, useId } from 'vue';
import { createFocusTrap } from 'focus-trap';

const emit = defineEmits(['offcanvas-shown']);

const id = useId();
const props = defineProps({
  title: {
    type: String,
    default: 'Offcanvas'
  },
  backdrop: {
    type: [String, Boolean],
    default: true
  },
  offcanvasClass: {
    type: String,
    default: 'offcanvas offcanvas-start'
  },
  offcanvasStyle: {
    type: String,
    default: null
  }
});

const elementRef = ref(null);
const backdropRef = ref(null);
const phase = ref('closed');
const backdropEnabled = computed(() => props.backdrop !== false);
const instanceToken = {};

let focusTrapInstance = null;
let focusTrapActive = false;
let transitionTimeout = null;
let previousFocus = null;
let bodyLocked = false;

function lockBodyScroll() {
  if (bodyLockCount === 0) {
    savedBodyOverflow = document.body.style.overflow;
    savedBodyPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      const currentPadding = Number.parseFloat(window.getComputedStyle(document.body).paddingRight) || 0;
      document.body.style.paddingRight = `${currentPadding + scrollbarWidth}px`;
    }
  }

  bodyLockCount += 1;
  bodyLocked = true;
}

function unlockBodyScroll() {
  if (!bodyLocked) return;

  bodyLockCount = Math.max(0, bodyLockCount - 1);
  bodyLocked = false;
  if (bodyLockCount === 0) {
    document.body.style.overflow = savedBodyOverflow;
    document.body.style.paddingRight = savedBodyPaddingRight;
  }
}

function handleDocumentKeydown(event) {
  if (event.key === 'Escape' && activeInstances[activeInstances.length - 1] === instanceToken) {
    event.preventDefault();
    hide();
  }
}

function handleBackdropClick() {
  if (props.backdrop !== 'static') {
    hide();
  }
}

function show() {
  if (phase.value === 'open' || phase.value === 'opening') return;

  if (phase.value === 'closed') {
    previousFocus = document.activeElement;
    lockBodyScroll();
    activeInstances.push(instanceToken);
    document.addEventListener('keydown', handleDocumentKeydown);
  }

  phase.value = 'opening';
  scheduleTransitionFallback();

  nextTick(() => {
    if (phase.value !== 'opening' || elementRef.value === null) return;
    if (focusTrapInstance === null) {
      focusTrapInstance = createFocusTrap(elementRef.value, {
        initialFocus: elementRef.value,
        fallbackFocus: elementRef.value,
        allowOutsideClick: (event) => backdropRef.value !== null && backdropRef.value.contains(event.target),
        escapeDeactivates: false,
        returnFocusOnDeactivate: false
      });
    }
    if (!focusTrapActive) {
      focusTrapInstance.activate();
      focusTrapActive = true;
    }
  });
}

function hide() {
  if (phase.value === 'closed' || phase.value === 'closing') return;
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

function scheduleTransitionFallback() {
  if (transitionTimeout !== null) {
    clearTimeout(transitionTimeout);
    transitionTimeout = null;
  }

  nextTick(() => {
    if (elementRef.value === null || phase.value === 'closed') return;
    const duration = getTransitionDuration(elementRef.value);
    transitionTimeout = setTimeout(finishTransition, duration > 0 ? duration + 50 : 0);
  });
}

function getTransitionDuration(element) {
  const styles = window.getComputedStyle(element);
  const durations = styles.transitionDuration.split(',').map(parseCssTime);
  const delays = styles.transitionDelay.split(',').map(parseCssTime);
  return Math.max(
    0,
    ...durations.map((duration, index) => duration + delays[index % delays.length])
  );
}

function parseCssTime(value) {
  const time = Number.parseFloat(value) || 0;
  return value.trim().endsWith('ms') ? time : time * 1000;
}

function handleTransitionEnd(event) {
  if (event.target !== event.currentTarget || event.propertyName !== 'transform') return;
  finishTransition();
}

function finishTransition() {
  if (transitionTimeout !== null) {
    clearTimeout(transitionTimeout);
    transitionTimeout = null;
  }

  if (phase.value === 'opening') {
    phase.value = 'open';
    emit('offcanvas-shown');
  } else if (phase.value === 'closing') {
    phase.value = 'closed';
    releaseActiveResources(true);
  }
}

function releaseActiveResources(restoreFocus) {
  document.removeEventListener('keydown', handleDocumentKeydown);
  const activeIndex = activeInstances.indexOf(instanceToken);
  if (activeIndex !== -1) {
    activeInstances.splice(activeIndex, 1);
  }
  unlockBodyScroll();

  if (focusTrapActive) {
    focusTrapInstance.deactivate();
    focusTrapActive = false;
  }

  const focusTarget = previousFocus;
  previousFocus = null;
  if (restoreFocus && focusTarget && focusTarget.isConnected && typeof focusTarget.focus === 'function') {
    focusTarget.focus();
  }
}

onBeforeUnmount(() => {
  if (transitionTimeout !== null) {
    clearTimeout(transitionTimeout);
    transitionTimeout = null;
  }
  releaseActiveResources(false);
});

defineExpose({ show, hide, toggle });
</script>

<style scoped>
.bv-offcanvas-backdrop-enter-active,
.bv-offcanvas-backdrop-leave-active {
  transition: opacity 0.15s linear;
}

.bv-offcanvas-backdrop-enter-from,
.bv-offcanvas-backdrop-leave-to {
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .bv-offcanvas-backdrop-enter-active,
  .bv-offcanvas-backdrop-leave-active {
    transition: none;
  }
}
</style>
