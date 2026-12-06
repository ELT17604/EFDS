// Small reference helper; no build step or network requests.
export const $ = s => document.querySelector(s);
export const $$ = s => [...document.querySelectorAll(s)];
export const read = (k,f) => {try{return localStorage.getItem(k)??f}catch{return f}};
export const write = (k,v) => {try{localStorage.setItem(k,v);return true}catch{return false}};
export const locales=['zh-CN','en','ja','sv'];
export function detectLanguage(){for(const x of navigator.languages||[navigator.language]){const s=(x||'').toLowerCase();if(s==='zh'||/^zh-(cn|sg|hans)(-|$)/.test(s))return 'zh-CN';if(/^(en|ja|sv)(-|$)/.test(s))return s.split('-')[0]}return 'en'}
export function init({prefix,translations,onLanguage}){
 const valid=(v,options,f)=>options.includes(v)?v:f;
 let pref=valid(read(prefix+'.language','system'),['system',...locales],'system');
 let theme=valid(read(prefix+'.theme','system'),['system','light','dark'],'system');
 let language= pref==='system'?detectLanguage():pref;
 const t=k=>translations[language][k]??translations.en[k]??k;
 const media=matchMedia('(prefers-color-scheme: dark)');
 function applyTheme(){document.documentElement.dataset.theme=theme==='system'?(media.matches?'dark':'light'):theme}
 function applyLanguage(){language=pref==='system'?detectLanguage():pref;document.documentElement.lang=language;$$('[data-t]').forEach(e=>e.textContent=t(e.dataset.t));$$('[data-label]').forEach(e=>{e.setAttribute('aria-label',t(e.dataset.label));if(e.tagName==='BUTTON')e.title=t(e.dataset.label)});$$('[data-placeholder]').forEach(e=>e.placeholder=t(e.dataset.placeholder));onLanguage?.()}
 $('#theme-choice').value=theme;$('#language-choice').value=pref;
 $('#theme-choice').addEventListener('change',e=>{theme=e.target.value;write(prefix+'.theme',theme);applyTheme()});
 $('#language-choice').addEventListener('change',e=>{pref=e.target.value;write(prefix+'.language',pref);applyLanguage()});
 media.addEventListener?.('change',()=>{if(theme==='system')applyTheme()});window.addEventListener('languagechange',()=>{if(pref==='system')applyLanguage()});
 const d=$('#preferences');const trigger=$('#preferences-open');
 if(d&&trigger){trigger.addEventListener('click',()=>d.showModal());d.addEventListener('close',()=>trigger.focus())}
 applyTheme();
 return {t,applyLanguage,language:()=>language}
}
export function dictionary(keys,values){return Object.fromEntries(Object.entries(values).map(([l,v])=>{if(v.length!==keys.length)throw Error('locale length '+l);return [l,Object.fromEntries(keys.map((k,i)=>[k,v[i]]))]}))}


const themeIcons = {
  moon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.2 15.1A8.4 8.4 0 0 1 8.9 3.8 8.5 8.5 0 1 0 20.2 15.1Z"/></svg>',
  sun: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>'
};

export function bindThemeButton(button, choice, translate) {
  const modes = ['system', 'light', 'dark'];
  const sync = () => {
    const label = `${translate('theme')}: ${translate(choice.value)}`;
    button.innerHTML = choice.value === 'dark' ? themeIcons.sun : themeIcons.moon;
    button.title = label;
    button.setAttribute('aria-label', label);
  };
  button.addEventListener('click', () => {
    choice.value = modes[(modes.indexOf(choice.value) + 1) % modes.length];
    choice.dispatchEvent(new Event('change'));
  });
  choice.addEventListener('change', sync);
  sync();
  return sync;
}
