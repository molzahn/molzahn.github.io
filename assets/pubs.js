/* Publications page: type filter and search, margin abstracts and co-author links, pinned year. */

(function(){
 var btns=[].slice.call(document.querySelectorAll('.legend button')), q=document.getElementById('q'), on=null;
 var taps=[].slice.call(document.querySelectorAll('.tap')); taps.forEach(function(t){t._s=t.textContent.toLowerCase();});
 function apply(){var w=(q.value||'').toLowerCase().split(/\s+/).filter(Boolean);
  taps.forEach(function(t){t.hidden=(on&&t.dataset.cat!==on)||!w.every(function(x){return t._s.indexOf(x)>=0;});});
  document.querySelectorAll('.ybus').forEach(function(g){g.hidden=!g.querySelector('.tap:not([hidden])');}); say();}
 // tell screen readers how many papers match, once typing pauses
 var qn=document.getElementById('qn'), st;
 function say(){ clearTimeout(st); st=setTimeout(function(){ if(!on&&!q.value.trim()){ qn.textContent='Showing all publications'; return; }
  var n=taps.filter(function(t){ return !t.hidden&&!t.classList.contains('au-hide'); }).length;
  qn.textContent=n?n+(n===1?' publication matches':' publications match'):'No publications match'; },500); }
 btns.forEach(function(b){b.addEventListener('click',function(){on=(on===b.dataset.cat)?null:b.dataset.cat;
  btns.forEach(function(x){x.setAttribute('aria-pressed',x.dataset.cat===on?'true':'false');}); apply();});});
 q.addEventListener('input',apply);
})();

(function(){
var taps=[].slice.call(document.querySelectorAll('main section.ybus .tap[id]')), first=document.querySelector('main section.ybus'); if(!first) return;
// --- abstracts in the margin
var mn=document.createElement('aside'); mn.id='mn'; mn.hidden=true; mn.setAttribute('aria-live','polite'); document.body.appendChild(mn);
var wide=window.matchMedia('(min-width:1360px)'), cur=null;
function place(){ if(!cur||!wide.matches){ mn.hidden=true; return; } var col=document.querySelector('main.content').getBoundingClientRect(), r=cur.getBoundingClientRect();
 if(r.bottom<0||r.top>innerHeight){ mn.hidden=true; return; } mn.hidden=false;
 mn.style.left=(col.right+30)+'px'; mn.style.width=Math.min(310,innerWidth-col.right-54)+'px';
 mn.style.top=Math.max(12,Math.min(r.top+4,innerHeight-mn.offsetHeight-12))+'px'; }
function show(t){ if(t===cur) return; var a=t.querySelector('.abs-body'); if(cur) cur.classList.remove('mn-on'); cur=null; if(!a||!wide.matches){ mn.hidden=true; return; }
 cur=t; t.classList.add('mn-on'); mn.innerHTML='<button type="button" class="mx" aria-label="Close abstract">\u00d7</button><p class="mh">Abstract</p>'+a.innerHTML; place(); }
function hide(){ if(cur) cur.classList.remove('mn-on'); cur=null; mn.hidden=true; }
taps.forEach(function(t){ var sm=t.querySelector('details.pub-abs summary'); if(!sm) return;
 sm.addEventListener('click',function(e){ if(!wide.matches) return; e.preventDefault(); if(cur===t) hide(); else show(t); }); });
mn.addEventListener('click',function(e){ if(e.target.closest('.mx')) hide(); });
document.addEventListener('keydown',function(e){ if(e.key==='Escape') hide(); });
window.addEventListener('scroll',place,{passive:true}); window.addEventListener('resize',place);
// --- co-author names become links
taps.forEach(function(t){ var k=t.querySelector('.k'), n=k?k.nextSibling:null, names=[];
 while(n&&!(n.nodeType===1&&n.classList.contains('title'))){ var next=n.nextSibling;
  if(n.nodeType===3){ var txt=n.textContent, qi=txt.indexOf('“'), part=qi>=0?txt.slice(0,qi):txt, rest=qi>=0?txt.slice(qi):'', frag=document.createDocumentFragment();
   part.split(/(,\s*and\s+|,\s*|\s+and\s+)/).forEach(function(s,i){ if(i%2||!s.trim()){ frag.appendChild(document.createTextNode(s)); return; }
    var b=document.createElement('button'); b.type='button'; b.className='au'; b.textContent=s.trim(); b.title='Show papers with '+s.trim(); frag.appendChild(b); names.push(s.trim()); });
   if(rest) frag.appendChild(document.createTextNode(rest)); t.replaceChild(frag,n); if(qi>=0) break; }
  n=next; }
 t.dataset.au='|'+names.join('|')+'|'; });
var bar=document.createElement('div'); bar.id='aub'; bar.hidden=true; bar.setAttribute('aria-live','polite'); first.parentNode.insertBefore(bar,first);
var hint=document.createElement('p'); hint.className='w1-hint'; hint.textContent='Select a co-author’s name to see the papers written together.'; first.parentNode.insertBefore(hint,bar);
function filter(name,from){ var n=0; taps.forEach(function(t){ var hit=!name||t.dataset.au.indexOf('|'+name+'|')>=0; t.classList.toggle('au-hide',!hit); if(hit) n++; });
 [].slice.call(document.querySelectorAll('main section.ybus')).forEach(function(s){ s.classList.toggle('au-hide',!s.querySelector('.tap:not(.au-hide)')); });
 [].slice.call(document.querySelectorAll('button.au')).forEach(function(b){ b.classList.toggle('on',!!name&&b.textContent===name); });
 bar.hidden=!name; if(name){ bar.innerHTML='<span><b>'+n+(n===1?' paper':' papers')+'</b> with '+name.replace(/</g,'&lt;')+'</span><button type="button">Show all papers</button>';
  bar.querySelector('button').addEventListener('click',function(){ filter('',from); }); }
 cur=null; mn.hidden=true; if(from) from.scrollIntoView({block:'center'}); window.dispatchEvent(new Event('resize')); }
var active='';
document.addEventListener('click',function(e){ var b=e.target.closest&&e.target.closest('button.au'); if(!b) return; active=(active===b.textContent)?'':b.textContent; filter(active,b.closest('.tap')); });
})();

(function(){
var main=document.querySelector('main.content'), secs=[].slice.call(main.querySelectorAll('section.ybus')), yr=document.createElement('div'), cur=null;
if(!secs.length) return; yr.id='yr'; yr.setAttribute('aria-hidden','true'); document.body.appendChild(yr);
function place(){ yr.style.right=Math.round(document.documentElement.clientWidth-main.getBoundingClientRect().left+56)+'px'; }
function upd(){ var a=null; secs.forEach(function(s){ if(s.offsetParent===null) return; var h=s.querySelector('h2'); if(h&&h.getBoundingClientRect().bottom<=96) a=s; });
 if(a&&a.getBoundingClientRect().bottom<130) a=null;
 if(a===cur) return; cur=a; if(a){ yr.textContent=a.querySelector('h2').firstChild.textContent.trim(); } yr.classList.toggle('show',!!a); }
window.addEventListener('scroll',function(){ requestAnimationFrame(upd); },{passive:true});
window.addEventListener('resize',function(){ place(); upd(); }); place(); upd();
})();
