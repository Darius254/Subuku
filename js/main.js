(function(){
'use strict';
var $=function(s,c){return(c||document).querySelector(s)},$$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
var header=$('.site-header'),nav=$('#nav'),btn=$('.menu-btn'),top=$('.totop');
function setMenu(open){nav.classList.toggle('open',open);btn.setAttribute('aria-expanded',open)}
btn.addEventListener('click',function(){setMenu(!nav.classList.contains('open'))});
nav.addEventListener('click',function(e){if(e.target.tagName==='A')setMenu(false)});
document.addEventListener('keydown',function(e){if(e.key==='Escape'){setMenu(false);closeLb()}});
window.addEventListener('scroll',function(){var y=window.scrollY;header.classList.toggle('scrolled',y>40);top.hidden=y<600},{passive:true});
top.addEventListener('click',function(){window.scrollTo({top:0})});
$('#yr').textContent=new Date().getFullYear();
// Reveal and active nav
if('IntersectionObserver' in window){
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15});
  $$('.principal,.path,.facts,.uniform,.steps,.form,.news article').forEach(function(el){el.classList.add('reveal');io.observe(el)});
  var links=$$('.nav a[href^="#"]'),so=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting)links.forEach(function(a){a.classList.toggle('active',a.getAttribute('href')==='#'+e.target.id)})})},{rootMargin:'-45% 0px -50% 0px'});
  $$('main section[id]').forEach(function(s){so.observe(s)});
}
// Stats: counts up once real numbers are set in data-count
$$('[data-count]').forEach(function(el){var n=+el.dataset.count;if(!n)return;var t=0;(function step(){t+=Math.ceil(n/40);el.textContent=Math.min(t,n);if(t<n)requestAnimationFrame(step)})()});
// Gallery lightbox
var lb=$('.lightbox'),lbi=$('img',lb),cap=$('figcaption',lb),last;
$$('.gallery button').forEach(function(b){
  var im=new Image();im.onload=function(){b.style.backgroundImage='url('+b.dataset.src+')';b.textContent=''};im.src=b.dataset.src;
  b.textContent='Photo';b.setAttribute('aria-label','Open photo: '+b.dataset.cap);
  b.addEventListener('click',function(){last=b;lbi.src=b.dataset.src;lbi.alt=b.dataset.cap;cap.textContent=b.dataset.cap;lb.hidden=false;$('.lb-close').focus()});
});
function closeLb(){if(!lb.hidden){lb.hidden=true;if(last)last.focus()}}
lb.addEventListener('click',function(e){if(e.target===lb||e.target.className==='lb-close')closeLb()});
// Contact form validation
var form=$('.form');
form.addEventListener('submit',function(e){
  e.preventDefault();var ok=true;
  $$('input,textarea',form).forEach(function(f){
    var m='',v=f.value.trim();
    if(!v)m='Please fill this in.';else if(f.type==='email'&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v))m='Enter a valid email address.';
    f.classList.toggle('bad',!!m);f.nextElementSibling.textContent=m;if(m)ok=false;
  });
  if(ok){$('.ok',form).hidden=false;form.reset()} // connect to Formspree or a backend here
});
})();
