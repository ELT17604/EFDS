import {bindThemeButton} from "../reference-foundation/runtime.js";
import {$,init} from '../reference-foundation/runtime.js';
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
    "title": "Text statistics",
    "description": "Count characters, words and lines in your text. Nothing is uploaded.",
    "text": "Text",
    "clear": "Clear",
    "placeholder": "Paste or type your text…",
    "local": "Processed on this device",
    "copy": "Copy text",
    "results": "Statistics",
    "characters": "Characters",
    "words": "Words",
    "nonspace": "Non-whitespace",
    "lines": "Lines",
    "bytes": "UTF-8 bytes",
    "method": "Characters are Unicode code points. Word counts use locale-aware segmentation where supported.",
    "copied": "Text copied.",
    "copyFailed": "Copy unavailable. Select the text and copy manually."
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
    "title": "文本统计",
    "description": "统计文本字符、词语和行数，内容不会上传。",
    "text": "文本",
    "clear": "清空",
    "placeholder": "粘贴或输入文本…",
    "local": "仅在本机处理",
    "copy": "复制文本",
    "results": "统计结果",
    "characters": "字符数",
    "words": "词数",
    "nonspace": "非空白字符",
    "lines": "行数",
    "bytes": "UTF-8 字节",
    "method": "字符按 Unicode 码点统计；支持时采用与语言相关的分词。",
    "copied": "已复制文本。",
    "copyFailed": "无法复制，请选中文本后手动复制。"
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
    "title": "テキスト集計",
    "description": "文字数、単語数、行数を集計します。テキストは送信されません。",
    "text": "テキスト",
    "clear": "消去",
    "placeholder": "テキストを入力または貼り付け…",
    "local": "端末内で処理",
    "copy": "テキストをコピー",
    "results": "集計結果",
    "characters": "文字数",
    "words": "単語数",
    "nonspace": "空白以外",
    "lines": "行数",
    "bytes": "UTF-8 バイト",
    "method": "文字数は Unicode コードポイントで集計します。対応環境では言語に応じて単語を分割します。",
    "copied": "コピーしました。",
    "copyFailed": "コピーできません。テキストを選択して手動でコピーしてください。"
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
    "title": "Textstatistik",
    "description": "Räkna tecken, ord och rader i texten. Inget laddas upp.",
    "text": "Text",
    "clear": "Rensa",
    "placeholder": "Klistra in eller skriv text…",
    "local": "Bearbetas på enheten",
    "copy": "Kopiera text",
    "results": "Statistik",
    "characters": "Tecken",
    "words": "Ord",
    "nonspace": "Tecken utan blanksteg",
    "lines": "Rader",
    "bytes": "UTF-8-byte",
    "method": "Tecken räknas som Unicode-kodpunkter. Ordsegmentering anpassas efter språk där det stöds.",
    "copied": "Texten kopierades.",
    "copyFailed": "Kopiering är inte tillgänglig. Markera texten och kopiera manuellt."
  }
};
const state=init({prefix:'linen',translations,onLanguage:render});
function countWords(text,locale) {
 if(typeof Intl.Segmenter!=='function') return text.trim()?text.trim().split(/\s+/u).length:0;
 let count=0;
 for(const part of new Intl.Segmenter(locale,{granularity:'word'}).segment(text)) {
  if(part.isWordLike) count++;
 }
 return count;
}
function render(){const x=$('#text').value;const locale=state.language();const format=new Intl.NumberFormat(locale);const words=countWords(x,locale);const values={chars:[...x].length,words,nonspace:[...x.replace(/\s/gu,'')].length,lines:x?x.split(/\r\n|\r|\n/).length:0,bytes:new TextEncoder().encode(x).length};for(const [k,v] of Object.entries(values))$('#'+k).textContent=format.format(v);$('#clear').disabled=!x;$('#copy').disabled=!x;$('#message').textContent=''}
$('#text').addEventListener('input',render);$('#clear').addEventListener('click',()=>{$('#text').value='';render();$('#text').focus()});$('#copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText($('#text').value);$('#message').textContent=state.t('copied')}catch{$('#text').select();$('#message').textContent=state.t('copyFailed')}});state.applyLanguage();


const topbarLanguage = $('#topbar-language');
const languageChoice = $('#language-choice');
const syncThemeButton = bindThemeButton($('#topbar-theme'), $('#theme-choice'), state.t);
const syncToolbar = () => {
  topbarLanguage.value = languageChoice.value;
  syncThemeButton();
};
topbarLanguage.addEventListener('change', () => {
  languageChoice.value = topbarLanguage.value;
  languageChoice.dispatchEvent(new Event('change'));
});
languageChoice.addEventListener('change', syncToolbar);
window.addEventListener('languagechange', syncToolbar);
syncToolbar();
