/* Cat Linux window management and accessibility helpers. */
const SELECTOR = '#windows .window';

export function refreshWindowAccessibility(root = document) {
  root.querySelectorAll(SELECTOR).forEach((win) => {
    const title = win.querySelector('.wtitle')?.textContent?.trim() || 'Application window';
    win.setAttribute('role', 'dialog');
    win.setAttribute('aria-label', title);
    win.setAttribute('aria-hidden', win.style.display === 'none' ? 'true' : 'false');
    const close = win.querySelector('[data-act="close"]');
    if (close) close.setAttribute('aria-label', 'Close ' + title);
    const minimize = win.querySelector('[data-act="min"]');
    if (minimize) minimize.setAttribute('aria-label', 'Minimize ' + title);
    const maximize = win.querySelector('[data-act="max"]');
    if (maximize) maximize.setAttribute('aria-label', 'Maximize ' + title);
  });
}

export function installWindowObserver() {
  const host = document.querySelector('#windows');
  if (!host || host.dataset.catObserver === 'installed') return null;
  host.dataset.catObserver = 'installed';
  const observer = new MutationObserver(() => refreshWindowAccessibility(host));
  observer.observe(host, { childList: true, subtree: true, attributes: true, attributeFilter: ['style', 'class'] });
  refreshWindowAccessibility(host);
  return observer;
}

export function initWindowManager() {
  return installWindowObserver();
}
