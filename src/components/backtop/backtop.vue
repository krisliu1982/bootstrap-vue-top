<template>
  <Teleport to="body">
    <Transition name="bv-fadeIn">
      <a v-if="visible" href="#" role="button" class="bv-backtop" @click.prevent="handleClick" aria-label="返回顶部">
        <BiArrowUpCircleFill :class="backtopClass" aria-hidden="true" />
      </a>
    </Transition>
  </Teleport>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, computed } from 'vue';

const props = defineProps({
  color: {
    type: String,
    default: 'primary',
    validator(value) {
      return ['primary', 'secondary', 'success', 'danger', 'warning', 'info', 'light', 'dark'].includes(value);
    }
  },
  size: {
    type: String,
    default: 'md',
    validator(value) {
      return ['sm', 'md', 'lg'].includes(value);
    }
  }
});

const visible = ref(false);

const backtopClass = computed(() => {
  const classList = [`text-${props.color}`];
  if (props.size === 'md') {
    classList.push('display-4');
  } else if (props.size === 'sm') {
    classList.push('display-6');
  } else if (props.size === 'lg') {
    classList.push('display-2');
  }

  return classList;
});

onMounted(() => {
  handleScroll();
  window.addEventListener('scroll', handleScroll, { passive: true });
});

onBeforeUnmount(() => {
  window.removeEventListener('scroll', handleScroll);
  if (animationFrameId !== null) {
    cancelAnimationFrame(animationFrameId);
    animationFrameId = null;
  }
});

let ticking = false;
let animationFrameId = null;
function handleScroll() {
  if (ticking) return;
  ticking = true;
  animationFrameId = requestAnimationFrame(() => {
    visible.value = document.documentElement.scrollTop >= 200;
    ticking = false;
    animationFrameId = null;
  });
}

function handleClick() {
  document.documentElement.scrollTo({ top: 0 });
}
</script>

<style lang="css">
.bv-backtop {
  z-index: 1100;
  position: fixed;
  bottom: 2rem;
  right: 2rem;
}
</style>
