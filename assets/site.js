/* molzahn.github.io: margin rail, permanent links, cite, upcoming talks, co-author addresses, theme, carousel. */

(function(){
var main=document.querySelector('main.content'), svg=document.getElementById('net'), NS='http://www.w3.org/2000/svg', secs=[], parts=[], ys=[], active=-1;
function el(t,a){var e=document.createElementNS(NS,t); for(var k in a) e.setAttribute(k,a[k]); svg.appendChild(e); return e;}
function build(){
 secs=[].slice.call(main.querySelectorAll('section')).filter(function(x){return x.offsetParent!==null;});
 svg.innerHTML=''; parts=[]; ys=[]; if(!secs.length) return;
 var H=document.documentElement.scrollHeight, sy=window.scrollY, x=Math.round(main.getBoundingClientRect().left-36)+0.5;
 svg.setAttribute('height',H); svg.style.height=H+'px';
 secs.forEach(function(s){ var h=s.querySelector('h1,h2,h3')||s, b=h.getBoundingClientRect(); ys.push(Math.round(b.top+sy+Math.min(16,b.height/2))+0.5); });
 var end=Math.round(secs[secs.length-1].getBoundingClientRect().bottom+sy)+0.5, y0=ys[0];
 // source: generator symbol feeding the rail
 el('circle',{cx:x,cy:y0-27,r:7,'class':'g'}); el('path',{d:'M'+(x-4)+' '+(y0-27)+'c1.3-3.4 2.7-3.4 4 0s2.7 3.4 4 0','class':'g'}); el('path',{d:'M'+x+' '+(y0-20)+'V'+y0,'class':'r'});
 secs.forEach(function(s,i){ var y=ys[i];
  var r=el('path',{d:'M'+x+' '+y+'V'+(i<secs.length-1?ys[i+1]:end),'class':'r'}), t=el('path',{d:'M'+x+' '+y+'H'+(x+26),'class':'r'});
  var k=el('rect',{x:x+8,y:y-3.5,width:7,height:7,'class':'brk'}), b=el('path',{d:'M'+(x+26)+' '+(y-8)+'V'+(y+8),'class':'bar'});
  parts.push([r,t,k,b]); });
 // ground at the end of the rail
 el('path',{d:'M'+(x-6)+' '+end+'h12M'+(x-4)+' '+(end+3)+'h8M'+(x-2)+' '+(end+6)+'h4','class':'g'});
 active=-1; spy();
}
function spy(){ var c=window.scrollY+window.innerHeight*0.35, a=0; ys.forEach(function(y,i){ if(y<=c) a=i; }); if(a===active) return; active=a;
 parts.forEach(function(p,i){ p.forEach(function(e){ e.classList.toggle('on',i===a); }); }); }
window.addEventListener('scroll',function(){ requestAnimationFrame(spy); },{passive:true});
var rt; function later(){ clearTimeout(rt); rt=setTimeout(build,150); }
window.addEventListener('resize',later); window.addEventListener('load',build);
document.querySelectorAll('details').forEach(function(d){ d.addEventListener('toggle',later); });
build();
})();

(function(){ [].slice.call(document.querySelectorAll('main section.ybus .tap[id]')).forEach(function(t){ var k=t.querySelector('.k'); if(!k) return;
 var b=document.createElement('button'); b.type='button'; b.className='pl-c'; b.textContent='# link'; b.setAttribute('aria-label','Copy a permanent link to this paper'); k.appendChild(b);
 b.addEventListener('click',function(){ var u=location.href.split('#')[0]+'#'+t.id; history.replaceState(null,'','#'+t.id);
  function done(){ b.textContent='link copied'; b.classList.add('ok'); setTimeout(function(){ b.textContent='# link'; b.classList.remove('ok'); },1600); }
  if(navigator.clipboard&&navigator.clipboard.writeText) navigator.clipboard.writeText(u).then(done,done); else done(); }); }); })();

