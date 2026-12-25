<template>
  <Transition name="bv-fadeIn" appear @after-leave="$emit('destroy')">
    <div
      v-show="visible"
      ref="elementRef"
      tabindex="-1"
      class="bv-alert-box d-flex justify-content-center align-items-start"
      role="alertdialog"
      aria-modal="true"
      :aria-labelledby="messageId"
    >
      <div class="shadow rounded bg-body p-3 col-10 col-sm-9 col-md-6 col-lg-4 col-xl-3" style="margin-top: 25vh">
        <div class="d-flex justify-content-center align-items-center">
          <div class="me-2">
            <BiExclamationCircle class="text-danger fs-5" />
          </div>
          <div :id="messageId" class="fw-bolder fs-5">{{ props.message }}</div>
        </div>
        <hr />
        <div class="text-center">
          <button ref="confirmBtnRef" type="button" class="btn btn-primary" @click="confirm">确定</button>
        </div>
      </div>
    </div>
  </Transition>
</template>

<script setup>
import { onMounted, onBeforeUnmount, ref, nextTick, useId } from 'vue';
import { createFocusTrap } from 'focus-trap';

const props = defineProps({
  message: {
    type: String,
    default: 'Alert Box'
  }
});


const elementRef = ref(null);
const confirmBtnRef = ref(null);
const messageId = useId();
const visible = ref(true);

let focusTrapInstance = null;

let savedOverflow = null;
let savedPaddingRight = null;
onMounted(() => {
  savedOverflow = document.body.style.overflow;
  savedPaddingRight = document.body.style.paddingRight;
  if (document.body.scrollHeight > window.innerHeight) {
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }
  }

  nextTick(() => {
    //焦点陷阱
    if (elementRef.value !== null) {
      focusTrapInstance = createFocusTrap(elementRef.value, {
        initialFocus: confirmBtnRef.value
      });
      focusTrapInstance.activate();
    }
  });
});

onBeforeUnmount(() => {
  document.body.style.overflow = savedOverflow;
  document.body.style.paddingRight = savedPaddingRight;

  //停止焦点陷阱
  if (focusTrapInstance !== null) {
    focusTrapInstance.deactivate();
        focusTrapInstance = null;
  }
});

function confirm() {
  visible.value = false;
}
</script>

<style lang="css">
.bv-alert-box {
  z-index: 1130;
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100%; 
  overflow: hidden;
  background-color: rgba(0, 0, 0, .5);
}
</style>
