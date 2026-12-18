// Apply the saved preview preference before the page paints.
(() => {
  const key = 'intervene-demo-theme';
  const root = document.documentElement;
  const system = matchMedia('(prefers-color-scheme: dark)');
  let timer;
  function read() {
    try { return localStorage.getItem(key); } catch { return null; }
  }
  function apply(value, animate = false) {
    const choice = ['light', 'dark'].includes(value) ? value : 'system';
    const theme = choice === 'system' ? (system.matches ? 'dark' : 'light') : choice;
    if (animate && root.dataset.theme !== theme) {
      root.setAttribute('data-appearance-changing', '');
      clearTimeout(timer);
      timer = setTimeout(() => root.removeAttribute('data-appearance-changing'), 260);
    }
    root.dataset.theme = theme;
    root.dataset.appearance = choice;
    document.querySelectorAll('[data-appearance-option]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.appearanceOption === choice));
    });
    document.querySelectorAll('[data-appearance-current]').forEach(node => {
      node.textContent = (choice === 'system' ? 'System · ' : '') + theme[0].toUpperCase() + theme.slice(1);
    });
    document.querySelectorAll('[data-appearance-status]').forEach(node => {
      node.textContent = 'Appearance ' + choice;
    });
  }
  apply(read());
  document.addEventListener('DOMContentLoaded', () => apply(root.dataset.appearance));
  system.addEventListener('change', () => apply(root.dataset.appearance, true));
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) apply(read(), true);
  });
  window.addEventListener('pageshow', event => { if (event.persisted) apply(read()); });
  document.addEventListener('click', event => {
    const button = event.target.closest('[data-appearance-option]');
    if (button) {
      const value = button.dataset.appearanceOption;
      try {
        if (value === 'system') localStorage.removeItem(key);
        else localStorage.setItem(key, value);
      } catch { /* Selection applies to this page. */ }
      apply(value, true);
    }
    document.querySelectorAll('details[data-appearance][open]').forEach(panel => {
      if (!panel.contains(event.target)) panel.open = false;
    });
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    const panel = event.target.closest('details[data-appearance][open]');
    if (panel) {
      panel.open = false;
      panel.querySelector('summary').focus();
    }
  });
})();
