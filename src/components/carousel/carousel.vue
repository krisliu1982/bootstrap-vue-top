<template>
  <div
    :id="id"
    class="carousel slide"
    :class="props.carouselClass"
    tabindex="0"
    @keydown="handleKeydown"
    @mouseenter="handleMouseEnter"
    @mouseleave="handleMouseLeave"
    @touchstart.passive="handleTouchStart"
    @touchend.passive="handleTouchEnd"
    @touchcancel="handleTouchCancel"
  >
    <div v-if="props.indicator" class="carousel-indicators">
      <template v-for="(item, index) in props.items" :key="index">
        <button
          type="button"
          :data-bs-target="`#${id}`"
          :class="{ active: index === activeIndex }"
          :aria-current="index === activeIndex ? 'true' : undefined"
          :aria-label="item.title || `Slide ${index + 1}`"
          :aria-controls="id"
          @click="slideTo(index)"
        ></button>
      </template>
    </div>
    <div class="carousel-inner">
      <template v-for="(item, index) in props.items" :key="index">
        <div
          class="carousel-item"
          :class="itemClasses(index)"
          :aria-hidden="index !== activeIndex"
          @transitionend="handleTransitionEnd(index, $event)"
        >
          <img :src="item.image" class="d-block w-100" :alt="item.title ?? ''" />
          <div class="carousel-caption">
            <h5>{{ item.title }}</h5>
            <p>{{ item.description }}</p>
          </div>
        </div>
      </template>
    </div>
    <template v-if="props.control">
      <button class="carousel-control-prev" type="button" aria-label="Previous" @click="previous">
        <span class="carousel-control-prev-icon" aria-hidden="true"></span>
        <span class="visually-hidden">Previous</span>
      </button>
      <button class="carousel-control-next" type="button" aria-label="Next" @click="next">
        <span class="carousel-control-next-icon" aria-hidden="true"></span>
        <span class="visually-hidden">Next</span>
      </button>
    </template>
  </div>
</template>

<script setup>
import { nextTick, onBeforeUnmount, onMounted, ref, useId } from 'vue';

const props = defineProps({
  items: {
    type: Array,
    required: true
  },
  carouselClass: {
    type: String,
    default: null
  },
  interval: {
    type: Number,
    default: 5000
  },
  keyboard: {
    type: Boolean,
    default: true
  },
  pause: {
    type: [String, Boolean],
    default: 'hover'
  },
  ride: {
    type: [String, Boolean],
    default: false
  },
  touch: {
    type: Boolean,
    default: true
  },
  wrap: {
    type: Boolean,
    default: true
  },
  control: {
    type: Boolean,
    default: true
  },
  indicator: {
    type: Boolean,
    default: true
  }
});

const id = useId();

const activeIndex = ref(0);
const transition = ref(null);
const isHovered = ref(false);
let cycleTimer = null;
let transitionTimer = null;
let animationFrame = null;
let touchStartX = null;

function itemClasses(index) {
  const currentTransition = transition.value;
  if (!currentTransition) {
    return { active: index === activeIndex.value };
  }

  if (index === currentTransition.from) {
    return {
      active: true,
      'carousel-item-start': currentTransition.direction === 'next' && currentTransition.started,
      'carousel-item-end': currentTransition.direction === 'prev' && currentTransition.started
    };
  }

  if (index === currentTransition.to) {
    return {
      'carousel-item-next': currentTransition.direction === 'next',
      'carousel-item-prev': currentTransition.direction === 'prev',
      'carousel-item-start': currentTransition.direction === 'next' && currentTransition.started,
      'carousel-item-end': currentTransition.direction === 'prev' && currentTransition.started
    };
  }

  return {};
}

function clearCycle() {
  if (cycleTimer !== null) {
    clearTimeout(cycleTimer);
    cycleTimer = null;
  }
}

function clearTransition() {
  if (transitionTimer !== null) {
    clearTimeout(transitionTimer);
    transitionTimer = null;
  }
  if (animationFrame !== null) {
    cancelAnimationFrame(animationFrame);
    animationFrame = null;
  }
  transition.value = null;
}

function scheduleCycle() {
  clearCycle();
  if (
    props.ride !== 'carousel' ||
    props.interval <= 0 ||
    props.items.length < 2 ||
    (props.pause === 'hover' && isHovered.value)
  ) {
    return;
  }

  cycleTimer = setTimeout(() => {
    cycleTimer = null;
    if (typeof document !== 'undefined' && document.hidden) {
      scheduleCycle();
      return;
    }

    next();
    if (!transition.value) scheduleCycle();
  }, props.interval);
}

function finishTransition() {
  if (!transition.value) return;

  const nextIndex = transition.value.to;
  clearTransition();
  activeIndex.value = nextIndex;
  scheduleCycle();
}

function slideTo(index, direction = index > activeIndex.value ? 'next' : 'prev') {
  const count = props.items.length;
  if (transition.value || count < 2 || index === activeIndex.value) return;
  if (index < 0 || index >= count) return;

  transition.value = {
    from: activeIndex.value,
    to: index,
    direction,
    started: false
  };
  clearCycle();

  nextTick(() => {
    animationFrame = requestAnimationFrame(() => {
      animationFrame = null;
      if (transition.value) transition.value.started = true;
    });
  });
  transitionTimer = setTimeout(finishTransition, 700);
}

function next() {
  const count = props.items.length;
  if (count < 2 || transition.value) return;
  if (!props.wrap && activeIndex.value === count - 1) return;
  slideTo((activeIndex.value + 1) % count, 'next');
}

function previous() {
  const count = props.items.length;
  if (count < 2 || transition.value) return;
  if (!props.wrap && activeIndex.value === 0) return;
  slideTo((activeIndex.value - 1 + count) % count, 'prev');
}

function handleKeydown(event) {
  if (!props.keyboard) return;
  if (event.key === 'ArrowLeft') {
    event.preventDefault();
    previous();
  } else if (event.key === 'ArrowRight') {
    event.preventDefault();
    next();
  }
}

function handleMouseEnter() {
  isHovered.value = true;
  if (props.pause === 'hover') {
    clearCycle();
  }
}

function handleMouseLeave() {
  isHovered.value = false;
  scheduleCycle();
}

function handleTouchStart(event) {
  if (props.touch && event.touches.length) {
    touchStartX = event.touches[0].clientX;
  }
}

function handleTouchEnd(event) {
  if (!props.touch || touchStartX === null || !event.changedTouches.length) return;

  const distance = event.changedTouches[0].clientX - touchStartX;
  touchStartX = null;
  if (Math.abs(distance) < 40) return;
  distance > 0 ? previous() : next();
}

function handleTouchCancel() {
  touchStartX = null;
}

function handleTransitionEnd(index, event) {
  if (event.target === event.currentTarget && transition.value?.to === index) {
    finishTransition();
  }
}

onMounted(scheduleCycle);

onBeforeUnmount(() => {
  clearCycle();
  clearTransition();
});
</script>
