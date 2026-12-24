<template>
    <button ref="rootRef" :id="referenceId" :class="[props.triggerClass]" type="button" :disabled="props.disabled"
        :aria-haspopup="hasTrigger('click') || hasTrigger('focus') ? 'dialog' : undefined" :aria-expanded="isOpen" :aria-controls="popoverId"
        :aria-describedby="isOpen ? popoverId : undefined" @mouseenter="handleMouseEnter" @mouseleave="handleMouseLeave"
        @focusin="handleFocusIn" @focusout="handleFocusOut" @click="handleReferenceClick">
        <slot>Show popover</slot>
    </button>
    <Teleport to="body">
        <div v-if="isOpen" :id="popoverId" ref="floatingRef" class="popover bs-popover-auto"
            :data-popper-placement="currentPlacement" :style="[positionStyle, { maxWidth: props.maxWidth }]"
            role="dialog" :aria-labelledby="props.title || $slots.title ? titleId : undefined"
            :aria-label="props.title || $slots.title ? undefined : props.ariaLabel">
            <div ref="arrowRef" class="popover-arrow" :style="arrowStyle"></div>
            <h3 v-if="props.title || $slots.title" :id="titleId" class="popover-header">
                <slot name="title">{{ props.title }}</slot>
            </h3>
            <div class="popover-body">
                <slot name="content">{{ props.content }}</slot>
            </div>
        </div>
    </Teleport>
</template>

<script setup>
import { arrow, autoUpdate, computePosition, flip, offset, shift } from '@floating-ui/dom';
import { nextTick, onBeforeUnmount, ref, useId, watch } from 'vue';

const isOpen = ref(false);
const props = defineProps({
    title: {
        type: String,
        default: ''
    },
    content: {
        type: String,
        default: ''
    },
    ariaLabel: {
        type: String,
        default: 'Popover'
    },
    triggerClass: {
        type: String,
        default: 'btn btn-secondary'
    },
    trigger: {
        type: String,
        default: 'click',
        validator(value) {
            return value.split(/\s+/).every((trigger) => ['click', 'hover', 'focus'].includes(trigger));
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
        type: String,
        default: ''
    },
    disabled: {
        type: Boolean,
        default: false
    }
});

const rootRef = ref(null);
const floatingRef = ref(null);
const arrowRef = ref(null);
const referenceId = `bv-popover-reference-${useId()}`;
const popoverId = `bv-popover-${useId()}`;
const titleId = `${popoverId}-title`;
const currentPlacement = ref(props.placement);
const positionStyle = ref({
    position: 'fixed',
    left: '0px',
    top: '0px',
    visibility: 'hidden'
});
const arrowStyle = ref({ position: 'absolute' });

let cleanupAutoUpdate = null;
let positionRequest = 0;
let hoverTimeout = null;
let suppressFocusOpen = false;

watch(
    isOpen,
    async (open) => {
        positionRequest += 1;
        if (!open) {
            removeDocumentListeners();
            stopAutoUpdate();
            clearHoverTimeout();
            positionStyle.value = { ...positionStyle.value, visibility: 'hidden' };
            return;
        }

        positionStyle.value = {
            position: 'fixed',
            left: '0px',
            top: '0px',
            visibility: 'hidden'
        };
        addDocumentListeners();
        await nextTick();

        if (!isOpen.value || rootRef.value === null || floatingRef.value === null || arrowRef.value === null) return;
        stopAutoUpdate();
        cleanupAutoUpdate = autoUpdate(rootRef.value, floatingRef.value, updatePosition);
    },
    { flush: 'post', immediate: true }
);

function hasTrigger(trigger) {
    return props.trigger.split(/\s+/).includes(trigger);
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

function handleReferenceClick(event) {
    if (hasTrigger('click')) toggle();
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
        const focusRemainsInside = hasTrigger('focus') && isInsidePopover(document.activeElement);
        if (!focusRemainsInside) hide();
    }, 100);
}

function handleFocusIn() {
    if (hasTrigger('focus') && !suppressFocusOpen) show();
}

function handleFocusOut(event) {
    if (hasTrigger('focus') && !isInsidePopover(event.relatedTarget)) hide();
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
    if (!isInsidePopover(event.target)) hide();
}

function handleDocumentFocusIn(event) {
    if (!isInsidePopover(event.target)) hide();
}

function isInsidePopover(target) {
    return (
        (rootRef.value !== null && rootRef.value.contains(target)) ||
        (floatingRef.value !== null && floatingRef.value.contains(target))
    );
}

function handleDocumentKeydown(event) {
    if (event.key === 'Escape' && isOpen.value) {
        event.preventDefault();
        hide();
        suppressFocusOpen = true;
        rootRef.value.focus();
        nextTick(() => {
            suppressFocusOpen = false;
        });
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
        strategy: 'fixed',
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
            console.error('[BvPopover] Failed to position the popover.', error);
        });
}

onBeforeUnmount(() => {
    removeDocumentListeners();
    stopAutoUpdate();
    clearHoverTimeout();
    positionRequest += 1;
});

defineExpose({ show, hide, toggle });
</script>
