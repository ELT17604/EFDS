export const $ = selector => document.querySelector(selector);
export const $$ = selector => [...document.querySelectorAll(selector)];

export function read(key, fallback) {
  try { return localStorage.getItem(key) ?? fallback; }
  catch { return fallback; }
}

export function write(key, value) {
  try { localStorage.setItem(key, value); return true; }
  catch { return false; }
}

const locales = ['zh-CN', 'en', 'ja', 'sv'];
const modes = ['system', 'light', 'dark'];

function detectLanguage() {
  for (const tag of navigator.languages || [navigator.language]) {
    const language = tag.toLowerCase();
    if (language === 'zh' || /^zh-(cn|sg|hans)(-|$)/.test(language)) return 'zh-CN';
    const base = language.split('-')[0];
    if (base !== 'zh' && locales.includes(base)) return base;
  }
  return 'en';
}

const commonLabels = {
  en: ['Overview', 'Settings', 'Main navigation', 'Choose how this workspace looks and reads.', 'Copyright', 'Text tool', 'Components'],
  'zh-CN': ['概览', '设置', '主导航', '选择工作空间的外观和语言。', '版权', '文本工具', '组件'],
  ja: ['概要', '設定', 'メインナビゲーション', 'ワークスペースの外観と言語を設定します。', '著作権', 'テキストツール', 'コンポーネント'],
  sv: ['Översikt', 'Inställningar', 'Huvudnavigering', 'Välj arbetsytans utseende och språk.', 'Upphovsrätt', 'Textverktyg', 'Komponenter']
};
const commonKeys = ['overview', 'settings', 'navigation', 'preferencesIntro', 'copyright', 'workspace', 'components'];

const themeIcons = {
  moon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 15.1A8.4 8.4 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15.1Z"/></svg>',
  sun: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>'
};

export function init({prefix, translations, onLanguage, onTheme}) {
  const valid = (value, options) => options.includes(value) ? value : 'system';
  const key = preference => prefix === 'efds-gallery' ? `${prefix}-${preference}` : `${prefix}.${preference}`;
  let languagePreference = valid(read(key('language'), 'system'), ['system', ...locales]);
  let theme = valid(read(key('theme'), 'system'), modes);
  let language = languagePreference === 'system' ? detectLanguage() : languagePreference;
  const t = name => translations[language][name] ?? commonLabels[language][commonKeys.indexOf(name)] ?? translations.en[name] ?? name;
  const media = matchMedia('(prefers-color-scheme: dark)');
  const languages = $$('#topbar-language, #language-choice');
  const themeButton = $('#topbar-theme');
  const choices = $$('[data-theme-choice]');
  const sections = $$('[data-route]');
  const routeLinks = $$('[data-page]');
  const projectName = document.title;
  let route = getRoute();

  function getRoute() {
    const requested = location.hash.slice(1);
    return sections.find(section => section.dataset.route === requested)?.dataset.route ?? sections[0]?.dataset.route;
  }

  function syncThemeButton() {
    if (!themeButton) return;
    const label = `${t('theme')}: ${t(theme)}`;
    const resolved = document.documentElement.dataset.theme;
    themeButton.dataset.themeIcon = resolved;
    themeButton.innerHTML = resolved === 'dark' ? themeIcons.moon : themeIcons.sun;
    themeButton.title = label;
    themeButton.setAttribute('aria-label', label);
  }

  function applyTheme() {
    const resolved = theme === 'system' ? (media.matches ? 'dark' : 'light') : theme;
    document.documentElement.dataset.theme = resolved;
    $('meta[name="theme-color"]').content = getComputedStyle(document.documentElement).getPropertyValue('--canvas').trim();
    for (const button of choices) button.setAttribute('aria-pressed', String(button.dataset.themeChoice === theme));
    syncThemeButton();
    onTheme?.();
  }

  function setTheme(next) {
    theme = next;
    write(key('theme'), theme);
    applyTheme();
  }

  function syncRouteLabels() {
    if (route) document.title = `${t(route)} · ${projectName}`;
  }

  function applyLanguage() {
    language = languagePreference === 'system' ? detectLanguage() : languagePreference;
    document.documentElement.lang = language;
    for (const selector of languages) selector.value = languagePreference;
    for (const node of $$('[data-t]')) node.textContent = t(node.dataset.t);
    for (const node of $$('[data-label]')) {
      const label = t(node.dataset.label);
      node.setAttribute('aria-label', label);
      if (node.matches('button, a')) node.title = label;
    }
    for (const node of $$('[data-placeholder]')) node.placeholder = t(node.dataset.placeholder);
    syncThemeButton();
    syncRouteLabels();
    onLanguage?.();
  }

  function renderRoute(focus = false) {
    route = getRoute();
    for (const section of sections) section.hidden = section.dataset.route !== route;
    for (const link of routeLinks) {
      const selected = link.dataset.page === route;
      link.classList.toggle('is-active', selected);
      if (selected) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    }
    syncRouteLabels();
    if (focus) {
      const heading = sections.find(section => !section.hidden).querySelector('h1');
      heading.tabIndex = -1;
      window.scrollTo({top: 0, behavior: 'instant'});
      heading.focus({preventScroll: true});
    }
  }

  for (const selector of languages) selector.addEventListener('change', () => {
    languagePreference = selector.value;
    write(key('language'), languagePreference);
    applyLanguage();
  });
  for (const button of choices) button.addEventListener('click', () => setTheme(button.dataset.themeChoice));
  themeButton?.addEventListener('click', () => setTheme(modes[(modes.indexOf(theme) + 1) % modes.length]));
  media.addEventListener('change', () => { if (theme === 'system') applyTheme(); });
  window.addEventListener('languagechange', () => { if (languagePreference === 'system') applyLanguage(); });
  if (sections.length) window.addEventListener('hashchange', () => renderRoute(true));
  $('.skip').addEventListener('click', event => {
    event.preventDefault();
    $('#main').focus();
  });
  if (sections.length) renderRoute();
  applyTheme();
  return {t, applyLanguage, language: () => language};
}
