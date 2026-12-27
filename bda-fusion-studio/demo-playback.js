(()=>{'use strict';
const frame=document.querySelector('#demo'),stage=document.querySelector('#storyStage');let pending=false,mainPlayer=null;
function cancel(){pending=false;}
function beginWalkthrough(){pending=true;const run=()=>{if(!pending)return;const seek=frame.contentWindow?.bdaDemoSeek;if(typeof seek!=='function')return;pending=false;seek(0,true);};run();if(pending)frame.addEventListener('load',run,{once:true});}
function play(e){e?.preventDefault();if(mainPlayer){mainPlayer();return;}selected=-1;document.querySelector('#chapterReading').hidden=true;document.querySelector('#poster').hidden=true;document.querySelector('#storyCard').hidden=true;document.querySelector('#start').hidden=true;document.querySelector('#coverCaption').hidden=true;frame.hidden=false;beginWalkthrough();stage.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'});}
const oldCover=cover;cover=function(){cancel();return oldCover();};const oldChoose=choose;choose=function(i){cancel();return oldChoose(i);};
for(const id of ['start','watch'])document.getElementById(id).onclick=play;
const poster=document.getElementById('poster');poster.tabIndex=0;poster.setAttribute('role','button');poster.setAttribute('aria-label','Watch the demo');poster.style.cursor='pointer';poster.onclick=play;poster.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();play(e);}};
addEventListener('message',e=>{if(e.origin!==location.origin||e.source!==frame.contentWindow)return;if(e.data?.type==='experience-finished'){selected=7;cover();}if(e.data?.type==='experience-loaded'&&pending){pending=false;frame.contentWindow.bdaDemoSeek(0,true);}});
window.BDAPlayback={play,cancel,setMainPlayer:fn=>mainPlayer=fn};
})();