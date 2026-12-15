<template>
    <div ref="rootRef" class="input-group align-items-start">
        <div class="d-flex gap-2 flex-wrap align-items-center form-control" @click="focusInput">
            <span v-for="item in data" :key="item[props.attrKey]"
                class="badge text-bg-primary d-flex align-items-center gap-1">{{ item[props.attrLabel] }}
                <button type="button" class="btn-close btn-close-white btn-sm" @click.stop="handleRemoveItem(item)">
                    <bi-x-lg />
                </button>
            </span>
            <input ref="inputRef" v-model="keyword" type="text" class="border-0 flex-grow-1"
                style="min-width: 6rem;outline: none;" @keydown="onKeydown" />
        </div>
    </div>
    <div ref="optionsRef" v-show="open" class="dropdown-menu" style="max-height: 240px; overflow-y: auto;">
        <button v-for="(item, index) in props.options" :key="item[props.attrKey]" type="button"
            class="dropdown-item d-flex justify-content-between" :class="{ 'active': highlight === index }"
            @click="handleClickOption(item)">
            <span>{{ item[props.attrLabel] }}</span>
            <bi-check-lg v-if="data.some(_item => _item[props.attrKey] === item[props.attrKey])" />
        </button>
        <div v-if="props.options.length === 0" class="text-body-secondary px-3">无匹配项</div>
    </div>
</template>

<script setup>
import { onMounted, onBeforeUnmount, ref, watch } from 'vue'
import { createPopper } from '@popperjs/core';
import { debounce } from "es-toolkit";

const data = defineModel({ type: Array, default: [] })

const props = defineProps({
    options: {
        type: Array,
        default: []
    },
    multiple: {
        type: Boolean,
        default: false
    },
    attrKey: {
        type: String,
        required: true
    },
    attrLabel: {
        type: String,
        required: true
    },
    placeholder: { type: String, default: '搜索...' },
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

let popperInstance = null
onMounted(() => {
    popperInstance = createPopper(inputRef.value, optionsRef.value, {
        placement: 'bottom-start',
        modifiers: [
            {
                name: 'offset',
                options: { offset: [0, 8] }, // 偏移量 [x, y]
            }, {
                name: 'flip',
                options: {
                    fallbackPlacements: ['bottom-start', 'top--start']
                }
            },
            {
                name: 'preventOverflow',
                options: {
                    boundary: 'viewport', // 以视口为边界，也可传 DOM 元素
                    padding: 8
                }
            },
        ],
    });

    if (props.focus) {
        inputRef.value.focus();
    }

    document.addEventListener('click', onDocClick);
})

onBeforeUnmount(() => {
    popperInstance.destroy()
})

const _debounce = debounce(queryBykeyword, 500);

watch(
    keyword,
    (val) => {
        if (val) {
            open.value = true
            _debounce()
        } else {
            reset()
        }
    }
)


function queryBykeyword() {
    props.filterMethod(keyword.value)
}

function handleClickOption(_item) {
    const index = data.value.findIndex((item) => item[props.attrKey] == _item[props.attrKey])
    if (index > -1) {
        data.value.splice(index, 1);
    } else {
        data.value.push(_item);
    }

    reset()

}

function handleRemoveItem(_item) {
    const index = data.value.findIndex((item) => item[props.attrKey] == _item[props.attrKey])
    if (index != -1) {
        data.value.splice(index, 1)
    }
}

function focusInput(e) {
    if (e.target !== inputRef.value) {
        inputRef.value.focus();
    }
}

/* ---------- 键盘交互 ---------- */
function onKeydown(e) {
    const len = props.options.length;

    if (e.key === 'ArrowDown') {
        e.preventDefault();
        highlight.value = highlight.value >= len - 1 ? 0 : highlight.value + 1; // 循环
        // 不循环则：highlight.value = Math.min(highlight.value + 1, len - 1);
    }

    if (e.key === 'ArrowUp') {
        e.preventDefault();
        highlight.value = highlight.value <= 0 ? len - 1 : highlight.value - 1; // 循环
        // 不循环则：highlight.value = Math.max(highlight.value - 1, 0);
    }

    if (e.key === 'Enter' && props.options[highlight.value]) {
        e.preventDefault();
        const exist = data.value.some(item => item[props.attrKey] == props.options[highlight.value][props.attrKey])
        if (!exist) {
            data.value.push(props.options[highlight.value])
        }

        reset()
    }

    if (e.key === 'Backspace' && !keyword.value && data.value.length) {
        if (!keyword.value && data.value.length > 0) {
            data.value.pop();
        }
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


function reset() {
    keyword.value = ''
    open.value = false
    highlight.value = -1
}
</script>