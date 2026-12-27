(()=>{
'use strict';
const dicts=window.BDA_TRANSLATIONS||{},records=new WeakMap(),attributeRecords=new WeakMap();let lang='en',scheduled=false;
const topLevel=window===window.parent;
function tr(s){return (dicts[lang]||{})[s]||s;}
function apply(){scheduled=false;const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let node;while(node=w.nextNode()){
 const el=node.parentElement;if(!el||el.closest('script,style,#pageLanguage,#localClock,.brand'))continue;
 const current=node.nodeValue,rec=records.get(node);let source=rec&&rec.last===current?rec.source:current;const trimmed=source.trim();if(!trimmed)continue;
 const translated=tr(trimmed),next=source.slice(0,source.indexOf(trimmed))+translated+source.slice(source.indexOf(trimmed)+trimmed.length);
 records.set(node,{source,last:next});if(current!==next)node.nodeValue=next;
 }
 document.querySelectorAll('[title],[placeholder],[aria-label]').forEach(el=>{if(el.closest('#pageLanguage'))return;const recs=attributeRecords.get(el)||{};['title','placeholder','aria-label'].forEach(a=>{const current=el.getAttribute(a);if(!current)return;const rec=recs[a],source=rec&&rec.last===current?rec.source:current,next=tr(source);recs[a]={source,last:next};if(current!==next)el.setAttribute(a,next)});attributeRecords.set(el,recs)});
 if(topLevel){if(document.documentElement.lang!==lang)document.documentElement.lang=lang;const direction=lang==='ar'?'rtl':'ltr';if(document.documentElement.dir!==direction)document.documentElement.dir=direction;if(typeof selected!=='undefined'&&selected>=0){const c=document.querySelector('#current');if(c){const label=String(selected+1).padStart(2,'0')+' / 08 · '+tr(chapters[selected].title);if(c.textContent!==label)c.textContent=label}}const cap=document.querySelector('#coverCaption');if(cap)cap.hidden=document.querySelector('#poster').hidden;}
}
function schedule(){if(!scheduled){scheduled=true;requestAnimationFrame(apply)}}
function setLanguage(code){lang=Object.hasOwn(dicts,code)?code:'en';if(topLevel){const f=document.querySelector('#demo');if(f)f.contentWindow.postMessage({type:'bda-demo-language',language:lang},'*');}schedule()}
new MutationObserver(schedule).observe(document.body,{childList:true,characterData:true,subtree:true});
if(topLevel){
 const previousLocalize=localize;localize=function(){previousLocalize();setLanguage(locale)};
 const previousChoose=choose;choose=function(i){previousChoose(i);setLanguage(locale)};
 const previousCover=cover;cover=function(){previousCover();setLanguage(locale)};
 document.querySelector('#demo').addEventListener('load',()=>setLanguage(locale));
 setLanguage(locale);
}else{
 addEventListener('message',e=>{if(e.source===parent&&e.data?.type==='bda-demo-language')setLanguage(e.data.language)});
 try{setLanguage(parent.document.querySelector('#pageLanguage')?.value||'en')}catch{setLanguage('en')}
}
window.bdaLocalization={setLanguage,translate:tr,get language(){return lang}};
})();
