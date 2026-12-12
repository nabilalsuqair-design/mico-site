(function(){
var M=window.MICO,sel=document.getElementById('secsel'),dyn=document.getElementById('dyn');
function render(i){if(!dyn)return;dyn.innerHTML='';if(i===''){dyn.hidden=true;return;}dyn.hidden=false;
 M.F[i].forEach(function(f,k){var lab=f[0],kind=f[1],opts=f[2];
  if(kind==='note'){var n=document.createElement('div');n.className='note';n.textContent=lab;dyn.appendChild(n);return;}
  if(kind==='store'){var a=document.createElement('a');a.className='btn sm';a.style.marginTop='14px';a.href=M.store;a.target='_blank';a.rel='noopener';a.textContent=M.storebtn;dyn.appendChild(a);return;}
  var q=document.createElement('div');q.className='q';q.textContent=lab;dyn.appendChild(q);
  if(kind==='chips'){var c=document.createElement('div');c.className='chips';c.dataset.label=lab;opts.forEach(function(o){var b=document.createElement('button');b.type='button';b.textContent=o;b.onclick=function(){[].forEach.call(c.children,function(x){x.classList.remove('on')});b.classList.add('on')};c.appendChild(b)});dyn.appendChild(c);}
  else{var el=document.createElement(kind==='area'?'textarea':'input');el.dataset.label=lab;dyn.appendChild(el);}
 });}
if(sel){sel.addEventListener('change',function(){render(sel.value)});
 var m=location.search.match(/[?&]s=(\d)/);if(m){sel.value=m[1];render(m[1]);}}
window.MICOsend=function(e){e.preventDefault();var f=e.target,L=M.labels;
 if(!f.n.value||!f.p.value||sel.value===''){alert(M.err);return false;}
 var lines=[M.req,'',L.n+': '+f.n.value,L.p+': '+f.p.value];if(f.c.value)lines.push(L.c+': '+f.c.value);if(f.d.value)lines.push(L.d+': '+f.d.value);if(f.t.value)lines.push(L.t+': '+f.t.value);lines.push(L.s+': '+M.S[sel.value]);
 [].forEach.call(dyn.querySelectorAll('[data-label]'),function(x){var v=x.classList.contains('chips')?((x.querySelector('.on')||{}).textContent||''):x.value;if(v)lines.push(x.dataset.label+': '+v)});
 var msg=lines.join('\n');if(f.details)f.details.value=msg;window.open('https://wa.me/'+M.phone+'?text='+encodeURIComponent(msg),'_blank');try{fetch('https://formsubmit.co/ajax/info@mico.com.sa',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({_subject:M.req+' - '+M.S[sel.value]+' - '+f.n.value,_template:'table',_captcha:'false',name:f.n.value,phone:f.p.value,city:f.c.value,sector:M.S[sel.value],date:f.d.value,time:f.t.value,lang:f.lang?f.lang.value:'',details:msg})});}catch(_){}if(window.gtag)gtag('event','generate_lead',{sector:M.S[sel.value]});return false;};
document.querySelectorAll('nav a').forEach(function(a){a.addEventListener('click',function(){document.body.classList.remove('open')})});
})();
(function(){document.querySelectorAll('.show').forEach(function(box){var sl=box.querySelectorAll('.sl'),dots=box.querySelectorAll('.dots b');if(sl.length<2)return;var i=0,paused=false;
box.addEventListener('mouseenter',function(){paused=true});box.addEventListener('mouseleave',function(){paused=false});
box.addEventListener('touchstart',function(){paused=true;setTimeout(function(){paused=false},6000)},{passive:true});
setInterval(function(){if(paused||document.hidden)return;sl[i].classList.remove('on');if(dots[i])dots[i].classList.remove('on');i=(i+1)%sl.length;sl[i].classList.add('on');if(dots[i])dots[i].classList.add('on')},4000);});})();
;(function(){var s=document.getElementById('dsel');if(!s)return;var ar=document.documentElement.lang!=='en';var loc=ar?'ar-SA-u-ca-gregory-nu-latn':'en-GB';for(var i=0;i<14;i++){var d=new Date();d.setDate(d.getDate()+i);var t=d.toLocaleDateString(loc,{weekday:'long',day:'numeric',month:'long'});if(i===0)t=(ar?'اليوم - ':'Today - ')+t;if(i===1)t=(ar?'غداً - ':'Tomorrow - ')+t;var o=document.createElement('option');o.value=o.textContent=t;s.appendChild(o);}})();
