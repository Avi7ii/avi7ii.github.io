(() => {
  const root = document.documentElement;
  // Clear the old preference once for returning visitors.
  try { localStorage.removeItem('luka-language'); } catch {}

  document.addEventListener('DOMContentLoaded', () => {
    const languageToggle = document.getElementById('languageToggle');
    const localizedLabels = document.querySelectorAll('[data-label-en]');
    const titles = document.body.dataset;

    function applyLanguage(language) {
      const isChinese = language === 'zh-CN';
      root.lang = language;
      document.title = isChinese ? titles.titleZh : titles.titleEn;
      for (const element of localizedLabels) {
        const label = isChinese ? element.dataset.labelZh : element.dataset.labelEn;
        for (const attribute of ['aria-label', 'title', 'alt']) {
          if (element.hasAttribute(attribute)) element.setAttribute(attribute, label);
        }
      }
      document.dispatchEvent(new Event('localechange'));
    }

    applyLanguage('en');
    window.addEventListener('pageshow', event => {
      if (event.persisted && root.lang !== 'en') applyLanguage('en');
    });
    languageToggle.hidden = false;
    languageToggle.addEventListener('click', () => {
      applyLanguage(root.lang === 'en' ? 'zh-CN' : 'en');
    });
  });
})();
