<template>
  <Teleport to="body">
    <Transition name="bv-fadeIn">
      <div v-show="visible" ref="elementRef" class="bv-modal" tabindex="-1" role="dialog" aria-modal="true">
        <div class="modal-dialog" :class="props.dialogClass">
          <div v-if="rendered" ref="contentRef" class="modal-content">
            <div ref="headerRef" class="modal-header" :style="{ cursor: props.draggable ? 'move' : 'auto' }">
              <h2 class="modal-title fs-5">{{ props.title }}</h2>
              <button type="button" class="btn-close" @click="visible = false" aria-label="Close"></button>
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
    </Transition>
  </Teleport>
</template>

<script setup>
import { ref, watch, nextTick, onBeforeUnmount, onMounted, useId } from 'vue';
import { createFocusTrap } from 'focus-trap';
import modalStack from './modal-stack.js';

const props = defineProps({
  title: {
    type: String,
    default: 'Modal2'
  },
  backdrop: {
    type: [String, Boolean],
    default: true
  },
  dialogClass: {
    type: String,
    default: null
  },
  destroy: {
    type: Boolean,
    default: false
  },
  draggable: {
    type: Boolean,
    default: false
  }
});

const instanceId = useId();
let isOpen = false;

const elementRef = ref(null);
const contentRef = ref(null);
const headerRef = ref(null);

const visible = defineModel({ type: Boolean, required: true });
const rendered = ref(false);
let focusTrapInstance = null;

let savedOverflow = null;
let savedPaddingRight = null;

watch(visible, (val) => {
  val ? open() : close();
});

function open() {
  if (isOpen) return;
  isOpen = true;

  const wasEmpty = modalStack.size() === 0;
  modalStack.push(instanceId);

  if (wasEmpty) {
    savedOverflow = document.body.style.overflow;
    savedPaddingRight = document.body.style.paddingRight;
    if (document.body.scrollHeight > window.innerHeight) {
      const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
      document.body.style.overflow = 'hidden';
      if (scrollbarWidth > 0) {
        document.body.style.paddingRight = `${scrollbarWidth}px`;
      }
    }
  }

  rendered.value = true;

  nextTick(() => {
    //焦点陷阱
    if (focusTrapInstance === null) {
      focusTrapInstance = createFocusTrap(elementRef.value, {
        initialFocus: elementRef.value,
        fallbackFocus: elementRef.value
      });
    }
    focusTrapInstance.activate();

    //开启拖动
    if (props.draggable) {
      onDraggable();
    }
  });

  //添加监听keydown
  document.addEventListener('keydown', handleKeyDown);
}

function close() {
  if (!isOpen) return;
  isOpen = false;

  modalStack.remove(instanceId);

  if (modalStack.size() === 0) {
    document.body.style.overflow = savedOverflow;
    document.body.style.paddingRight = savedPaddingRight;
  }

  if (props.destroy) {
    rendered.value = false;
  }

  //停止焦点陷阱
  if (focusTrapInstance !== null) {
    focusTrapInstance.deactivate();
  }

  //关闭拖动
  if (props.draggable) {
    offDraggable();
  }

  //移除监听keydown
  document.removeEventListener('keydown', handleKeyDown);
  document.removeEventListener('mousemove', handleMousemove);
  document.removeEventListener('mouseup', handleMouseup);
  if (rafId !== null) {
    cancelAnimationFrame(rafId);
    rafId = null;
  }
  if (removeWillChangeTimeout !== null) {
    clearTimeout(removeWillChangeTimeout);
    removeWillChangeTimeout = null;
  }
}

function handleKeyDown(event) {
  if (event.key === 'Escape' && modalStack.isTop(instanceId)) {
    visible.value = false;
  }
}

