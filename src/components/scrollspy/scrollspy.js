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

    const setActive = (target) => {
      links.forEach(({ link }) => link.classList.remove('active'));
      if (!target) return;
      links
        .filter(({ target: t }) => t === target)
        .forEach(({ link }) => link.classList.add('active'));
    };

    const observer = new IntersectionObserver(
      (entries) => {
        // 本次回调里进入视口的元素，取最后一个相交的（唯一高亮）
        let active = null;
        entries.forEach((entry) => {
          if (entry.isIntersecting) active = entry.target;
        });
        if (active) setActive(active);
      },
      {
        root: isDocumentContainer ? null : container,
        rootMargin: '-50px 0px -50px',
        threshold: 0
      }
    );

    targets.forEach((target) => observer.observe(target));

    cleanups.set(el, () => {
      observer.disconnect();
    });
  },
  beforeUnmount(el) {
    cleanups.get(el)?.();
    cleanups.delete(el);
  }
};