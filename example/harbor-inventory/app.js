import {$,$$,init,read,write} from '../reference-foundation/runtime.js';
const translations={
  "en": {
    "skip": "Skip to content",
    "settings": "Settings",
    "theme": "Theme",
    "language": "Language",
    "system": "System",
    "light": "Light",
    "dark": "Dark",
    "close": "Close",
    "about": "About",
    "version": "Version",
    "cancel": "Cancel",
    "save": "Save",
    "storageError": "Could not save to this browser. Changes are available in this session only.",
    "navigation": "Navigation",
    "overview": "Overview",
    "inventory": "Inventory",
    "intro": "Keep track of stock and items that need replenishment.",
    "itemCount": "Items",
    "units": "Units",
    "lowStock": "Low stock",
    "viewInventory": "View inventory",
    "noLow": "No items need replenishment.",
    "add": "Add item",
    "search": "Search",
    "searchPlaceholder": "Search by name",
    "status": "Status",
    "all": "All",
    "available": "Available",
    "name": "Name",
    "quantity": "Quantity",
    "minimum": "Minimum",
    "actions": "Actions",
    "edit": "Edit",
    "empty": "No items yet. Add an item to begin.",
    "noResults": "No matching items.",
    "count": "Items shown",
    "invalid": "Enter a name and whole numbers between 0 and 1,000,000.",
    "saved": "Item saved.",
    "sample1": "Paper rolls",
    "sample2": "Ink cartridges",
    "sample3": "Shipping boxes",
    "sample4": "Labels",
    "demo": "Starts with sample items. Changes stay in this browser."
  },
  "zh-CN": {
    "skip": "跳到内容",
    "settings": "设置",
    "theme": "主题",
    "language": "语言",
    "system": "跟随系统",
    "light": "浅色",
    "dark": "深色",
    "close": "关闭",
    "about": "关于",
    "version": "版本",
    "cancel": "取消",
    "save": "保存",
    "storageError": "无法保存至浏览器，修改仅在本次会话有效。",
    "navigation": "导航",
    "overview": "概览",
    "inventory": "库存",
    "intro": "查看库存数量及需要补充的物品。",
    "itemCount": "物品种类",
    "units": "库存数量",
    "lowStock": "库存不足",
    "viewInventory": "查看库存",
    "noLow": "目前没有需要补充的物品。",
    "add": "添加物品",
    "search": "搜索",
    "searchPlaceholder": "按名称搜索",
    "status": "状态",
    "all": "全部",
    "available": "库存充足",
    "name": "名称",
    "quantity": "数量",
    "minimum": "最低库存",
    "actions": "操作",
    "edit": "编辑",
    "empty": "暂无物品，添加物品后开始管理。",
    "noResults": "没有匹配的物品。",
    "count": "显示物品",
    "invalid": "请输入名称及 0 至 1,000,000 之间的整数。",
    "saved": "已保存物品。",
    "sample1": "纸卷",
    "sample2": "墨盒",
    "sample3": "包装盒",
    "sample4": "标签纸",
    "demo": "初始为示例物品，修改仅保存在本浏览器。"
  },
  "ja": {
    "skip": "本文へ移動",
    "settings": "設定",
    "theme": "テーマ",
    "language": "言語",
    "system": "システム",
    "light": "ライト",
    "dark": "ダーク",
    "close": "閉じる",
    "about": "このアプリについて",
    "version": "バージョン",
    "cancel": "キャンセル",
    "save": "保存",
    "storageError": "ブラウザに保存できませんでした。変更はこのセッションでのみ有効です。",
    "navigation": "ナビゲーション",
    "overview": "概要",
    "inventory": "在庫",
    "intro": "在庫数と補充が必要な品目を確認します。",
    "itemCount": "品目",
    "units": "在庫数",
    "lowStock": "在庫不足",
    "viewInventory": "在庫を見る",
    "noLow": "補充が必要な品目はありません。",
    "add": "品目を追加",
    "search": "検索",
    "searchPlaceholder": "名前で検索",
    "status": "状態",
    "all": "すべて",
    "available": "在庫あり",
    "name": "名前",
    "quantity": "数量",
    "minimum": "最低在庫",
    "actions": "操作",
    "edit": "編集",
    "empty": "品目がありません。品目を追加してください。",
    "noResults": "一致する品目がありません。",
    "count": "表示中の品目",
    "invalid": "名前と 0～1,000,000 の整数を入力してください。",
    "saved": "保存しました。",
    "sample1": "ロール紙",
    "sample2": "インクカートリッジ",
    "sample3": "梱包箱",
    "sample4": "ラベル",
    "demo": "初期状態はサンプル品目です。変更はこのブラウザに保存されます。"
  },
  "sv": {
    "skip": "Hoppa till innehållet",
    "settings": "Inställningar",
    "theme": "Tema",
    "language": "Språk",
    "system": "System",
    "light": "Ljust",
    "dark": "Mörkt",
    "close": "Stäng",
    "about": "Om",
    "version": "Version",
    "cancel": "Avbryt",
    "save": "Spara",
    "storageError": "Det gick inte att spara i webbläsaren. Ändringar gäller bara denna session.",
    "navigation": "Navigering",
    "overview": "Översikt",
    "inventory": "Lager",
    "intro": "Håll koll på lagersaldon och artiklar som behöver fyllas på.",
    "itemCount": "Artiklar",
    "units": "Enheter",
    "lowStock": "Lågt saldo",
    "viewInventory": "Visa lager",
    "noLow": "Inga artiklar behöver fyllas på.",
    "add": "Lägg till artikel",
    "search": "Sök",
    "searchPlaceholder": "Sök på namn",
    "status": "Status",
    "all": "Alla",
    "available": "Tillgänglig",
    "name": "Namn",
    "quantity": "Antal",
    "minimum": "Miniminivå",
    "actions": "Åtgärder",
    "edit": "Redigera",
    "empty": "Inga artiklar än. Lägg till en artikel för att börja.",
    "noResults": "Inga matchande artiklar.",
    "count": "Visade artiklar",
    "invalid": "Ange ett namn och heltal mellan 0 och 1 000 000.",
    "saved": "Artikeln sparades.",
    "sample1": "Pappersrullar",
    "sample2": "Bläckpatroner",
    "sample3": "Fraktkartonger",
    "sample4": "Etiketter",
    "demo": "Startar med exempelartiklar. Ändringar sparas i denna webbläsare."
  }
};
const KEY='harbor.items.v1';
const seed=[{id:'sample1',key:'sample1',quantity:24,minimum:8},{id:'sample2',key:'sample2',quantity:2,minimum:5},{id:'sample3',key:'sample3',quantity:36,minimum:12},{id:'sample4',key:'sample4',quantity:8,minimum:10}];
const validNumber=n=>Number.isSafeInteger(n)&&n>=0&&n<=1000000;
let items;try{const a=JSON.parse(read(KEY,'null'));items=Array.isArray(a)&&a.every(x=>x&&typeof x.id==='string'&&(typeof x.name==='string'||seed.some(y=>y.key===x.key))&&validNumber(x.quantity)&&validNumber(x.minimum))?a:structuredClone(seed)}catch{items=structuredClone(seed)}
let sort='name',ascending=true,editing=null,trigger=null;
const state=init({prefix:'harbor',translations,onLanguage:render});
const name=x=>x.name??state.t(x.key);const low=x=>x.quantity<x.minimum;
function cell(row,txt){const x=document.createElement('td');x.textContent=txt;row.append(x);return x}
function render(){
 const fmt=new Intl.NumberFormat(state.language());const shortage=items.filter(low);
 $('#total-items').textContent=fmt.format(items.length);$('#total-units').textContent=fmt.format(items.reduce((a,x)=>a+x.quantity,0));$('#total-low').textContent=fmt.format(shortage.length);
 $('#low-list').replaceChildren(...shortage.map(x=>{const li=document.createElement('li');const a=document.createElement('span'),b=document.createElement('strong');a.textContent=name(x);b.textContent=fmt.format(x.quantity)+' / '+fmt.format(x.minimum);li.append(a,b);return li}));$('#low-empty').hidden=shortage.length>0;
 const q=$('#search').value.toLocaleLowerCase(state.language()),f=$('#filter').value;
 const result=items.filter(x=>name(x).toLocaleLowerCase(state.language()).includes(q)&&(f==='all'||(f==='low'?low(x):!low(x)))).sort((a,b)=>(ascending?1:-1)*(sort==='name'?name(a).localeCompare(name(b),state.language()):a.quantity-b.quantity));
 $('#rows').replaceChildren(...result.map(x=>{const tr=document.createElement('tr');cell(tr,name(x));cell(tr,fmt.format(x.quantity)).dataset.label=state.t('quantity');cell(tr,fmt.format(x.minimum)).dataset.label=state.t('minimum');const td=cell(tr,'');const status=document.createElement('span');status.className='status'+(low(x)?' low':'');status.textContent=state.t(low(x)?'lowStock':'available');td.append(status);const action=cell(tr,'');const button=document.createElement('button');button.className='button button-secondary';button.dataset.itemId=x.id;button.textContent=state.t('edit');button.setAttribute('aria-label',state.t('edit')+' '+name(x));button.addEventListener('click',()=>openEditor(x,button));action.append(button);return tr}));
 $('#empty').hidden=result.length>0;$('#empty').textContent=state.t(items.length?'noResults':'empty');$('#count').textContent=state.t('count')+': '+fmt.format(result.length);
 $$('[data-sort]').forEach(x=>{const th=x.closest('th');if(x.dataset.sort===sort)th.setAttribute('aria-sort',ascending?'ascending':'descending');else th.removeAttribute('aria-sort')});
 if(!$('#error').hidden)$('#error').textContent=state.t('invalid');
 if($('#editor').open)$('#editor-title').textContent=state.t(editing?'edit':'add');
}
// Skip navigation must preserve the selected hash route.
$('.skip').addEventListener('click', event => {
 event.preventDefault();
 $('#main').focus();
});
function route(focus=false){const page=['overview','inventory','settings'].includes(location.hash.slice(1))?location.hash.slice(1):'overview';for(const k of ['overview','inventory','settings'])$('#'+k).hidden=k!==page;$$('[data-page]').forEach(a=>{if(a.dataset.page===page)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});if(focus)$('#main').focus({preventScroll:true})}
function openEditor(x,button){editing=x?.id??null;trigger=button;const form=$('#form');form.reset();form.elements.name.value=x?name(x):'';form.elements.quantity.value=x?.quantity??0;form.elements.minimum.value=x?.minimum??0;$('#editor-title').textContent=state.t(editing?'edit':'add');$('#error').hidden=true;$$('#form input').forEach(i=>{i.removeAttribute('aria-invalid');i.removeAttribute('aria-describedby')});$('#editor').showModal();form.elements.name.focus()}
$('#add').addEventListener('click',e=>openEditor(null,e.currentTarget));$('#cancel').addEventListener('click',()=>$('#editor').close());$('#editor').addEventListener('close',()=>{const replacement=[...document.querySelectorAll('#rows button')].find(button=>button.dataset.itemId===editing);
 (trigger?.isConnected?trigger:replacement??$('#add')).focus()});
