'use strict';

const translations = {
  'zh-CN': {
    skipToContent:'跳到主要内容', mainNavigation:'主导航', mobileNavigation:'移动端主导航', profileMenu:'个人菜单', close:'关闭', clientPlaceholder:'例如：Northline', workspace:'工作空间', overview:'概览', projects:'项目', activity:'动态', settings:'设置', smallNoteTitle:'留一点空间', smallNoteText:'好想法需要时间生长。', studioLead:'工作室负责人', language:'语言', searchPlaceholder:'搜索项目…',
    overviewTitle:'工作，正按节奏推进。', overviewIntro:'今天先从重要的事情开始。', today:'今天', newProject:'创建项目', newProjectEyebrow:'新建工作', createProject:'创建项目', cancel:'取消', projectName:'项目名称', projectNamePlaceholder:'例如：品牌视觉更新', client:'客户 / 团队', dueDate:'截止日期', status:'状态', inProgress:'进行中', inReview:'待确认', planned:'计划中',
    delivered:'本周交付', activeProjects:'进行中的项目', awaitingReview:'等待确认', thisWeek:'较上周', sampleData:'示例数据', sampleDataset:'以下图表使用虚构的演示数据', deliveryRhythm:'交付节奏', lastSevenDays:'最近 7 天', deliveryCount:'交付件数', activeWork:'正在推进', viewAll:'查看全部', due:'截止', recentActivity:'最近动态',
    projectsTitle:'项目', projectsIntro:'把想法整理成下一步行动。', allProjects:'全部', searchResults:'搜索结果', projectColumn:'项目', clientColumn:'客户 / 团队', dueColumn:'截止日期', statusColumn:'状态', noResults:'没有找到匹配的项目', noResultsHint:'试试其他关键词，或调整状态筛选。',
    activityTitle:'动态记录', activityIntro:'工作室最近发生的事。', todayLabel:'今天', yesterdayLabel:'昨天', earlierLabel:'更早',
    settingsTitle:'偏好设置', settingsIntro:'让工作空间按你的习惯运行。', appearance:'外观', appearanceDesc:'选择界面使用的颜色主题。', system:'跟随系统', light:'浅色', dark:'深色', languageTitle:'显示语言', languageDesc:'更改界面语言，不会清除当前页面状态。', about:'关于 Morrow Studio', aboutDesc:'一个用于演示 ELT 全局 UI 规范的虚构工作空间。', version:'版本', framework:'设计框架', copyright:'版权', tagline:'Wings Within.',
    createdToast:'项目已创建。', projectRequired:'请填写项目名称、客户和截止日期。', notificationTitle:'通知', notificationText:'目前没有需要处理的新通知。', noProjects:'还没有项目', createFirst:'创建第一个项目',
    statusProgress:'进行中', statusReview:'待确认', statusPlanned:'计划中', statusDone:'已完成',
    p1:'品牌识别更新', p1client:'Northline Coffee', p2:'春季产品摄影', p2client:'Atelier Form', p3:'年度刊物设计', p3client:'Morrow Journal', p4:'零售空间导视', p4client:'Common Ground', p5:'网站内容整理', p5client:'Fieldwork', p6:'包装系统探索', p6client:'Nami Objects',
    a1:'更新了品牌方向板', a2:'提交了第一轮摄影选片', a3:'确认了刊物版式', a4:'新增了项目时间表', a5:'整理了网站内容结构', a6:'完成了包装材质测试',
    person1:'Alex Lin', person2:'Mia Chen', person3:'Noah Park', person4:'Iris Wu', person5:'Sam Lee',
    timeNow:'刚刚', time1:'1 小时前', time2:'3 小时前', time3:'昨天 16:40', time4:'昨天 11:20', time5:'周一',
    dayMon:'周一', dayTue:'周二', dayWed:'周三', dayThu:'周四', dayFri:'周五', daySat:'周六', daySun:'周日',
    searchProject:'搜索项目…', addProject:'新建项目', emptySearch:'没有匹配的项目。',
  },
  en: {
    skipToContent:'Skip to main content', mainNavigation:'Main navigation', mobileNavigation:'Mobile navigation', profileMenu:'Profile menu', close:'Close', clientPlaceholder:'e.g. Northline', workspace:'Workspace', overview:'Overview', projects:'Projects', activity:'Activity', settings:'Settings', smallNoteTitle:'Leave some room', smallNoteText:'Good ideas need time to grow.', studioLead:'Studio lead', language:'Language', searchPlaceholder:'Search projects…',
    overviewTitle:'Work is finding its rhythm.', overviewIntro:'Start with what matters today.', today:'Today', newProject:'New project', newProjectEyebrow:'Make room for what’s next', createProject:'Create project', cancel:'Cancel', projectName:'Project name', projectNamePlaceholder:'e.g. Brand identity refresh', client:'Client / team', dueDate:'Due date', status:'Status', inProgress:'In progress', inReview:'In review', planned:'Planned',
    delivered:'Delivered this week', activeProjects:'Active projects', awaitingReview:'Awaiting review', thisWeek:'vs. last week', sampleData:'Demo data', sampleDataset:'Illustrative data shown for this demo', deliveryRhythm:'Delivery rhythm', lastSevenDays:'Last 7 days', deliveryCount:'Deliverables', activeWork:'In motion', viewAll:'View all', due:'Due', recentActivity:'Recent activity',
    projectsTitle:'Projects', projectsIntro:'Turn ideas into clear next steps.', allProjects:'All', searchResults:'Search results', projectColumn:'Project', clientColumn:'Client / team', dueColumn:'Due date', statusColumn:'Status', noResults:'No projects found', noResultsHint:'Try another keyword or change the status filter.',
    activityTitle:'Activity', activityIntro:'A quiet record of what’s moving in the studio.', todayLabel:'Today', yesterdayLabel:'Yesterday', earlierLabel:'Earlier',
    settingsTitle:'Preferences', settingsIntro:'Set up your workspace to feel right.', appearance:'Appearance', appearanceDesc:'Choose the color theme for this workspace.', system:'System', light:'Light', dark:'Dark', languageTitle:'Display language', languageDesc:'Change the interface language without losing your place.', about:'About Morrow Studio', aboutDesc:'A fictional workspace demonstrating the ELT global UI system.', version:'Version', framework:'Design framework', copyright:'Copyright', tagline:'Wings Within.',
    createdToast:'Project created.', projectRequired:'Add a project name, client and due date.', notificationTitle:'Notifications', notificationText:'You’re all caught up. Nothing new needs your attention.', noProjects:'No projects yet', createFirst:'Create your first project',
    statusProgress:'In progress', statusReview:'In review', statusPlanned:'Planned', statusDone:'Done',
    p1:'Brand identity refresh', p1client:'Northline Coffee', p2:'Spring product shoot', p2client:'Atelier Form', p3:'Annual journal design', p3client:'Morrow Journal', p4:'Retail wayfinding', p4client:'Common Ground', p5:'Website content audit', p5client:'Fieldwork', p6:'Packaging system study', p6client:'Nami Objects',
    a1:'updated the brand direction board', a2:'shared the first photography selects', a3:'approved the journal layout', a4:'added a project timeline', a5:'mapped the website content structure', a6:'completed the packaging material test',
    person1:'Alex Lin', person2:'Mia Chen', person3:'Noah Park', person4:'Iris Wu', person5:'Sam Lee',
    timeNow:'Just now', time1:'1 hour ago', time2:'3 hours ago', time3:'Yesterday, 4:40 PM', time4:'Yesterday, 11:20 AM', time5:'Monday',
    dayMon:'Mon', dayTue:'Tue', dayWed:'Wed', dayThu:'Thu', dayFri:'Fri', daySat:'Sat', daySun:'Sun',
    searchProject:'Search projects…', addProject:'New project', emptySearch:'No matching projects.',
  },
  ja: {
    skipToContent:'メインコンテンツへ移動', mainNavigation:'メインナビゲーション', mobileNavigation:'モバイルナビゲーション', profileMenu:'プロフィールメニュー', close:'閉じる', clientPlaceholder:'例：Northline', workspace:'ワークスペース', overview:'概要', projects:'プロジェクト', activity:'アクティビティ', settings:'設定', smallNoteTitle:'余白を大切に', smallNoteText:'良いアイデアには育つ時間が必要です。', studioLead:'スタジオ責任者', language:'言語', searchPlaceholder:'プロジェクトを検索…',
    overviewTitle:'仕事のリズムが整っています。', overviewIntro:'今日は大切なことから始めましょう。', today:'今日', newProject:'新規プロジェクト', newProjectEyebrow:'次の仕事をはじめる', createProject:'作成する', cancel:'キャンセル', projectName:'プロジェクト名', projectNamePlaceholder:'例：ブランドアイデンティティ刷新', client:'クライアント / チーム', dueDate:'期限', status:'ステータス', inProgress:'進行中', inReview:'確認待ち', planned:'予定',
    delivered:'今週の納品', activeProjects:'進行中のプロジェクト', awaitingReview:'確認待ち', thisWeek:'先週比', sampleData:'デモデータ', sampleDataset:'このデモ用のサンプルデータです', deliveryRhythm:'納品のリズム', lastSevenDays:'過去7日間', deliveryCount:'納品数', activeWork:'進行中', viewAll:'すべて見る', due:'期限', recentActivity:'最近のアクティビティ',
    projectsTitle:'プロジェクト', projectsIntro:'アイデアを次のアクションにつなげます。', allProjects:'すべて', searchResults:'検索結果', projectColumn:'プロジェクト', clientColumn:'クライアント / チーム', dueColumn:'期限', statusColumn:'ステータス', noResults:'プロジェクトが見つかりません', noResultsHint:'別のキーワードを試すか、ステータスを変更してください。',
    activityTitle:'アクティビティ', activityIntro:'スタジオで最近行われたこと。', todayLabel:'今日', yesterdayLabel:'昨日', earlierLabel:'それ以前',
    settingsTitle:'設定', settingsIntro:'使いやすいワークスペースに整えましょう。', appearance:'外観', appearanceDesc:'ワークスペースのテーマを選択します。', system:'システム', light:'ライト', dark:'ダーク', languageTitle:'表示言語', languageDesc:'現在のページを保ったまま言語を変更できます。', about:'Morrow Studio について', aboutDesc:'ELT グローバル UI システムを紹介する架空のワークスペースです。', version:'バージョン', framework:'デザインフレームワーク', copyright:'著作権', tagline:'Wings Within.',
    createdToast:'プロジェクトを作成しました。', projectRequired:'プロジェクト名、クライアント、期限を入力してください。', notificationTitle:'通知', notificationText:'新しい通知はありません。', noProjects:'プロジェクトはまだありません', createFirst:'最初のプロジェクトを作成',
    statusProgress:'進行中', statusReview:'確認待ち', statusPlanned:'予定', statusDone:'完了',
    p1:'ブランドアイデンティティ刷新', p1client:'Northline Coffee', p2:'春の商品撮影', p2client:'Atelier Form', p3:'年刊誌デザイン', p3client:'Morrow Journal', p4:'店舗サイン計画', p4client:'Common Ground', p5:'ウェブサイトのコンテンツ整理', p5client:'Fieldwork', p6:'パッケージシステム検討', p6client:'Nami Objects',
    a1:'ブランド方向性ボードを更新', a2:'写真セレクト初稿を共有', a3:'年刊誌のレイアウトを確認', a4:'プロジェクトのスケジュールを追加', a5:'ウェブサイトの構成を整理', a6:'包装素材のテストを完了',
    person1:'Alex Lin', person2:'Mia Chen', person3:'Noah Park', person4:'Iris Wu', person5:'Sam Lee',
    timeNow:'たった今', time1:'1時間前', time2:'3時間前', time3:'昨日 16:40', time4:'昨日 11:20', time5:'月曜日',
    dayMon:'月', dayTue:'火', dayWed:'水', dayThu:'木', dayFri:'金', daySat:'土', daySun:'日',
    searchProject:'プロジェクトを検索…', addProject:'新規プロジェクト', emptySearch:'一致するプロジェクトはありません。',
  },
  sv: {
    skipToContent:'Hoppa till huvudinnehållet', mainNavigation:'Huvudmeny', mobileNavigation:'Mobilmeny', profileMenu:'Profilmeny', close:'Stäng', clientPlaceholder:'t.ex. Northline', workspace:'Arbetsyta', overview:'Översikt', projects:'Projekt', activity:'Aktivitet', settings:'Inställningar', smallNoteTitle:'Lämna lite utrymme', smallNoteText:'Goda idéer behöver tid för att växa.', studioLead:'Studioansvarig', language:'Språk', searchPlaceholder:'Sök projekt…',
    overviewTitle:'Arbetet hittar sin rytm.', overviewIntro:'Börja med det som är viktigast idag.', today:'Idag', newProject:'Nytt projekt', newProjectEyebrow:'Gör plats för nästa steg', createProject:'Skapa projekt', cancel:'Avbryt', projectName:'Projektnamn', projectNamePlaceholder:'t.ex. Förnya varumärkesidentiteten', client:'Kund / team', dueDate:'Slutdatum', status:'Status', inProgress:'Pågår', inReview:'För granskning', planned:'Planerat',
    delivered:'Levererat denna vecka', activeProjects:'Aktiva projekt', awaitingReview:'Väntar på granskning', thisWeek:'jämfört med förra veckan', sampleData:'Demodata', sampleDataset:'Illustrativa data för den här demon', deliveryRhythm:'Leveransrytm', lastSevenDays:'Senaste 7 dagarna', deliveryCount:'Leveranser', activeWork:'Pågående', viewAll:'Visa alla', due:'Klart', recentActivity:'Senaste aktivitet',
    projectsTitle:'Projekt', projectsIntro:'Gör idéer till tydliga nästa steg.', allProjects:'Alla', searchResults:'Sökresultat', projectColumn:'Projekt', clientColumn:'Kund / team', dueColumn:'Slutdatum', statusColumn:'Status', noResults:'Inga projekt hittades', noResultsHint:'Prova ett annat sökord eller ändra statusfiltret.',
    activityTitle:'Aktivitet', activityIntro:'En stillsam överblick över vad som händer i studion.', todayLabel:'Idag', yesterdayLabel:'Igår', earlierLabel:'Tidigare',
    settingsTitle:'Inställningar', settingsIntro:'Anpassa arbetsytan efter dina vanor.', appearance:'Utseende', appearanceDesc:'Välj färgtema för arbetsytan.', system:'System', light:'Ljust', dark:'Mörkt', languageTitle:'Visningsspråk', languageDesc:'Byt språk utan att tappa din plats.', about:'Om Morrow Studio', aboutDesc:'En fiktiv arbetsyta som visar ELT:s globala UI-system.', version:'Version', framework:'Designramverk', copyright:'Upphovsrätt', tagline:'Wings Within.',
    createdToast:'Projektet har skapats.', projectRequired:'Fyll i projektnamn, kund och slutdatum.', notificationTitle:'Aviseringar', notificationText:'Allt är uppdaterat. Inget nytt väntar på dig.', noProjects:'Inga projekt ännu', createFirst:'Skapa ditt första projekt',
    statusProgress:'Pågår', statusReview:'För granskning', statusPlanned:'Planerat', statusDone:'Klart',
    p1:'Förnya varumärkesidentiteten', p1client:'Northline Coffee', p2:'Vårens produktfotografering', p2client:'Atelier Form', p3:'Design av årsbok', p3client:'Morrow Journal', p4:'Skyltning för butik', p4client:'Common Ground', p5:'Innehållsöversyn för webbplats', p5client:'Fieldwork', p6:'Utforska förpackningssystem', p6client:'Nami Objects',
    a1:'uppdaterade tavlan för varumärkesriktning', a2:'delade första urvalet av fotografier', a3:'godkände årsbokens layout', a4:'lade till en projekttidslinje', a5:'strukturerade webbplatsens innehåll', a6:'slutförde testet av förpackningsmaterial',
    person1:'Alex Lin', person2:'Mia Chen', person3:'Noah Park', person4:'Iris Wu', person5:'Sam Lee',
    timeNow:'Just nu', time1:'För 1 timme sedan', time2:'För 3 timmar sedan', time3:'Igår 16:40', time4:'Igår 11:20', time5:'Måndag',
    dayMon:'Mån', dayTue:'Tis', dayWed:'Ons', dayThu:'Tor', dayFri:'Fre', daySat:'Lör', daySun:'Sön',
    searchProject:'Sök projekt…', addProject:'Nytt projekt', emptySearch:'Inga matchande projekt.',
  }
};

