(() => {
  const root = document.documentElement;
  const storageKey = 'luka-language';
  try {
    if (localStorage.getItem(storageKey) === 'zh-CN') root.lang = 'zh-CN';
  } catch {}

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

    applyLanguage(root.lang);
    languageToggle.hidden = false;
    languageToggle.addEventListener('click', () => {
      const language = root.lang === 'en' ? 'zh-CN' : 'en';
      applyLanguage(language);
      try { localStorage.setItem(storageKey, language); } catch {}
    });
  });
})();
