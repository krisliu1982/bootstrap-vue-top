<template>
  <Transition name="bv-fadeInDown" appear @after-leave="$emit('destroy')">
    <div
      v-show="visible"
      class="bv-alert-message"
      role="status"
      tabindex="0"
      @mouseenter="handleMouseEnter"
      @mouseleave="handleMouseLeave"
      @focusin="handleFocusIn"
      @focusout="handleFocusOut"
    >
      <div class="d-flex align-items-center rounded px-3 py-2" :class="className">
        <div class="me-2" aria-hidden="true">
          <BiCheckCircle v-if="props.type === 'success'" />
          <BiXCircle v-else-if="props.type === 'danger'" />
          <BiExclamationCircle v-else-if="props.type === 'warning'" />
          <BiInfoCircle v-else />
        </div>
        <div>{{ props.message }}</div>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { computed, onMounted, onBeforeUnmount } from 'vue';

const props = defineProps({
  type: {
    type: String,
    default: 'info',
    validator(value) {
      return ['primary', 'secondary', 'success', 'danger', 'warning', 'info', 'light', 'dark'].includes(value);
    }
  },
  message: {
    type: String,
    default: 'Alert Message'
  },
  duration: {
    type: Number,
    default: 5000
  }
});

const visible = ref(true);

const className = computed(() => {
  return `text-bg-${props.type}`;
});

onMounted(() => {
  resumeTimer();
});

onBeforeUnmount(() => {
  pauseTimer();
});

function close() {
  visible.value = false;
}

let timer = null;
let timerStartedAt = null;
let remainingDuration = props.duration;
let isHovered = false;
let isFocused = false;

function pauseTimer() {
  if (timer === null) return;

  clearTimeout(timer);
  remainingDuration = Math.max(0, remainingDuration - (Date.now() - timerStartedAt));
  timer = null;
  timerStartedAt = null;
}

function resumeTimer() {
  if (timer !== null || isHovered || isFocused || !visible.value) return;
  if (remainingDuration <= 0) {
    close();
    return;
  }

  timerStartedAt = Date.now();
  timer = setTimeout(() => {
    timer = null;
    timerStartedAt = null;
    remainingDuration = 0;
    close();
  }, remainingDuration);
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
  isFocused = true;
  pauseTimer();
}

function handleFocusOut(event) {
  isFocused = event.currentTarget.contains(event.relatedTarget);
  resumeTimer();
}
</script>