Object.assign(translations["zh-CN"], {"collapseSidebar":"折叠侧栏","expandSidebar":"展开侧栏","systemLanguage":"跟随系统","overviewTitle":"概览","fieldRequired":"请填写此项。"});
Object.assign(translations["en"], {"collapseSidebar":"Collapse sidebar","expandSidebar":"Expand sidebar","systemLanguage":"System language","overviewTitle":"Overview","fieldRequired":"Complete this field."});
Object.assign(translations["ja"], {"collapseSidebar":"サイドバーを折りたたむ","expandSidebar":"サイドバーを展開","systemLanguage":"システム言語","overviewTitle":"概要","fieldRequired":"この項目を入力してください。"});
Object.assign(translations["sv"], {"collapseSidebar":"Fäll ihop sidofältet","expandSidebar":"Visa sidofältet","systemLanguage":"Systemspråk","overviewTitle":"Översikt","fieldRequired":"Fyll i fältet."});
const PROJECT_VERSION = '1.0.1';
const EFDS_VERSION = '1.0.2-fix1';
const projectSeed = [
  {id:1, nameKey:'p1', clientKey:'p1client', due:'2026-12-08', status:'progress', mark:'N', bg:'#e9eee5', fg:'#607b68'},
  {id:2, nameKey:'p2', clientKey:'p2client', due:'2026-12-10', status:'review', mark:'A', bg:'#f3e8df', fg:'#a66f53'},
  {id:3, nameKey:'p3', clientKey:'p3client', due:'2026-12-15', status:'progress', mark:'M', bg:'#e8e8f0', fg:'#77758d'},
  {id:4, nameKey:'p4', clientKey:'p4client', due:'2026-12-18', status:'planned', mark:'C', bg:'#ece9df', fg:'#8c7957'},
  {id:5, nameKey:'p5', clientKey:'p5client', due:'2026-12-20', status:'progress', mark:'F', bg:'#e1eceb', fg:'#5e8280'},
  {id:6, nameKey:'p6', clientKey:'p6client', due:'2026-12-22', status:'review', mark:'N', bg:'#f0e8ed', fg:'#936f87'}
];
let projects = [...projectSeed];
let currentView = 'overview';
let currentFilter = 'all';
let searchTerm = '';
let toastTimer;

