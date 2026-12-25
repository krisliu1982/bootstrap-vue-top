const modalStack = [];
let savedBodyState = null;

function lockBodyScroll() {
  const body = document.body;
  savedBodyState = {
    overflow: body.style.overflow,
    paddingRight: body.style.paddingRight,
    hadModalOpen: body.classList.contains('modal-open')
  };

  const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
  body.style.overflow = 'hidden';
  if (scrollbarWidth > 0) {
    const currentPadding = Number.parseFloat(window.getComputedStyle(body).paddingRight) || 0;
    body.style.paddingRight = `${currentPadding + scrollbarWidth}px`;
  }
  body.classList.add('modal-open');
}

function unlockBodyScroll() {
  if (!savedBodyState) return;

  const body = document.body;
  body.style.overflow = savedBodyState.overflow;
  body.style.paddingRight = savedBodyState.paddingRight;
  if (!savedBodyState.hadModalOpen) body.classList.remove('modal-open');
  savedBodyState = null;
}

function updateModalLayers() {
  modalStack.forEach((modal, index) => {
    modal.backdropZIndex.value = 1050 + index * 1;
    modal.modalZIndex.value = 1055 + index * 1;
  });
}

function handleDocumentKeydown(event) {
  if (event.key !== 'Escape') return;

  const topModal = getTopModal();
  if (topModal) {
    event.preventDefault();
    topModal.hide();
  }
}

export function getTopModal() {
  return modalStack[modalStack.length - 1] || null;
}

export function isTopModal(modal) {
  return getTopModal() === modal;
}

export function registerModal(modal) {
  if (modalStack.includes(modal)) return;

  if (modalStack.length === 0) {
    lockBodyScroll();
    document.addEventListener('keydown', handleDocumentKeydown);
  }
  modalStack.push(modal);
  updateModalLayers();
}

export function unregisterModal(modal) {
  const index = modalStack.indexOf(modal);
  if (index === -1) return false;

  const wasTopModal = index === modalStack.length - 1;
  modalStack.splice(index, 1);
  if (modalStack.length === 0) {
    document.removeEventListener('keydown', handleDocumentKeydown);
    unlockBodyScroll();
  }
  updateModalLayers();
  return wasTopModal;
}
