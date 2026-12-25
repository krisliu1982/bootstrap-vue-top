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
    const targets = [...new Set(links.map(({ target }) => target))];
    let observer;

    const updateActiveLink = () => {
      const scrollTop = isDocumentContainer
        ? window.scrollY || document.documentElement.scrollTop
        : container.scrollTop;
      const viewportHeight = isDocumentContainer ? document.documentElement.clientHeight : container.clientHeight;
      const scrollHeight = isDocumentContainer
        ? Math.max(document.documentElement.scrollHeight, document.body.scrollHeight)
        : container.scrollHeight;
      const containerTop = isDocumentContainer ? 0 : container.getBoundingClientRect().top + container.clientTop;
      const visibleTargets = targets
        .filter((target) => target.getClientRects().length && getComputedStyle(target).visibility !== 'hidden')
        .map((target) => ({
          target,
          top: target.getBoundingClientRect().top - containerTop + scrollTop
        }))
        .sort((first, second) => first.top - second.top);

      links.forEach(({ link }) => link.classList.remove('active'));
      if (!visibleTargets.length) return;

      let activeTarget = null;
      if (scrollTop + viewportHeight >= scrollHeight - 1) {
        activeTarget = visibleTargets[visibleTargets.length - 1];
      } else {
        visibleTargets.forEach((target) => {
          if (target.top <= scrollTop + 10) activeTarget = target;
        });
        if (!activeTarget && scrollTop <= 10) activeTarget = visibleTargets[0];
      }

      if (activeTarget) {
        links
          .filter(({ target }) => target === activeTarget.target)
          .forEach(({ link }) => link.classList.add('active'));
      }
    };

    const createObserver = () => {
      observer?.disconnect();
      const rootHeight = isDocumentContainer ? document.documentElement.clientHeight : container.clientHeight;
      const lineOffset = Math.min(10, Math.max(0, rootHeight - 1));
      const bottomMargin = Math.max(0, rootHeight - lineOffset - 1);
      observer = new IntersectionObserver(updateActiveLink, {
        root: isDocumentContainer ? null : container,
        rootMargin: `-${lineOffset}px 0px -${bottomMargin}px 0px`
      });
      targets.forEach((target) => observer.observe(target));
      updateActiveLink();
    };

    createObserver();
    window.addEventListener('resize', createObserver);

    cleanups.set(el, () => {
      observer.disconnect();
      window.removeEventListener('resize', createObserver);
    });
  },
  beforeUnmount(el) {
    cleanups.get(el)?.();
    cleanups.delete(el);
  }
};