const $ = (selector, root=document) => root.querySelector(selector);
const $$ = (selector, root=document) => [...root.querySelectorAll(selector)];
const localeMap = {'zh-CN':'zh-CN', en:'en', ja:'ja-JP', sv:'sv-SE'};
function readPreference(key, fallback) {
  try { return localStorage.getItem(key) || fallback; } catch { return fallback; }
}
function savePreference(key, value) {
  try { localStorage.setItem(key, value); } catch { /* Preferences remain available for this session. */ }
}
function detectLanguage() {
  for (const candidate of navigator.languages || [navigator.language || 'en']) {
    const code = candidate.toLowerCase();
    if (code === 'zh' || /^zh-(cn|sg|hans)(-|$)/.test(code)) return 'zh-CN';
    if (/^(en|ja|sv)(-|$)/.test(code)) return code.split('-')[0];
  }
  return 'en';
}
const storedLanguage = readPreference('morrow-language', 'system');
const storedTheme = readPreference('morrow-theme', 'system');
const state = {
  languagePreference: storedLanguage === 'system' || translations[storedLanguage] ? storedLanguage : 'system',
  language: storedLanguage !== 'system' && translations[storedLanguage] ? storedLanguage : detectLanguage(),
  theme: ['system','light','dark'].includes(storedTheme) ? storedTheme : 'system',
  sidebar: readPreference('morrow-sidebar', 'expanded') === 'collapsed' ? 'collapsed' : 'expanded'
};
const t = key => translations[state.language]?.[key] ?? translations.en[key] ?? key;
const icons = {
  plus:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
  arrow:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  calendar:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="5" width="17" height="16" rx="2"/><path d="M7.5 3v4M16.5 3v4M3.5 9.5h17"/></svg>',
  check:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.2 4.2L19 7"/></svg>',
  layers:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 12 9 5 9-5M3 16l9 5 9-5"/></svg>',
  clock:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>'
};

