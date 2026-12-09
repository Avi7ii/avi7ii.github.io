(() => {
  const sections = document.querySelectorAll('.section');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    }, {threshold: 0.1});
    sections.forEach((section) => observer.observe(section));
  } else {
    sections.forEach((section) => section.classList.add('visible'));
  }

  const emailPicker = document.querySelector('.email-picker');
  document.addEventListener('click', (event) => {
    if (emailPicker.open && !emailPicker.contains(event.target)) emailPicker.open = false;
  });
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || !emailPicker.open) return;
    emailPicker.open = false;
    emailPicker.querySelector('summary').focus();
  });

  const navLinks = Array.from(document.querySelectorAll('.side-nav a'));
  const navTargets = navLinks.map((link) => document.querySelector(link.hash));
  let scrollFrame;

  function updateActiveNav() {
    scrollFrame = undefined;
    const tops = navTargets.map((section) => section.getBoundingClientRect().top);
    let current = Math.max(0, tops.findLastIndex((top) => top <= 140));
    const atEnd = window.scrollY > 0 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    if (atEnd) {
      const targetIndex = navLinks.findIndex((link) => link.hash === window.location.hash);
      const targetTop = tops[targetIndex];
      current = targetTop >= 92 && targetTop < window.innerHeight ? targetIndex : navLinks.length - 1;
    }
    navLinks.forEach((link, index) => {
      const active = index === current;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  function queueNavUpdate() {
    scrollFrame ??= requestAnimationFrame(updateActiveNav);
  }

  window.addEventListener('scroll', queueNavUpdate, {passive: true});
  window.addEventListener('resize', queueNavUpdate);
  window.addEventListener('hashchange', queueNavUpdate);
  document.addEventListener('localechange', queueNavUpdate);
  updateActiveNav();

  document.querySelectorAll('.star-chip[data-repo]').forEach((chip) => {
    const key = 'stars:' + chip.dataset.repo;

    function show(value) {
      chip.querySelector('.star-num').textContent = value;
      chip.querySelector('.star-count').hidden = false;
    }

    let cached = null;
    try { cached = sessionStorage.getItem(key); } catch {}
    if (cached) {
      show(cached);
      return;
    }

    fetch('https://img.shields.io/github/stars/' + chip.dataset.repo + '.json')
      .then((response) => response.ok ? response.json() : Promise.reject())
      .then(({value}) => {
        if (!/^[\d.]+k?$/i.test(value)) return;
        show(value);
        try { sessionStorage.setItem(key, value); } catch {}
      })
      .catch(() => {});
  });
})();
