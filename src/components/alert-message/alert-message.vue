<template>
  <Transition name="bv-fadeInDown" appear @after-leave="$emit('destroy')">
    <div v-show="visible" class="bv-alert-message" @mouseenter="clearTimer" @mouseleave="startTimer" role="status">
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
import { computed, onMounted, onBeforeUnmount, ref } from 'vue';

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
  startTimer();
});

onBeforeUnmount(() => {
  clearTimer();
});

function close() {
  visible.value = false;
}

let timer = null;
function clearTimer() {
  clearTimeout(timer);
}

function startTimer() {
  timer = setTimeout(() => {
    close();
  }, props.duration);
}
</script>

<style lang="css">
.bv-alert-message {
  z-index: 1130;
  position: fixed;
  width: fit-content;
  max-width: 75%;
  top: 1rem;
  left: 0;
  right: 0;
  margin: 0 auto;
}
</style>