function applyTheme() {
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const resolved = state.theme === 'system' ? (prefersDark ? 'dark' : 'light') : state.theme;
  document.documentElement.dataset.theme = resolved;
  document.querySelector('meta[name="theme-color"]').content = resolved === 'dark' ? '#1C1C1E' : '#F7F7F8';
}

function formatDate(dateString, options={month:'short', day:'numeric'}) {
  if (!dateString) return '—';
  const date = new Date(`${dateString}T12:00:00`);
  return new Intl.DateTimeFormat(localeMap[state.language], options).format(date);
}
function statusLabel(status) {
  return ({progress:t('statusProgress'), review:t('statusReview'), planned:t('statusPlanned'), done:t('statusDone')})[status] || status;
}
function projectName(project) { return project.name || t(project.nameKey); }
function projectClient(project) { return project.client || t(project.clientKey); }
function projectSwatch(project) {
  return `<span class="project-swatch" aria-hidden="true">${escapeHTML(project.mark || projectName(project).slice(0,1))}</span>`;
}
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
}
function filteredProjects() {
  return projects.filter(project => {
    const matchesFilter = currentFilter === 'all' || project.status === currentFilter;
    const text = `${projectName(project)} ${projectClient(project)}`.toLocaleLowerCase(localeMap[state.language]);
    return matchesFilter && text.includes(searchTerm.toLocaleLowerCase(localeMap[state.language]));
  });
}
function updateNav() {
  $$('[data-view]').forEach(button => {
    const active = button.dataset.view === currentView;
    button.classList.toggle('is-active', active);
    if (active) button.setAttribute('aria-current', 'page'); else button.removeAttribute('aria-current');
  });
  $('#breadcrumb-current').textContent = t(currentView);
  document.title = `Morrow Studio — ${t(currentView)}`;
}
function applySidebar() {
  document.documentElement.dataset.sidebar = state.sidebar;
  const expanded = state.sidebar === 'expanded';
  const toggle = $('#sidebar-toggle');
  const label = t(expanded ? 'collapseSidebar' : 'expandSidebar');
  toggle.setAttribute('aria-expanded', String(expanded));
  toggle.setAttribute('aria-label', label);
  toggle.title = label;
  $('.sidebar [data-view]').forEach(button => {
    const name = t(button.dataset.view);
    button.setAttribute('aria-label', name);
    button.title = name;
  });
}
function updateStaticText() {
  document.documentElement.lang = state.language;
  $$('[data-i18n]').forEach(node => { node.textContent = t(node.dataset.i18n); });
  $$('[data-i18n-placeholder]').forEach(node => { node.placeholder = t(node.dataset.i18nPlaceholder); });
  $$('[data-i18n-aria]').forEach(node => { node.setAttribute('aria-label', t(node.dataset.i18nAria)); });
  $('#project-version').textContent = `v${PROJECT_VERSION}`;
  applySidebar();
  $('#global-search').value = searchTerm;
  applyTheme();
}

