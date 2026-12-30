(() => {
  const languageButton = document.getElementById('language-toggle');
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.getElementById('primary-nav');
  let language = 'en';

  function setLanguage(nextLanguage) {
    language = nextLanguage;
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'fa' ? 'rtl' : 'ltr';
    document.body.dir = language === 'fa' ? 'rtl' : 'ltr';

    document.querySelectorAll('[data-en][data-fa]').forEach((element) => {
      const value = element.dataset[language];
      if (value !== undefined) element.textContent = value;
    });

    document.querySelectorAll('img[data-alt-en][data-alt-fa]').forEach((image) => {
      image.alt = image.dataset[language === 'fa' ? 'altFa' : 'altEn'];
    });

    languageButton.textContent = language === 'en' ? 'فارسی' : 'English';
    languageButton.setAttribute('aria-label', language === 'en' ? 'Switch language to Persian' : 'تغییر زبان به انگلیسی');
    document.title = language === 'en'
      ? 'Ali Ramazan Borujerdi | Geotechnical and Structural Engineering Researcher and Engineer'
      : 'علی رمضان بروجردی | پژوهشگر و مهندس ژئوتکنیک و مهندسی سازه';
    document.querySelector('meta[name="description"]').setAttribute('content', language === 'en'
      ? 'Professional and academic portfolio of Ali Ramazan Borujerdi, geotechnical and structural engineering researcher and engineer, featuring research, engineering projects, publications, peer review and professional experience.'
      : 'وب‌سایت علمی و حرفه‌ای علی رمضان بروجردی، پژوهشگر و مهندس ژئوتکنیک و مهندسی سازه؛ شامل پژوهش‌ها، پروژه‌های مهندسی، مقالات، داوری علمی و سوابق حرفه‌ای.');
  }

  languageButton.addEventListener('click', () => setLanguage(language === 'en' ? 'fa' : 'en'));
  menuButton.addEventListener('click', () => {
    const expanded = menuButton.getAttribute('aria-expanded') === 'true';
    menuButton.setAttribute('aria-expanded', String(!expanded));
    nav.classList.toggle('open', !expanded);
  });
  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  }));

  // Close expanded disclosure panels with Escape for keyboard users.
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      document.querySelectorAll('details[open]').forEach((panel) => panel.removeAttribute('open'));
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
    }
  });
})();
