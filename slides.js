(function(){document.querySelectorAll('.show').forEach(function(box){var sl=box.querySelectorAll('.sl'),dots=box.querySelectorAll('.dots b');if(sl.length<2)return;var i=0,paused=false;
box.addEventListener('mouseenter',function(){paused=true});box.addEventListener('mouseleave',function(){paused=false});
box.addEventListener('touchstart',function(){paused=true;setTimeout(function(){paused=false},6000)},{passive:true});
setInterval(function(){if(paused||document.hidden)return;sl[i].classList.remove('on');if(dots[i])dots[i].classList.remove('on');i=(i+1)%sl.length;sl[i].classList.add('on');if(dots[i])dots[i].classList.add('on')},4000);});})();