function renderOverview() {
  const items = filteredProjects().slice(0,3);
  const activities = [
    ['person2','MC','a1','timeNow','#e8eee5','#607b68'],
    ['person3','NP','a2','time1','#eee8e2','#a66f53'],
    ['person1','AL','a3','time2','#e8e8f0','#77758d']
  ];
  return `
    <section class="page-heading">
      <div><h1>${escapeHTML(t('overviewTitle'))}</h1></div>
      <div class="heading-actions"><button class="button button-primary" data-action="new-project">${icons.plus}${escapeHTML(t('newProject'))}</button></div>
    </section>
    <section class="metrics-grid" aria-label="${escapeHTML(t('sampleData'))}">
      <article class="metric-card"><div class="metric-top"><span>${escapeHTML(t('delivered'))}</span><span class="metric-icon">${icons.check}</span></div><div class="metric-value"><strong>08</strong><span>${escapeHTML(t('sampleData'))}</span></div><div class="metric-foot"><em>+2</em> ${escapeHTML(t('thisWeek'))}</div></article>
      <article class="metric-card"><div class="metric-top"><span>${escapeHTML(t('activeProjects'))}</span><span class="metric-icon">${icons.layers}</span></div><div class="metric-value"><strong>06</strong><span>${escapeHTML(t('sampleData'))}</span></div><div class="metric-foot">${escapeHTML(t('activeWork'))}</div></article>
      <article class="metric-card"><div class="metric-top"><span>${escapeHTML(t('awaitingReview'))}</span><span class="metric-icon">${icons.clock}</span></div><div class="metric-value"><strong>03</strong><span>${escapeHTML(t('sampleData'))}</span></div><div class="metric-foot">${escapeHTML(t('inReview'))}</div></article>
    </section>
    <section class="content-grid">
      <div class="left-column">
        <article class="panel chart-panel">
          <div class="panel-header"><div><h2>${escapeHTML(t('deliveryRhythm'))}</h2><p>${escapeHTML(t('lastSevenDays'))}</p></div><span class="status">${escapeHTML(t('sampleData'))}</span></div>
          <div class="chart-legend"><span><i class="legend-dot"></i>${escapeHTML(t('deliveryCount'))}</span></div>
          <div class="chart-wrap"><svg viewBox="0 0 620 205" role="img" aria-label="${escapeHTML(t('deliveryRhythm'))} — ${escapeHTML(t('sampleDataset'))}">
            <defs><linearGradient id="chartFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stop-color="var(--primary)" stop-opacity=".22"/><stop offset="100%" stop-color="var(--primary)" stop-opacity="0"/></linearGradient></defs>
            <line class="chart-grid-line" x1="40" y1="25" x2="600" y2="25"/><line class="chart-grid-line" x1="40" y1="70" x2="600" y2="70"/><line class="chart-grid-line" x1="40" y1="115" x2="600" y2="115"/><line class="chart-grid-line" x1="40" y1="160" x2="600" y2="160"/>
            <text class="chart-label" x="8" y="28">8</text><text class="chart-label" x="8" y="73">6</text><text class="chart-label" x="8" y="118">4</text><text class="chart-label" x="8" y="163">2</text>
            <path class="chart-area" d="M40 137 C75 130 88 95 133 105 S200 130 226 91 S294 78 320 93 S390 65 413 70 S490 34 506 50 S570 28 600 22 L600 160 L40 160Z"/>
            <path class="chart-line" d="M40 137 C75 130 88 95 133 105 S200 130 226 91 S294 78 320 93 S390 65 413 70 S490 34 506 50 S570 28 600 22"/>
            <circle class="chart-point" cx="40" cy="137" r="4"/><circle class="chart-point" cx="133" cy="105" r="4"/><circle class="chart-point" cx="226" cy="91" r="4"/><circle class="chart-point" cx="320" cy="93" r="4"/><circle class="chart-point" cx="413" cy="70" r="4"/><circle class="chart-point" cx="506" cy="50" r="4"/><circle class="chart-point" cx="600" cy="22" r="4"/>
            <text class="chart-label" x="40" y="188" text-anchor="middle">${escapeHTML(t('dayMon'))}</text><text class="chart-label" x="133" y="188" text-anchor="middle">${escapeHTML(t('dayTue'))}</text><text class="chart-label" x="226" y="188" text-anchor="middle">${escapeHTML(t('dayWed'))}</text><text class="chart-label" x="320" y="188" text-anchor="middle">${escapeHTML(t('dayThu'))}</text><text class="chart-label" x="413" y="188" text-anchor="middle">${escapeHTML(t('dayFri'))}</text><text class="chart-label" x="506" y="188" text-anchor="middle">${escapeHTML(t('daySat'))}</text><text class="chart-label" x="600" y="188" text-anchor="middle">${escapeHTML(t('daySun'))}</text>
          </svg></div>
          <p class="chart-footnote">${escapeHTML(t('sampleDataset'))}</p>
        </article>
        <div class="section-heading"><div><h2>${escapeHTML(t('activeWork'))}</h2><p>${escapeHTML(t('sampleData'))}</p></div><button class="text-link" data-action="view-projects">${escapeHTML(t('viewAll'))}${icons.arrow}</button></div>
        <article class="panel"><div class="project-list">${items.length ? items.map(project => `<div class="project-row"><div class="project-main">${projectSwatch(project)}<div class="project-info"><strong>${escapeHTML(projectName(project))}</strong><small>${escapeHTML(projectClient(project))}</small></div></div><div class="project-meta"><span class="status ${project.status}">${escapeHTML(statusLabel(project.status))}</span><span class="project-due">${escapeHTML(t('due'))} ${formatDate(project.due)}</span></div></div>`).join('') : `<div class="empty-state"><strong>${escapeHTML(t('noResults'))}</strong>${escapeHTML(t('noResultsHint'))}</div>`}</div></article>
      </div>
      <div class="right-column">
        <article class="panel"><div class="panel-header"><div><h2>${escapeHTML(t('recentActivity'))}</h2><p>${escapeHTML(t('sampleData'))}</p></div><button class="text-link" data-action="view-activity">${escapeHTML(t('viewAll'))}${icons.arrow}</button></div><div class="activity-list">${activities.map(([person, initials, action, time, bg, fg]) => `<div class="activity-item"><span class="activity-avatar" style="--avatar-bg:${bg};--avatar-fg:${fg}">${initials}</span><div class="activity-copy"><strong>${escapeHTML(t(person))}</strong> ${escapeHTML(t(action))}<small>${escapeHTML(t(time))}</small></div></div>`).join('')}</div></article>
        <article class="panel"><div class="panel-header"><div><h2>${escapeHTML(t('lastSevenDays'))}</h2><p>${escapeHTML(t('sampleData'))}</p></div></div><div class="project-list"><div class="project-row"><div class="project-main"><span class="metric-icon">${icons.calendar}</span><div class="project-info"><strong>08 ${escapeHTML(t('delivered'))}</strong><small>${escapeHTML(t('sampleDataset'))}</small></div></div><span class="status progress">+2</span></div><div class="project-row"><div class="project-main"><span class="metric-icon">${icons.clock}</span><div class="project-info"><strong>03 ${escapeHTML(t('awaitingReview'))}</strong><small>${escapeHTML(t('sampleDataset'))}</small></div></div><span class="status review">03</span></div></div></article>
      </div>
    </section>`;
}