$('#form').addEventListener('submit',e=>{e.preventDefault();const f=e.currentTarget.elements,n=f.name.value.trim(),q=f.quantity.valueAsNumber,m=f.minimum.valueAsNumber;const bad=[!n?f.name:null,!validNumber(q)?f.quantity:null,!validNumber(m)?f.minimum:null].filter(Boolean);if(bad.length){$('#error').hidden=false;$('#error').textContent=state.t('invalid');for(const x of bad){x.setAttribute('aria-invalid','true');x.setAttribute('aria-describedby','error')}bad[0].focus();return}const entry={id:editing??(crypto.randomUUID?.()??String(Date.now())),name:n,quantity:q,minimum:m};items=editing?items.map(x=>x.id===editing?entry:x):[...items,entry];const persisted=write(KEY,JSON.stringify(items));$('#editor').close();render();$('#message').textContent=state.t(persisted?'saved':'storageError')});
$('#form').addEventListener('input',e=>{e.target.removeAttribute('aria-invalid');e.target.removeAttribute('aria-describedby')});$('#search').addEventListener('input',render);$('#filter').addEventListener('change',render);$$('[data-sort]').forEach(b=>b.addEventListener('click',()=>{ascending=sort===b.dataset.sort?!ascending:true;sort=b.dataset.sort;render()}));window.addEventListener('hashchange',()=>route(true));state.applyLanguage();route();

