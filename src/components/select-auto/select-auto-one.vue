<template>
    <div ref="rootRef" class="input-group align-items-start">
        <div class="d-flex gap-2 flex-wrap align-items-center form-control" @focusin="focusinControl" @focusout="focusoutControl" @click="focusInput">
            <span v-if="data !== null"
                class="btn-group">
                <button type="button" class="btn btn-secondary border-0 py-0 px-1" :aria-label="data[props.attrLabel]">{{ data[props.attrLabel] }}</button>
                <button type="button" class="btn btn-secondary border-0 py-0 px-1" aria-label="Close" @click.stop="handleRemoveItem()">
                    <bi-x />
                </button>
            </span>
            <input ref="inputRef" v-model="keyword" type="text" class="border-0 flex-grow-1"
                style="min-width: 6rem;outline: none;" @keydown="onKeydown" :placeholder="props.placeholder"/>
                    <div ref="optionsRef" class="dropdown-menu" :class="{ 'show': open }" style="max-height: min(240px, 50vh); overflow-y: auto;">
        <div v-if="props.loading" class="spinner-border ms-3" role="status">
            <span class="visually-hidden">Loading...</span>
        </div>
        <template v-else>
            <button v-for="(item, index) in props.options" :key="item[props.attrKey]" type="button"
                class="dropdown-item" :class="{ 'active': highlight === index }"
                @click="handleClickOption(item)">
                <span :class="{'fw-bold' : isSelected(item)}">{{ item[props.attrLabel] }}</span>
            </button>
            <div v-if="props.options.length === 0" class="text-body-secondary px-3">无匹配项</div>
        </template>
    </div>
        </div>
    </div>

</template>

<script setup>
import { onMounted, onBeforeUnmount, ref, watch, nextTick } from 'vue'
import { createPopper } from '@popperjs/core';
import { debounce } from "es-toolkit";

const data = defineModel({ type: Object, default: null })

const props = defineProps({
    options: {
        type: Array,
        default: []
    },
    attrKey: {
        type: String,
        required: true
    },
    attrLabel: {
        type: String,
        required: true
    },
    placeholder: { type: String, default: 'Search...' },
    focus: { type: Boolean, default: false },
    loading: { type: Boolean, default: false },
    filterMethod: {
        type: Function,
        required: true
    }
});

const rootRef = ref(null)
const inputRef = ref(null)
const optionsRef = ref(null)

const keyword = ref('')
const open = ref(false);
const highlight = ref(-1)        // -1 表示无高亮

let _debounce = null
let popperInstance = null
onMounted(() => {
        _debounce = debounce(queryBykeyword, 500);


    popperInstance = createPopper(inputRef.value, optionsRef.value, {
        placement: 'auto-start',
    modifiers: [
        { name: 'offset', options: { offset: [0, 2] } },
        {
            name: 'flip',
            options: { fallbackPlacements: ['top-start', 'bottom-start'] }
        },
        {
            name: 'preventOverflow',
            options: { boundary: 'viewport', padding: 8, altAxis: true }
        }
    ]
    });

    if (props.focus) {
        inputRef.value.focus();
    }

    document.addEventListener('click', onDocClick);
})

onBeforeUnmount(() => {
        _debounce.cancel()
    popperInstance.destroy()
    document.removeEventListener('click', onDocClick);
})

watch(
    keyword,
    (val) => {
        if (val) {
            if (open.value === false) {
                open.value = true
                queryBykeyword()
                nextTick(() => {
                    popperInstance.update()
                });
            } else {
                _debounce()
            }
        } else {
            reset()
        }
    }
)

function queryBykeyword() {
    props.filterMethod(keyword.value)
}

function isSelected(_item) {
return data.value !== null && data.value[props.attrKey] === _item[props.attrKey]
}

function handleClickOption(_item) {
data.value = _item
inputRef.value.focus()
    reset()
}

function handleRemoveItem() {
data.value = null

    inputRef.value.focus()
    reset()
}

function focusInput(e) {
    if (e.target !== inputRef.value) {
        inputRef.value.focus();
    }
}

function focusinControl(e) {
    e.currentTarget.classList.add('select-auto-one-active');
}

function focusoutControl(e) {
    e.currentTarget.classList.remove('select-auto-one-active');
}

/* ---------- 键盘交互 ---------- */
function onKeydown(e) {
    const len = props.options.length;

    if (e.key === 'ArrowDown') {
        e.preventDefault();
        //highlight.value = highlight.value >= len - 1 ? 0 : highlight.value + 1; // 循环
        highlight.value = Math.min(highlight.value + 1, len - 1);
        nextTick(() => {
        scrollIntoOptionsView()
        })
    }

    if (e.key === 'ArrowUp') {
        e.preventDefault();
        //highlight.value = highlight.value <= 0 ? len - 1 : highlight.value - 1; // 循环
        highlight.value = Math.max(highlight.value - 1, 0);
        nextTick(() => {
        scrollIntoOptionsView()
        })
    }

    if (e.key === 'Enter' && props.options[highlight.value]) {
        e.preventDefault();
data.value = props.options[highlight.value]
    inputRef.value.focus()
    reset()        
    }

    if (e.key === 'Backspace' && !keyword.value && data.value !== null) {
    data.value = null
    }

    if (e.key === 'Escape') {
        reset()
    }
}

/* ---------- 点击外部关闭 ---------- */
function onDocClick(e) {
    if (!rootRef.value?.contains(e.target)) {
        reset()
    }
}

/* ---------- 重置 ---------- */
function reset() {
    keyword.value = ''
    open.value = false
    highlight.value = -1
}

function scrollIntoOptionsView() {
    const container = optionsRef.value
const el = container.querySelectorAll('.dropdown-item')[highlight.value]
if (el) {
  const top = el.offsetTop
  const bottom = top + el.offsetHeight
  if (top < container.scrollTop) {
    container.scrollTop = top
  } else if (bottom > container.scrollTop + container.clientHeight) {
    container.scrollTop = bottom - container.clientHeight
  }
}
}
</script>

<style lang="css">
.select-auto-one-active {
    outline: 0;
    box-shadow: var(--bs-focus-ring-x, 0) var(--bs-focus-ring-y, 0) var(--bs-focus-ring-blur, 0) var(--bs-focus-ring-width) var(--bs-focus-ring-color);
}
</style>