function renderProjects() {
  const list = filteredProjects();
  const filters = [['all','allProjects'],['progress','statusProgress'],['review','statusReview'],['planned','statusPlanned']];
  return `<section class="page-heading"><div><h1>${escapeHTML(t('projectsTitle'))}</h1></div><div class="heading-actions"><button class="button button-primary" data-action="new-project">${icons.plus}${escapeHTML(t('addProject'))}</button></div></section>
    <div class="filter-row" role="group" aria-label="${escapeHTML(t('status'))}">${filters.map(([value,key]) => `<button class="filter-chip ${currentFilter===value?'is-active':''}" data-filter="${value}" aria-pressed="${currentFilter===value}">${escapeHTML(t(key))}${value==='all'?` · ${projects.length}`:''}</button>`).join('')}</div>
    <div class="table-wrap"><table class="projects-table"><thead><tr><th>${escapeHTML(t('projectColumn'))}</th><th>${escapeHTML(t('clientColumn'))}</th><th>${escapeHTML(t('dueColumn'))}</th><th>${escapeHTML(t('statusColumn'))}</th></tr></thead><tbody>${list.length ? list.map(project => `<tr><td><div class="table-project">${projectSwatch(project)}<span>${escapeHTML(projectName(project))}</span></div></td><td>${escapeHTML(projectClient(project))}</td><td>${formatDate(project.due,{year:'numeric',month:'short',day:'numeric'})}</td><td><span class="status ${project.status}">${escapeHTML(statusLabel(project.status))}</span></td></tr>`).join('') : `<tr><td colspan="4"><div class="empty-state"><strong>${escapeHTML(t('noResults'))}</strong>${escapeHTML(t('noResultsHint'))}</div></td></tr>`}</tbody></table></div>`;
}

