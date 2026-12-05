(function(){
  var b=document.querySelector('.burger'),m=document.getElementById('menu');
  function close(){m.classList.remove('open');b.setAttribute('aria-expanded','false');}
  b.addEventListener('click',function(){var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o);});
  m.addEventListener('click',function(e){if(e.target.tagName==='A')close();});
  document.addEventListener('keydown',function(e){if(e.key==='Escape')close();});
  var d=document.getElementById('lb'),i=d.querySelector('img'),c=d.querySelector('p');
  document.querySelectorAll('.cert-open').forEach(function(el){el.addEventListener('click',function(){
    i.src=el.dataset.img;i.alt=el.dataset.title+' certificate';c.textContent=el.dataset.title;d.showModal();});});
  d.addEventListener('click',function(e){if(e.target===d)d.close();});
  var links=[].slice.call(document.querySelectorAll('#menu a[href^="#"]'));
  var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){links.forEach(function(a){
    a.classList.toggle('on',a.getAttribute('href')==='#'+en.target.id);});}});},{rootMargin:'-45% 0px -50% 0px'});
  links.forEach(function(a){var s=document.querySelector(a.getAttribute('href'));if(s)io.observe(s);});
})();
