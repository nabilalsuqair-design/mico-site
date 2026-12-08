(function(){
var M=window.MICO,sel=document.getElementById('secsel'),dyn=document.getElementById('dyn');
function render(i){if(!dyn)return;dyn.innerHTML='';if(i===''){dyn.hidden=true;return;}dyn.hidden=false;
 M.F[i].forEach(function(f,k){var lab=f[0],kind=f[1],opts=f[2];
  if(kind==='note'){var n=document.createElement('div');n.className='note';n.textContent=lab;dyn.appendChild(n);return;}
  if(kind==='store'){var a=document.createElement('a');a.className='btn sm';a.style.marginTop='14px';a.href=M.store;a.target='_blank';a.rel='noopener';a.textContent=(M.L==='ar'?'تسوّق مباشرة من المتجر الإلكتروني':'Shop directly from the online store');dyn.appendChild(a);return;}
  var q=document.createElement('div');q.className='q';q.textContent=lab;dyn.appendChild(q);
  if(kind==='chips'){var c=document.createElement('div');c.className='chips';c.dataset.label=lab;opts.forEach(function(o){var b=document.createElement('button');b.type='button';b.textContent=o;b.onclick=function(){[].forEach.call(c.children,function(x){x.classList.remove('on')});b.classList.add('on')};c.appendChild(b)});dyn.appendChild(c);}
  else{var el=document.createElement(kind==='area'?'textarea':'input');el.dataset.label=lab;dyn.appendChild(el);}
 });}
if(sel){sel.addEventListener('change',function(){render(sel.value)});
 var m=location.search.match(/[?&]s=(\d)/);if(m){sel.value=m[1];render(m[1]);}}
window.MICOsend=function(e){e.preventDefault();var f=e.target,L=M.labels;
 if(!f.n.value||!f.p.value||sel.value===''){alert(M.err);return false;}
 var lines=[M.req,'',L.n+': '+f.n.value,L.p+': '+f.p.value];if(f.c.value)lines.push(L.c+': '+f.c.value);lines.push(L.s+': '+M.S[sel.value]);
 [].forEach.call(dyn.querySelectorAll('[data-label]'),function(x){var v=x.classList.contains('chips')?((x.querySelector('.on')||{}).textContent||''):x.value;if(v)lines.push(x.dataset.label+': '+v)});
 window.open('https://wa.me/'+M.phone+'?text='+encodeURIComponent(lines.join('\n')),'_blank');return false;};
document.querySelectorAll('nav a').forEach(function(a){a.addEventListener('click',function(){document.body.classList.remove('open')})});
})();
