const cleanups = new WeakMap();

function getTarget(link) {
  const href = link.getAttribute('href');
  if (!href) return null;

  let url;
  try {
    url = new URL(href, window.location.href);
  } catch {
    return null;
  }
  if (
    url.origin !== window.location.origin ||
    url.pathname !== window.location.pathname ||
    url.search !== window.location.search ||
    !url.hash
  ) {
    return null;
  }

  let id;
  try {
    id = decodeURIComponent(url.hash.slice(1));
  } catch {
    return null;
  }

  return document.getElementById(id);
}

export default {
  mounted(el, binding) {
    const container = binding.value ? document.getElementById(binding.value) : document.body;
    if (!container) return;

    const links = Array.from(el.querySelectorAll('a[href]'))
      .map((link) => ({ link, target: getTarget(link) }))
      .filter(({ target }) => target);
    if (!links.length) return;

    const isDocumentContainer = container === document.body || container === document.documentElement;
    const scrollTarget = isDocumentContainer ? window : container;
    let frameId = null;

    const updateActiveLink = () => {
      frameId = null;
      const scrollTop = isDocumentContainer
        ? window.scrollY || document.documentElement.scrollTop
        : container.scrollTop;
      const viewportHeight = isDocumentContainer ? document.documentElement.clientHeight : container.clientHeight;
      const scrollHeight = isDocumentContainer
        ? Math.max(document.documentElement.scrollHeight, document.body.scrollHeight)
        : container.scrollHeight;
      const containerTop = isDocumentContainer ? 0 : container.getBoundingClientRect().top;
      const targets = links
        .filter(({ target }) => target.getClientRects().length && getComputedStyle(target).visibility !== 'hidden')
        .map(({ link, target }) => ({
          link,
          target,
          top: target.getBoundingClientRect().top - containerTop + scrollTop
        }))
        .sort((first, second) => first.top - second.top);

      links.forEach(({ link }) => link.classList.remove('active'));
      if (!targets.length) return;

      let activeTarget = null;
      if (scrollTop + viewportHeight >= scrollHeight - 1) {
        activeTarget = targets[targets.length - 1];
      } else {
        targets.forEach((target) => {
          if (target.top <= scrollTop + 10) activeTarget = target;
        });
        if (!activeTarget && scrollTop <= 10) activeTarget = targets[0];
      }

      if (activeTarget) {
        links
          .filter(({ target }) => target === activeTarget.target)
          .forEach(({ link }) => link.classList.add('active'));
      }
    };

    const scheduleUpdate = () => {
      if (frameId === null) frameId = requestAnimationFrame(updateActiveLink);
    };

    scrollTarget.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    updateActiveLink();

    cleanups.set(el, () => {
      scrollTarget.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      if (frameId !== null) cancelAnimationFrame(frameId);
    });
  },
  beforeUnmount(el) {
    cleanups.get(el)?.();
    cleanups.delete(el);
  }
};
