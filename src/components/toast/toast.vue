<template>
  <div class="toast-container position-fixed p-3" :class="containerClass">
    <div
      class="toast show"
      role="alert"
      aria-live="polite"
      aria-atomic="true"
      @mouseenter="handleMouseEnter"
      @mouseleave="handleMouseLeave"
      @focusin="handleFocusIn"
      @focusout="handleFocusOut"
    >
      <div class="toast-header">
        <BiCheckCircleFill v-if="props.type === 'success'" class="text-success fs-5" />
        <BiXCircleFill v-else-if="props.type === 'danger'" class="text-danger fs-5" />
        <BiExclamationCircleFill v-else-if="props.type === 'warning'" class="text-warning fs-5" />
        <BiInfoCircleFill v-else class="text-info fs-6" />
        <strong class="ms-2 me-auto fs-5">{{ props.title }}</strong>
        <button type="button" class="btn-close" aria-label="Close" @click="emitDestroy"></button>
      </div>
      <div class="toast-body" v-html="props.message"></div>
    </div>
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted } from 'vue';

const emit = defineEmits(['destroy']);

const props = defineProps({
  type: {
    type: String,
    default: 'info',
    validator(value) {
      return ['success', 'danger', 'warning', 'info'].includes(value);
    }
  },
  title: {
    type: String,
    default: 'Toast'
  },
  message: {
    type: String,
    default: 'Toast message'
  },
  duration: {
    type: Number,
    default: 5000
  },
  position: {
    type: String,
    default: 'top-right',
    validator(value) {
      return ['top-right', 'top-left', 'top-center', 'bottom-right', 'bottom-left'].includes(value);
    }
  }
});

const containerClass = computed(() => {
  if (props.position === 'top-right') {
    return 'top-0 end-0';
  } else if (props.position === 'top-left') {
    return 'top-0 start-0';
  } else if (props.position === 'top-center') {
    return 'top-0 start-50 translate-middle-x';
  } else if (props.position === 'bottom-right') {
    return 'bottom-0 end-0';
  } else if (props.position === 'bottom-left') {
    return 'bottom-0 start-0';
  } else {
    return 'top-0 end-0';
  }
});

let hideTimeout = null;
let timerStartedAt = 0;
let remainingDuration = props.duration;
let isHovered = false;
let hasFocus = false;
let destroyEmitted = false;

function emitDestroy() {
  if (destroyEmitted) return;
  destroyEmitted = true;
  emit('destroy');
}

function startTimer() {
  if (props.duration === 0 || hideTimeout !== null || destroyEmitted) return;
  timerStartedAt = Date.now();
  hideTimeout = setTimeout(emitDestroy, Math.max(0, remainingDuration));
}

function pauseTimer() {
  if (hideTimeout === null) return;
  clearTimeout(hideTimeout);
  hideTimeout = null;
  remainingDuration = Math.max(0, remainingDuration - (Date.now() - timerStartedAt));
}

function resumeTimer() {
  if (props.duration === 0 || isHovered || hasFocus) return;
  if (remainingDuration === 0) {
    emitDestroy();
  } else {
    startTimer();
  }
}

function handleMouseEnter() {
  isHovered = true;
  pauseTimer();
}

function handleMouseLeave() {
  isHovered = false;
  resumeTimer();
}

function handleFocusIn() {
  hasFocus = true;
  pauseTimer();
}

function handleFocusOut(event) {
  if (!event.currentTarget.contains(event.relatedTarget)) {
    hasFocus = false;
    resumeTimer();
  }
}

onMounted(startTimer);

onBeforeUnmount(() => {
  if (hideTimeout !== null) clearTimeout(hideTimeout);
});
</script>