//拖动
let currentX = 0;
let currentY = 0;
let initialX = 0;
let initialY = 0;
let xOffset = 0;
let yOffset = 0;
let rafId = null;
let removeWillChangeTimeout = null;
const onDraggable = () => {
  headerRef.value.addEventListener('mousedown', handleMousedown);
  window.addEventListener('resize', resetPosition);
};
const offDraggable = () => {
  if (props.destroy) {
    resetPosition();
  } else {
    if (headerRef.value) {
      headerRef.value.removeEventListener('mousedown', handleMousedown);
    }
  }
  window.removeEventListener('resize', resetPosition);
};
function handleMousedown(e) {
  e.preventDefault();

  if (removeWillChangeTimeout !== null) {
    clearTimeout(removeWillChangeTimeout);
    removeWillChangeTimeout = null;
  }

  contentRef.value.style.willChange = 'transform';

  initialX = e.clientX - xOffset;
  initialY = e.clientY - yOffset;

  document.addEventListener('mousemove', handleMousemove);
  document.addEventListener('mouseup', handleMouseup);
}
function handleMousemove(e) {
  e.preventDefault();

  currentX = e.clientX - initialX;
  currentY = e.clientY - initialY;
  xOffset = currentX;
  yOffset = currentY;

  if (rafId === null) {
    rafId = requestAnimationFrame(updatePosition);
  }
}
function handleMouseup() {
  // 延迟移除 will-change
  removeWillChangeTimeout = setTimeout(() => {
    if (contentRef.value) {
      contentRef.value.style.willChange = 'auto';
    }
  }, 300);

  if (rafId !== null) {
    cancelAnimationFrame(rafId);
    rafId = null;
  }

  document.removeEventListener('mousemove', handleMousemove);
  document.removeEventListener('mouseup', handleMouseup);
}
function updatePosition() {
  if (contentRef.value) {
    contentRef.value.style.transform = `translate(${currentX}px, ${currentY}px)`;
  }
  rafId = null;
}
function resetPosition() {
  xOffset = 0;
  yOffset = 0;
  if (contentRef.value) {
    contentRef.value.style.transform = 'none';
  }
}

let pulseAnim = null;

function pulseContent() {
  const el = contentRef.value;
  if (!el) return;

  // 尊重系统"减少动态效果"设置
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // 保留元素原有阴影，避免动画结束跳变
  const baseShadow =
    getComputedStyle(el).boxShadow && getComputedStyle(el).boxShadow !== 'none'
      ? getComputedStyle(el).boxShadow
      : '0 .5rem 1rem rgba(0, 0, 0, .15)';

  pulseAnim?.cancel();
  pulseAnim = el.animate(
    [
      { boxShadow: `${baseShadow}, 0 0 0 0 rgba(13, 110, 253, 0.7)` },
      { boxShadow: `${baseShadow}, 0 0 0 6px rgba(13, 110, 253, 0.45)` },
      { boxShadow: `${baseShadow}, 0 0 0 12px rgba(13, 110, 253, 0)` }
    ],
    { duration: 450, easing: 'ease-out' }
  );
}

onMounted(() => {
  if (visible.value) {
    open();
  }

  if (props.backdrop === true) {
    elementRef.value.addEventListener('click', function (event) {
      if (event.target === elementRef.value) {
        visible.value = false;
      }
    });
  } else if (props.backdrop === 'static') {
    elementRef.value.addEventListener('click', (event) => {
      if (event.target === elementRef.value) {
        pulseContent();
      }
    });
  }
});

onBeforeUnmount(() => {
  close();

  //移除监听
  window.removeEventListener('resize', resetPosition);
});
</script>

<style lang="css">
.bv-modal {
  --bs-modal-zindex: 1055;
  --bs-modal-width: 500px;
  --bs-modal-padding: 1rem;
  --bs-modal-margin: 1.75rem;
  --bs-modal-color: var(--bs-body-color);
  --bs-modal-bg: var(--bs-body-bg);
  --bs-modal-border-color: var(--bs-border-color-translucent);
  --bs-modal-border-width: var(--bs-border-width);
  --bs-modal-border-radius: var(--bs-border-radius-lg);
  --bs-modal-box-shadow: var(--bs-box-shadow);
  --bs-modal-inner-border-radius: calc(var(--bs-border-radius-lg) - (var(--bs-border-width)));
  --bs-modal-header-padding-x: 1rem;
  --bs-modal-header-padding-y: 1rem;
  --bs-modal-header-padding: 1rem 1rem;
  --bs-modal-header-border-color: var(--bs-border-color);
  --bs-modal-header-border-width: var(--bs-border-width);
  --bs-modal-title-line-height: 1.5;
  --bs-modal-footer-gap: 0.5rem;
  --bs-modal-footer-bg: transparent;
  --bs-modal-footer-border-color: var(--bs-border-color);
  --bs-modal-footer-border-width: var(--bs-border-width);
  position: fixed;
  top: 0;
  left: 0;
  z-index: var(--bs-modal-zindex);
  display: block;
  width: 100vw;
  height: 100%;
  overflow-x: hidden;
  overflow-y: auto;
  outline: 0;
  background-color: rgba(0, 0, 0, 0.5);
}
</style>
