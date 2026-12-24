<template>
  <div
    ref="rootRef"
    :id="referenceId"
    class="d-inline-block position-relative"
    :aria-describedby="isOpen ? tooltipId : undefined"
    tabindex="0"
    @mouseenter="handleMouseEnter"
    @mouseleave="handleMouseLeave"
    @focusin="handleFocusIn"
    @focusout="handleFocusOut"
  >
    <slot>Show tooltip</slot>

    <div
      v-if="isOpen"
      :id="tooltipId"
      ref="floatingRef"
      class="tooltip bs-tooltip-auto show"
      :data-popper-placement="currentPlacement"
      :style="[positionStyle, { width: 'max-content', maxWidth: props.maxWidth }]"
      role="tooltip"
    >
      <div ref="arrowRef" class="tooltip-arrow" :style="arrowStyle"></div>
      <div class="tooltip-inner" :style="{ maxWidth: props.maxWidth }">
        <slot name="content">{{ props.content }}</slot>
      </div>
    </div>
  </div>
</template>

<script setup>
import { arrow, autoUpdate, computePosition, flip, offset, shift } from '@floating-ui/dom';
import { nextTick, onBeforeUnmount, onMounted, ref, useId, watch } from 'vue';

const isOpen = defineModel({ type: Boolean, default: false });
const props = defineProps({
  content: {
    type: String,
    default: ''
  },
  trigger: {
    type: String,
    default: 'hover focus',
    validator(value) {
      return value.split(/\s+/).every((trigger) => ['hover', 'focus'].includes(trigger));
    }
  },
  placement: {
    type: String,
    default: 'top',
    validator(value) {
      return [
        'top',
        'top-start',
        'top-end',
        'right',
        'right-start',
        'right-end',
        'bottom',
        'bottom-start',
        'bottom-end',
        'left',
        'left-start',
        'left-end'
      ].includes(value);
    }
  },
  offset: {
    type: Number,
    default: 8
  },
  maxWidth: {
    type: [Number, String],
    default: 'var(--bs-tooltip-max-width, 200px)'
  }
});

const rootRef = ref(null);
const floatingRef = ref(null);
const arrowRef = ref(null);
const referenceId = `bv-tooltip-reference-${useId()}`;
const tooltipId = `bv-tooltip-${useId()}`;
const currentPlacement = ref(props.placement);
const positionStyle = ref({
  position: 'absolute',
  left: '0px',
  top: '0px',
  visibility: 'hidden'
});
const arrowStyle = ref({ position: 'absolute' });

let cleanupAutoUpdate = null;
let positionRequest = 0;
let hoverTimeout = null;

watch(
  isOpen,
  (open) => {
    if (open) {
      startTooltip();
    } else {
      stopTooltip();
    }
  },
  { flush: 'post' }
);

onMounted(() => {
  if (isOpen.value) startTooltip();
});

function hasTrigger(trigger) {
  return props.trigger.split(/\s+/).includes(trigger);
}

function show() {
  isOpen.value = true;
}

function hide() {
  isOpen.value = false;
}

function toggle() {
  isOpen.value = !isOpen.value;
}

function handleMouseEnter() {
  if (!hasTrigger('hover')) return;
  clearHoverTimeout();
  show();
}

function handleMouseLeave() {
  if (!hasTrigger('hover')) return;
  clearHoverTimeout();
  hoverTimeout = setTimeout(() => {
    hoverTimeout = null;
    const focusRemainsInside =
      hasTrigger('focus') && rootRef.value !== null && rootRef.value.contains(document.activeElement);
    if (!focusRemainsInside) hide();
  }, 100);
}

function handleFocusIn() {
  if (hasTrigger('focus')) show();
}

function handleFocusOut(event) {
  if (hasTrigger('focus') && !event.currentTarget.contains(event.relatedTarget)) {
    hide();
  }
}

function startTooltip() {
  positionRequest += 1;
  positionStyle.value = {
    position: 'absolute',
    left: '0px',
    top: '0px',
    visibility: 'hidden'
  };
  addDocumentListeners();

  nextTick(() => {
    if (!isOpen.value || rootRef.value === null || floatingRef.value === null || arrowRef.value === null) return;
    stopAutoUpdate();
    cleanupAutoUpdate = autoUpdate(rootRef.value, floatingRef.value, updatePosition);
  });
}

function stopTooltip() {
  positionRequest += 1;
  removeDocumentListeners();
  stopAutoUpdate();
  clearHoverTimeout();
  positionStyle.value = { ...positionStyle.value, visibility: 'hidden' };
}

function addDocumentListeners() {
  document.addEventListener('pointerdown', handleDocumentPointerDown);
  document.addEventListener('focusin', handleDocumentFocusIn);
  document.addEventListener('keydown', handleDocumentKeydown);
}

function removeDocumentListeners() {
  document.removeEventListener('pointerdown', handleDocumentPointerDown);
  document.removeEventListener('focusin', handleDocumentFocusIn);
  document.removeEventListener('keydown', handleDocumentKeydown);
}

function handleDocumentPointerDown(event) {
  if (rootRef.value !== null && !rootRef.value.contains(event.target)) {
    hide();
  }
}

function handleDocumentFocusIn(event) {
  if (rootRef.value !== null && !rootRef.value.contains(event.target)) {
    hide();
  }
}

function handleDocumentKeydown(event) {
  if (event.key === 'Escape' && isOpen.value) {
    event.preventDefault();
    hide();
  }
}

function clearHoverTimeout() {
  if (hoverTimeout !== null) {
    clearTimeout(hoverTimeout);
    hoverTimeout = null;
  }
}

function stopAutoUpdate() {
  if (cleanupAutoUpdate !== null) {
    cleanupAutoUpdate();
    cleanupAutoUpdate = null;
  }
}

function updatePosition() {
  const reference = rootRef.value;
  const floating = floatingRef.value;
  const arrowElement = arrowRef.value;
  if (reference === null || floating === null || arrowElement === null) return;

  const request = ++positionRequest;
  computePosition(reference, floating, {
    placement: props.placement,
    strategy: 'absolute',
    middleware: [offset(props.offset), flip(), shift({ padding: 8 }), arrow({ element: arrowElement, padding: 8 })]
  })
    .then(({ x, y, strategy, placement, middlewareData }) => {
      if (request !== positionRequest || !isOpen.value || floating !== floatingRef.value) return;
      currentPlacement.value = placement;
      positionStyle.value = {
        position: strategy,
        left: '0px',
        top: '0px',
        transform: `translate(${x}px, ${y}px)`,
        visibility: 'visible'
      };

      const arrowPosition = middlewareData.arrow;
      arrowStyle.value = {
        position: 'absolute',
        left: arrowPosition && arrowPosition.x !== undefined ? `${arrowPosition.x}px` : undefined,
        top: arrowPosition && arrowPosition.y !== undefined ? `${arrowPosition.y}px` : undefined
      };
    })
    .catch((error) => {
      console.error('[BvTooltip] Failed to position the tooltip.', error);
    });
}

onBeforeUnmount(() => {
  positionRequest += 1;
  removeDocumentListeners();
  stopAutoUpdate();
  clearHoverTimeout();
});

defineExpose({ show, hide, toggle });
</script>
