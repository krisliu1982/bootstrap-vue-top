const triggers = new WeakMap();
const targets = new WeakMap();

function parseTime(value) {
  const duration = parseFloat(value) || 0;
  return value.trim().endsWith('ms') ? duration : duration * 1000;
}

function getTransitionDuration(el) {
  const style = window.getComputedStyle(el);
  const durations = style.transitionDuration.split(',').map(parseTime);
  const delays = style.transitionDelay.split(',').map(parseTime);
  return Math.max(0, ...durations.map((duration, index) => duration + delays[index % delays.length]));
}

function getTarget(id) {
  return typeof id === 'string' ? document.getElementById(id) : null;
}

function createController(target) {
  let expanded = target.classList.contains('show');
  let timer = null;
  const elements = new Set();

  const updateTriggers = () => {
    for (const el of elements) {
      el.classList.toggle('collapsed', !expanded);
      el.setAttribute('aria-expanded', String(expanded));
    }
  };

  const clearTimer = () => {
    clearTimeout(timer);
    timer = null;
  };

  const complete = (nextExpanded) => {
    clearTimer();
    expanded = nextExpanded;
    target.classList.remove('collapsing');
    target.style.height = '';
    target.classList.add('collapse');
    target.classList.toggle('show', expanded);
    updateTriggers();
  };

  const onTransitionEnd = (event) => {
    if (event.target === target && event.propertyName === 'height') {
      complete(expanded);
    }
  };

  const toggle = () => {
    if (target.classList.contains('collapsing')) return;

    const isExpanded = target.classList.contains('show');
    const height = isExpanded ? target.getBoundingClientRect().height : 0;

    if (isExpanded) {
      target.style.height = `${height}px`;
      void target.offsetHeight;
    }

    target.classList.add('collapsing');
    target.classList.remove('collapse', 'show');
    target.style.height = `${height}px`;
    void target.offsetHeight;
    target.style.height = isExpanded ? '0px' : `${target.scrollHeight}px`;

    expanded = !isExpanded;
    updateTriggers();

    const duration = getTransitionDuration(target);
    if (duration === 0) {
      complete(expanded);
    } else {
      timer = setTimeout(() => complete(expanded), duration + 50);
    }
  };

  target.addEventListener('transitionend', onTransitionEnd);
  if (!target.classList.contains('collapsing')) target.classList.add('collapse');

  const controller = {
    attach(el) {
      elements.add(el);
      el.classList.toggle('collapsed', !expanded);
      el.setAttribute('aria-expanded', String(expanded));
    },
    detach(el) {
      elements.delete(el);
      if (elements.size > 0) return;
      clearTimer();
      target.removeEventListener('transitionend', onTransitionEnd);
      if (target.classList.contains('collapsing')) complete(expanded);
      targets.delete(target);
    },
    toggle
  };

  targets.set(target, controller);
  return controller;
}

function bind(el, binding) {
  const target = getTarget(binding.value);
  if (!target) return;

  const controller = targets.get(target) || createController(target);
  controller.attach(el);

  const onClick = (event) => {
    if (event.target.tagName === 'A') event.preventDefault();
    controller.toggle();
  };

  el.addEventListener('click', onClick);
  triggers.set(el, {
    destroy() {
      el.removeEventListener('click', onClick);
      controller.detach(el);
      triggers.delete(el);
    }
  });
}

export default {
  mounted(el, binding) {
    bind(el, binding);
  },
  beforeUnmount(el) {
    triggers.get(el)?.destroy();
  }
};
