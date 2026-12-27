<template>
  <button
    :id="toggleId"
    ref="referenceRef"
    type="button"
    :class="props.toggleClass"
    :disabled="props.disabled"
    aria-haspopup="true"
    :aria-expanded="isOpen"
    :aria-controls="isOpen ? menuId : undefined"
    @click="toggle"
    @keydown="handleToggleKeydown"
  >
    <slot name="toggle">Dropdown</slot>
  </button>

  <Teleport to="body">
    <div
      v-if="isOpen"
      :id="menuId"
      ref="floatingRef"
      class="dropdown-menu show"
      :class="props.menuClass"
      :style="positionStyle"
      :aria-labelledby="toggleId"
      @click="handleMenuClick"
      @keydown="handleMenuKeydown"
    >
      <slot></slot>
    </div>
  </Teleport>
</template>

<script setup>
import { autoUpdate, computePosition, flip, offset as offsetMiddleware, shift } from '@floating-ui/dom';
import { nextTick, onBeforeUnmount, onMounted, ref, useId, watch } from 'vue';

const isOpen = defineModel({ type: Boolean, default: false });
const props = defineProps({
  toggleClass: {
    type: String,
    default: 'btn btn-secondary dropdown-toggle'
  },
  menuClass: {
    type: [String, Array, Object],
    default: null
  },
  placement: {
    type: String,
    default: 'bottom-start',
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
    default: 4
  },
  autoClose: {
    type: [Boolean, String],
    default: true,
    validator(value) {
      return [true, false, 'inside', 'outside'].includes(value);
    }
  },
  disabled: {
    type: Boolean,
    default: false
  }
});

const referenceRef = ref(null);
const floatingRef = ref(null);
const toggleId = `bv-dropdown-toggle-${useId()}`;
const menuId = `bv-dropdown-menu-${useId()}`;
const positionStyle = ref(createPositionStyle());

let cleanupAutoUpdate = null;
let positionRequest = 0;
let pendingFocus = null;

watch(
  isOpen,
  (open) => {
    if (open) {
      activate();
    } else {
      deactivate();
    }
  },
  { flush: 'post' }
);

onMounted(() => {
  if (isOpen.value) activate();
});

async function activate() {
  positionRequest += 1;
  positionStyle.value = createPositionStyle();
  addDocumentListeners();
  await nextTick();

  if (!isOpen.value || referenceRef.value === null || floatingRef.value === null) return;
  stopAutoUpdate();
  cleanupAutoUpdate = autoUpdate(referenceRef.value, floatingRef.value, updatePosition);
}

function deactivate() {
  positionRequest += 1;
  removeDocumentListeners();
  stopAutoUpdate();
  positionStyle.value = { ...positionStyle.value, visibility: 'hidden' };
  pendingFocus = null;
}

function createPositionStyle() {
  return {
    position: 'fixed',
    left: '0px',
    top: '0px',
    visibility: 'hidden'
  };
}

function show() {
  if (!props.disabled) isOpen.value = true;
}

function hide() {
  isOpen.value = false;
}

function toggle() {
  if (props.disabled) return;
  isOpen.value = !isOpen.value;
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

function stopAutoUpdate() {
  if (cleanupAutoUpdate !== null) {
    cleanupAutoUpdate();
    cleanupAutoUpdate = null;
  }
}

function handleDocumentPointerDown(event) {
  if (shouldCloseOutside() && !isInsideDropdown(event.target)) {
    hide();
  }
}

function handleDocumentFocusIn(event) {
  if (shouldCloseOutside() && !isInsideDropdown(event.target)) {
    hide();
  }
}

function shouldCloseOutside() {
  return props.autoClose === true || props.autoClose === 'outside';
}

function isInsideDropdown(target) {
  return (
    (referenceRef.value !== null && referenceRef.value.contains(target)) ||
    (floatingRef.value !== null && floatingRef.value.contains(target))
  );
}

function handleDocumentKeydown(event) {
  if (event.key === 'Escape' && isOpen.value) {
    event.preventDefault();
    hide();
    referenceRef.value?.focus();
  }
}

function handleMenuClick() {
  if (props.autoClose === true || props.autoClose === 'inside') {
    hide();
  }
}

function getMenuItems() {
  if (floatingRef.value === null) return [];
  return Array.from(
    floatingRef.value.querySelectorAll('.dropdown-item:not(.disabled):not(:disabled):not([aria-disabled="true"])')
  ).filter((item) => item.getClientRects().length > 0);
}

function focusMenuItem(index) {
  const items = getMenuItems();
  if (items.length === 0) return;
  const wrappedIndex = (index + items.length) % items.length;
  items[wrappedIndex].focus();
}

function openAndFocus(edge) {
  if (props.disabled) return;
  pendingFocus = edge;
  show();
}

function handleToggleKeydown(event) {
  if (event.key === 'ArrowDown') {
    event.preventDefault();
    if (isOpen.value) {
      focusMenuItem(0);
    } else {
      openAndFocus('first');
    }
  } else if (event.key === 'ArrowUp') {
    event.preventDefault();
    if (isOpen.value) {
      focusMenuItem(-1);
    } else {
      openAndFocus('last');
    }
  }
}

function handleMenuKeydown(event) {
  const items = getMenuItems();
  const currentIndex = items.indexOf(document.activeElement);

  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    event.preventDefault();
    const direction = event.key === 'ArrowDown' ? 1 : -1;
    const nextIndex = currentIndex === -1 ? (direction > 0 ? 0 : items.length - 1) : currentIndex + direction;
    focusMenuItem(nextIndex);
  } else if (event.key === 'Home') {
    event.preventDefault();
    focusMenuItem(0);
  } else if (event.key === 'End') {
    event.preventDefault();
    focusMenuItem(-1);
  }
}

function updatePosition() {
  const reference = referenceRef.value;
  const floating = floatingRef.value;
  if (reference === null || floating === null) return;

  const request = ++positionRequest;
  computePosition(reference, floating, {
    placement: props.placement,
    strategy: 'fixed',
    middleware: [offsetMiddleware(props.offset), flip(), shift({ padding: 8 })]
  })
    .then(async ({ x, y, strategy }) => {
      if (request !== positionRequest || !isOpen.value || floating !== floatingRef.value) return;
      positionStyle.value = {
        position: strategy,
        left: '0px',
        top: '0px',
        transform: `translate(${x}px, ${y}px)`,
        visibility: 'visible'
      };

      if (pendingFocus !== null) {
        const edge = pendingFocus;
        pendingFocus = null;
        // 等待样式更新后再聚焦，确保菜单项已可聚焦
        await nextTick();
        if (!isOpen.value || floating !== floatingRef.value) return;
        focusMenuItem(edge === 'last' ? -1 : 0);
      }
    })
    .catch((error) => {
      console.error('[BvDropdown] Failed to position the dropdown menu.', error);
    });
}

onBeforeUnmount(() => {
  removeDocumentListeners();
  stopAutoUpdate();
  pendingFocus = null;
  positionRequest += 1;
});

defineExpose({ show, hide, toggle });
</script>