function renderActivity() {
  const entries = [
    ['todayLabel',[['person2','MC','a1','timeNow','#e8eee5','#607b68'],['person3','NP','a2','time1','#eee8e2','#a66f53'],['person1','AL','a3','time2','#e8e8f0','#77758d']]],
    ['yesterdayLabel',[['person4','IW','a4','time3','#e9e5ef','#80758d'],['person5','SL','a5','time4','#e5eceb','#5e8280']]],
    ['earlierLabel',[['person2','MC','a6','time5','#e8eee5','#607b68']]]
  ];
  return `<section class="page-heading"><div><h1>${escapeHTML(t('activityTitle'))}</h1></div></section><div class="activity-page-list">${entries.map(([day,items])=>`<h2 class="activity-day">${escapeHTML(t(day))}</h2>${items.map(([person,initials,action,time,bg,fg])=>`<article class="activity-card"><span class="activity-avatar" style="--avatar-bg:${bg};--avatar-fg:${fg}">${initials}</span><div class="activity-copy"><strong>${escapeHTML(t(person))}</strong> ${escapeHTML(t(action))}<small>${escapeHTML(t(time))}</small></div></article>`).join('')}`).join('')}</div>`;
}

function renderSettings() {
  return `<section class="page-heading"><div><h1>${escapeHTML(t('settingsTitle'))}</h1></div></section>
    <div class="settings-layout"><section class="panel settings-panel"><h2>${escapeHTML(t('appearance'))}</h2><p>${escapeHTML(t('appearanceDesc'))}</p><div class="setting-row"><div class="setting-copy"><strong>${escapeHTML(t('appearance'))}</strong><small>${escapeHTML(t('system'))} / ${escapeHTML(t('light'))} / ${escapeHTML(t('dark'))}</small></div><div class="segmented" role="group" aria-label="${escapeHTML(t('appearance'))}"><button data-theme-choice="system" aria-pressed="${state.theme==='system'}">${escapeHTML(t('system'))}</button><button data-theme-choice="light" aria-pressed="${state.theme==='light'}">${escapeHTML(t('light'))}</button><button data-theme-choice="dark" aria-pressed="${state.theme==='dark'}">${escapeHTML(t('dark'))}</button></div></div>
    <div class="setting-row"><div class="setting-copy"><strong>${escapeHTML(t('languageTitle'))}</strong><small>${escapeHTML(t('languageDesc'))}</small></div><select id="settings-language" class="settings-select" aria-label="${escapeHTML(t('language'))}"><option value="system" ${state.languagePreference==='system'?'selected':''}>${escapeHTML(t('systemLanguage'))}</option><option value="zh-CN" ${state.languagePreference==='zh-CN'?'selected':''}>简体中文</option><option value="en" ${state.languagePreference==='en'?'selected':''}>English</option><option value="ja" ${state.languagePreference==='ja'?'selected':''}>日本語</option><option value="sv" ${state.languagePreference==='sv'?'selected':''}>Svenska</option></select></div></section>
    <section class="panel settings-panel about-card" aria-label="${escapeHTML(t('about'))}"><span class="about-mark"><svg viewBox="0 0 40 40" fill="none"><path d="M7 29V11L20 23L33 11V29M13 29V20.5M27 29V20.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span><h3>Morrow Studio</h3><p>${escapeHTML(t('aboutDesc'))}</p><div class="about-meta"><span>${escapeHTML(t('version'))}<strong>${PROJECT_VERSION}</strong></span><span>${escapeHTML(t('framework'))}<strong>EFDS ${EFDS_VERSION}</strong></span><span>${escapeHTML(t('copyright'))}<strong>© 2026 ELT Group</strong></span></div><p class="about-signature">${escapeHTML(t('tagline'))}</p></section></div>`;
}

