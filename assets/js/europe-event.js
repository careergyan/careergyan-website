/* Study in Europe Abroad Education Fair-2027 page: hero scene + detail dialogs. Does not touch the registration form. */
(function(){
  var scene=document.getElementById('euScene');if(!scene)return;
  var boxes=[].slice.call(scene.querySelectorAll('.eu-box'));
  var head=scene.querySelector('.eu-head'),pupils=scene.querySelector('.eu-pupils');
  var still=window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if(!still&&'IntersectionObserver'in window){
    scene.classList.add('eu-live');
    // alternate left and right so he looks around at each idea
    var order=['a','e','b','f','c','g','d','h'],queue=[],timer=null,shown=0;
    var rank=function(b){return order.indexOf(b.className.match(/eu-box-(\w)/)[1])};
    var next=function(){
      if(!queue.length){timer=null;return}
      queue.sort(function(x,y){return rank(x)-rank(y)});
      var b=queue.shift(),r=b.getBoundingClientRect(),h=head.getBoundingClientRect();
      var dx=h.left+h.width/2-(r.left+r.width/2),dy=h.top+h.height/3-(r.top+r.height/2),len=Math.hypot(dx,dy)||1;
      b.style.setProperty('--fx',dx*.6+'px');b.style.setProperty('--fy',dy*.6+'px');
      pupils.style.transform='translate('+(-dx/len*3-1.5)+'px,'+(-dy/len*3+1.5)+'px)';
      var t=scene.querySelector('[data-t="'+order[rank(b)]+'"]');if(t)t.classList.add('on');
      b.classList.add('on');
      if(++shown===boxes.length){setTimeout(function(){pupils.style.transform='';scene.classList.add('eu-done')},600);timer=null;return}
      timer=setTimeout(next,420);
    };
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){io.unobserve(e.target);queue.push(e.target)}});
      if(queue.length&&!timer)timer=setTimeout(next,shown?120:900)},{threshold:.25});
    boxes.forEach(function(b){io.observe(b)});
  }

  document.addEventListener('click',function(e){
    var o=e.target.closest('[data-eu-open]');
    if(o){var d=document.getElementById(o.getAttribute('data-eu-open'));if(d&&d.showModal)d.showModal();return}
    var c=e.target.closest('[data-eu-close]');
    if(c){c.closest('dialog').close();return}
    if(e.target.matches&&e.target.matches('dialog.eu-dialog')){var r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close()}
  },true);
})();
