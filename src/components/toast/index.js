import { createVNode, render } from 'vue';
import Toast from './toast.vue';

let currentToast = null;

const toast = function (data) {
  if (currentToast !== null) {
    currentToast.destroy();
  }

  const container = document.createElement('div');
  document.body.appendChild(container);

  let destroyed = false;
  let instance = null;
  const destroy = () => {
    if (destroyed) return;
    destroyed = true;
    render(null, container);
    container.remove();
    if (currentToast === instance) {
      currentToast = null;
    }
  };
  instance = { destroy };
  currentToast = instance;

  const vnode = createVNode(Toast, {
    type: data.type,
    title: data.title,
    message: data.message,
    duration: data.duration,
    position: data.position,
    onDestroy: destroy
  });

  render(vnode, container);
};

export default toast;
