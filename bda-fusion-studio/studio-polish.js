(()=>{'use strict';
const paths=[
'M12 3 2 21h20L12 3Zm0 6v5m0 3v1',
'M9 18h6m-6 3h6M8 14a6 6 0 1 1 8 0c-1 1-1 2-1 3H9c0-1 0-2-1-3Z',
'M9 8H6a4 4 0 0 0 0 8h3m6-8h3a4 4 0 0 1 0 8h-3M7 12h10',
'm12 2 9 4v6c0 6-9 10-9 10S3 18 3 12V6l9-4Zm-5 10 3 3 7-7',
'M3 20V4m0 16h18M6 15l5-5 4 3 6-8',
'M20 8a8 8 0 0 0-14-3L3 8m0-6v6h6m-5 8a8 8 0 0 0 14 3l3-3m0 6v-6h-6',
'M3 5h18v14H3V5Zm4 4h4m-4 4h8m1-4h1',
'M4 12h15m-6-6 6 6-6 6'];
document.querySelectorAll('.chapter').forEach((card,i)=>{
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');svg.classList.add('chapter-icon');
 const p=document.createElementNS(svg.namespaceURI,'path');p.setAttribute('d',paths[i]);svg.append(p);card.prepend(svg);
});
const stage=document.querySelector('#storyStage');
if(stage&&!matchMedia('(prefers-reduced-motion: reduce)').matches){new MutationObserver(()=>{stage.getAnimations().forEach(a=>a.cancel());stage.animate([{opacity:.65},{opacity:1}],{duration:180,easing:'ease-out'});}).observe(stage,{attributes:true,subtree:true,attributeFilter:['hidden']});}
})();
