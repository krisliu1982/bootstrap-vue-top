// modal-stack.js
const stack = [];

export default {
  push(id) {
    const index = stack.indexOf(id);
    if (index !== -1) stack.splice(index, 1);
    stack.push(id);
    return stack.length;
  },
  remove(id) {
    const index = stack.indexOf(id);
    if (index !== -1) stack.splice(index, 1);
    return stack.length;
  },
  isTop(id) {
    return stack.length > 0 && stack[stack.length - 1] === id;
  },
  size() {
    return stack.length;
  },
  clear() {
    stack.length = 0;
  }
};