function render() {
  updateNav();
  const root = $('#view-root');
  root.innerHTML = currentView === 'overview' ? renderOverview() : currentView === 'projects' ? renderProjects() : currentView === 'activity' ? renderActivity() : renderSettings();
  updateStaticText();
}

function showToast(message) {
  const toast = $('#toast');
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2600);
}
let dialogTrigger;
function openProjectDialog() {
  dialogTrigger = document.activeElement;
  $('#project-form').reset();
  $('#form-error').hidden = true;
  $('#project-form input').forEach(input => { input.setCustomValidity(''); input.removeAttribute('aria-invalid'); input.removeAttribute('aria-describedby'); });
  const date = new Date();
  date.setDate(date.getDate()+14);
  const localDate = new Date(date.getTime() - date.getTimezoneOffset()*60000).toISOString().slice(0,10);
  $('#project-due').value = localDate;
  $('#project-dialog').showModal();
  $('#project-name').focus();
}
function setLanguage(language) {
  if (language !== 'system' && !translations[language]) return;
  state.languagePreference = language;
  state.language = language === 'system' ? detectLanguage() : language;
  savePreference('morrow-language', language);
  render();
}
function setTheme(theme) {
  state.theme = theme;
  savePreference('morrow-theme', theme);
  render();
}

// Delegated interactions keep view rendering small and predictable.
document.addEventListener('click', event => {
  const nav = event.target.closest('[data-view]');
  if (nav) {
    currentView = nav.dataset.view;
    currentFilter = 'all';
    searchTerm = '';
    render();
    $('#main-content').focus({preventScroll:true});
    return;
  }
  const action = event.target.closest('[data-action]')?.dataset.action;
  if (action === 'new-project') openProjectDialog();
  if (action === 'view-projects') { currentView='projects'; currentFilter='all'; render(); }
  if (action === 'view-activity') { currentView='activity'; render(); }
  const filter = event.target.closest('[data-filter]');
  if (filter) { currentFilter = filter.dataset.filter; render(); }
  const themeChoice = event.target.closest('[data-theme-choice]');
  if (themeChoice) setTheme(themeChoice.dataset.themeChoice);
});

$('#sidebar-toggle').addEventListener('click', () => {
  state.sidebar = state.sidebar === 'expanded' ? 'collapsed' : 'expanded';
  savePreference('morrow-sidebar', state.sidebar);
  applySidebar();
});
$('#global-search').addEventListener('input', event => {
  searchTerm = event.target.value;
  currentView = 'projects';
  currentFilter = 'all';
  render();
});
$('#search-shortcut').textContent = /Mac|iPhone|iPad/.test(navigator.platform || '') ? '⌘ K' : 'Ctrl K';
document.addEventListener('keydown', event => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k' && !$('#project-dialog').open) {
    event.preventDefault(); $('#global-search').focus();
  }
});
window.addEventListener('languagechange', () => {
  if (state.languagePreference === 'system') { state.language = detectLanguage(); render(); }
});
$('#global-search').addEventListener('keydown', event => {
  if (event.key === 'Escape') { event.target.value=''; searchTerm=''; render(); event.target.blur(); }
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase()==='k') { event.preventDefault(); event.target.focus(); }
});
$('#project-dialog').addEventListener('close', () => { if (dialogTrigger?.isConnected) dialogTrigger.focus(); });
$('#project-form').addEventListener('input', event => {
  if (event.target.setCustomValidity) { event.target.setCustomValidity(''); event.target.removeAttribute('aria-invalid'); event.target.removeAttribute('aria-describedby'); }
  $('#form-error').hidden = true;
});
$('#close-dialog').addEventListener('click', () => $('#project-dialog').close());
$('#cancel-dialog').addEventListener('click', () => $('#project-dialog').close());
$('#project-form').addEventListener('submit', event => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const name = String(form.get('name') || '').trim();
  const client = String(form.get('client') || '').trim();
  const due = String(form.get('due') || '');
  if (!name || !client || !due) {
    const field = $('#project-' + (!name ? 'name' : !client ? 'client' : 'due'));
    $('#form-error').textContent = t('projectRequired');
    $('#form-error').hidden = false;
    field.setAttribute('aria-invalid','true');
    field.setAttribute('aria-describedby','form-error');
    field.setCustomValidity(t('fieldRequired'));
    field.reportValidity(); field.focus(); return;
  }
  projects.unshift({id:Date.now(), name, client, due, status:String(form.get('status')||'progress'), mark:name.slice(0,1).toUpperCase(), bg:'#e9eee5', fg:'#607b68'});
  $('#project-dialog').close();
  currentView = 'projects'; currentFilter = 'all'; searchTerm = '';
  render();
  $('#main-content').focus({preventScroll:true});
  showToast(t('createdToast'));
});
$('#view-root').addEventListener('change', event => {
  if (event.target.id === 'settings-language') setLanguage(event.target.value);
});
window.matchMedia?.('(prefers-color-scheme: dark)').addEventListener?.('change', () => { if (state.theme === 'system') applyTheme(); });

updateStaticText();
render();
