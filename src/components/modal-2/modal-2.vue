<template>
  <Teleport to="body">
    <Transition name="bv-fadeIn">
      <div v-show="visible" ref="elementRef" class="bv-modal-2" tabindex="-1" role="dialog" aria-modal="true">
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
import { ref, shallowRef, watch, nextTick, onBeforeUnmount, onMounted } from 'vue';
import { createFocusTrap } from 'focus-trap';
import counter from './counter.js';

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

const elementRef = shallowRef(null);
const contentRef = shallowRef(null);
const headerRef = shallowRef(null);

const visible = defineModel({ type: Boolean, required: true });
const rendered = ref(false);
let index = 0;
let focusTrapInstance = null;

let savedOverflow = null;
let savedPaddingRight = null;

watch(visible, (val) => {
  val ? open() : close();
});

function open() {
  index = counter.increment();

  if (counter.get() === 1) {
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
        initialFocus: false,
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
  counter.decrement();
  if (counter.get() === 0) {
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
  if (rafId !== null) { cancelAnimationFrame(rafId); rafId = null; }
  if (removeWillChangeTimeout !== null) {
    clearTimeout(removeWillChangeTimeout);
    removeWillChangeTimeout = null;
  }
}

function handleKeyDown(event) {
  if (event.key === 'Escape' && index === counter.get()) {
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
        if (contentRef.value) {
          contentRef.value.animate(
            [
              { transform: 'scale(1)' },
              { transform: 'scale(1.02)' },
              { transform: 'scale(1)' }
            ],
            { duration: 500, easing: 'ease-out' }
          );
        }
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