(function(){
// 1. cite this
[].slice.call(document.querySelectorAll('main .tap[id] .pub-links')).forEach(function(l){ var t=l.closest('.tap'), b=document.createElement('button'); b.type='button'; b.className='cite pl'; b.textContent='Cite';
 b.setAttribute('aria-label','Copy a formatted citation'); l.appendChild(b);
 b.addEventListener('click',function(){ var c=t.cloneNode(true); [].slice.call(c.querySelectorAll('.k,.pub-links,svg,button.pl-c')).forEach(function(x){ x.remove(); });
  var s=c.textContent.replace(/\s+/g,' ').trim(); function done(){ b.textContent='Citation copied'; b.classList.add('ok'); b.title=s; setTimeout(function(){ b.textContent='Cite'; b.classList.remove('ok'); },1800); }
  if(navigator.clipboard&&navigator.clipboard.writeText) navigator.clipboard.writeText(s).then(done,done); else done(); }); });
// 3. upcoming talks remove themselves after the date
var today=new Date().toISOString().slice(0,10); [].slice.call(document.querySelectorAll('ul.up li[data-until]')).forEach(function(li){ if(li.dataset.until<today) li.remove(); });
var up=document.querySelector('ul.up'); if(up&&!up.children.length){ up.previousElementSibling.remove(); up.remove(); }
// 6. shareable co-author address
function who(){ var m=/^#with=(.+)$/.exec(decodeURIComponent(location.hash)); return m?m[1]:''; }
function apply(){ var w=who(); if(!w) return; var b=[].slice.call(document.querySelectorAll('button.au')).filter(function(x){ return x.textContent===w; })[0]; if(b&&!b.classList.contains('on')) b.click(); }
document.addEventListener('click',function(e){ if(!e.target.closest||!(e.target.closest('button.au')||e.target.closest('#aub'))) return;
 setTimeout(function(){ var on=document.querySelector('button.au.on'); history.replaceState(null,'',on?'#with='+encodeURIComponent(on.textContent):location.pathname); },0); });
setTimeout(apply,0);
// 8. light theme
var nav=document.querySelector('header.mini nav'), root=document.documentElement, pref=null; try{ pref=localStorage.getItem('theme'); }catch(e){}
if(/(^|[#&])light/.test(location.hash)) pref='light'; if(/(^|[#&])dark/.test(location.hash)) pref='dark';
function light(){ return pref==='light'; }
var tb=document.createElement('button'); tb.type='button'; tb.id='th'; if(nav) nav.appendChild(tb);
function paint(){ root.classList.toggle('light',light()); tb.textContent=light()?'Dark':'Light'; tb.setAttribute('aria-label','Switch to the '+(light()?'dark':'light')+' theme'); }
tb.addEventListener('click',function(){ pref=light()?'dark':'light'; try{ localStorage.setItem('theme',pref); }catch(e){} paint(); }); paint();
// 9. group photo carousel: slides on its own every 5 s; click the photo (or arrows, dots, arrow keys) to move by hand
var car=document.getElementById('gcar');
if(car){ var track=car.querySelector('.gtrack'), n=track.children.length, i=0, timer=null,
  still=window.matchMedia('(prefers-reduced-motion: reduce)').matches, dots=[];
 var dbox=car.querySelector('.gdots');
 for(var k=0;k<n;k++){ (function(k){ var d=document.createElement('button'); d.type='button'; d.setAttribute('aria-label','Show photo '+(k+1));
  d.addEventListener('click',function(e){ e.stopPropagation(); go(k,true); }); dbox.appendChild(d); dots.push(d); })(k); }
 function go(k,byHand){ i=(k+n)%n; track.style.transform='translateX('+(-100*i)+'%)';
  dots.forEach(function(d,j){ d.classList.toggle('on',j===i); d.setAttribute('aria-current',j===i?'true':'false'); });
  [].forEach.call(track.children,function(f,j){ f.setAttribute('aria-hidden',j===i?'false':'true'); });
  if(byHand) run(); }
 // plays unless paused with the button (or by reduced motion), hovered, focused from the keyboard, or in a background tab
 var paused=still, hover=false, focus=false, play=car.querySelector('.gplay')||document.createElement('button'); // (a cached older page has no button)
 function run(){ clearInterval(timer); timer=null; if(n>1&&!paused&&!hover&&!focus&&!document.hidden) timer=setInterval(function(){ go(i+1); },5000); }
 function icon(){ play.setAttribute('aria-label',paused?'Play the slideshow':'Pause the slideshow');
  play.innerHTML='<svg viewBox="0 0 16 16" aria-hidden="true"><path d="'+(paused?'M4 2l10 6-10 6z':'M3 2h4v12H3zM9 2h4v12H9z')+'"/></svg>'; }
 play.addEventListener('click',function(e){ e.stopPropagation(); paused=!paused; if(!paused) hover=focus=false; icon(); run(); });
 car.querySelector('.gprev').addEventListener('click',function(e){ e.stopPropagation(); go(i-1,true); });
 car.querySelector('.gnext').addEventListener('click',function(e){ e.stopPropagation(); go(i+1,true); });
 car.addEventListener('click',function(e){ var r=car.getBoundingClientRect(); go(e.clientX-r.left<r.width*0.25?i-1:i+1,true); });
 car.addEventListener('keydown',function(e){ if(e.key==='ArrowLeft'){ go(i-1,true); e.preventDefault(); } if(e.key==='ArrowRight'){ go(i+1,true); e.preventDefault(); } });
 car.addEventListener('mouseenter',function(){ hover=true; run(); }); car.addEventListener('mouseleave',function(){ hover=false; run(); });
 car.addEventListener('focusin',function(e){ focus=e.target.matches(':focus-visible'); run(); });
 car.addEventListener('focusout',function(e){ if(!car.contains(e.relatedTarget)){ focus=false; run(); } });
 document.addEventListener('visibilitychange',run);
 icon(); go(0); run(); }
})();
