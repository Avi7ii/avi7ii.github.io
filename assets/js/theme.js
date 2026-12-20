// Theme toggle shared by every page. The initial theme is applied by a tiny
// inline script in <head> so the page never flashes the wrong colors.
(function() {
  const root = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const icon = themeToggle.querySelector('i');

  // Local file previews may have separate storage for each document.
  let storageFailed = false;
  function syncLinks() {
    let carryTheme = storageFailed || location.protocol === 'file:';
    try {
      const saved = localStorage.getItem('theme');
      carryTheme ||= saved !== null && saved !== root.dataset.theme;
    } catch { carryTheme = true; }
    for (const link of document.querySelectorAll('a[href*="index.html"]')) {
      const url = new URL(link.href);
      if (url.origin !== location.origin || !url.pathname.endsWith('/index.html')) continue;
      if (carryTheme) url.searchParams.set('theme', root.dataset.theme);
      else url.searchParams.delete('theme');
      link.href = url.href;
    }
  }

  function restoreTheme() {
    let saved;
    try { saved = localStorage.getItem('theme'); } catch { return; }
    if (saved === 'dark' || saved === 'light') setTheme(saved === 'dark');
  }
  window.addEventListener('pageshow', event => { if (event.persisted) restoreTheme(); });
  window.addEventListener('storage', event => { if (event.key === 'theme') restoreTheme(); });

  function setTheme(isDark) {
    root.setAttribute('data-theme', isDark ? 'dark' : 'light');
    icon.classList.toggle('fa-sun', isDark);
    icon.classList.toggle('fa-moon', !isDark);
    syncLinks();
  }

  setTheme(root.getAttribute('data-theme') === 'dark');

  themeToggle.addEventListener('click', () => {
    const isDark = root.getAttribute('data-theme') !== 'dark';
    try { localStorage.setItem('theme', isDark ? 'dark' : 'light'); } catch (e) { storageFailed = true; }
    setTheme(isDark);
  });

  // Listen for system theme changes if no saved preference
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    let saved = null;
    try { saved = localStorage.getItem('theme'); } catch (err) {}
    if (!saved) {
      setTheme(e.matches);
    }
  });
})();
