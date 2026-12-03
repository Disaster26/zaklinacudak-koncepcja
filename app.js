// menu na telefonie
(function(){
  var b=document.querySelector('.burger'),m=document.getElementById('menu');
  b.addEventListener('click',function(){var o=m.classList.toggle('otwarte');b.setAttribute('aria-expanded',o)});
  m.addEventListener('click',function(e){if(e.target.tagName==='A'){m.classList.remove('otwarte');b.setAttribute('aria-expanded','false')}});
})();

// karty przesuwane myszą i strzałkami
document.querySelectorAll('.tor').forEach(function(t){
  var x0=0,s0=0,ruch=false,wcisk=false;
  t.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;wcisk=true;ruch=false;x0=e.clientX;s0=t.scrollLeft});
  window.addEventListener('pointermove',function(e){if(!wcisk)return;var d=e.clientX-x0;if(Math.abs(d)>5){ruch=true;t.classList.add('chwyt')}if(ruch)t.scrollLeft=s0-d});
  window.addEventListener('pointerup',function(){if(!wcisk)return;wcisk=false;t.classList.remove('chwyt')});
  t.addEventListener('click',function(e){if(ruch){e.preventDefault();e.stopPropagation();ruch=false}},true);
});
document.querySelectorAll('.strzalki').forEach(function(s){
  var t=document.getElementById(s.dataset.tor),k=s.querySelectorAll('button');
  function krok(){var c=t.querySelector('.karta');return c?c.getBoundingClientRect().width+24:300}
  k[0].onclick=function(){t.scrollBy({left:-krok(),behavior:'smooth'})};
  k[1].onclick=function(){t.scrollBy({left:krok(),behavior:'smooth'})};
});

// kalendarz pokazowy
(function(){
  var dni=document.querySelectorAll('.dzien'),g=document.querySelectorAll('.godz button'),w=document.querySelector('.kal .wybor');
  function opis(){var d=document.querySelector('.dzien[aria-pressed=true]'),h=document.querySelector('.godz button[aria-pressed=true]');w.textContent=h?'Wybrany termin: '+d.dataset.d+', godz. '+h.textContent+' (45 min, Google Meet)':'Wybierz godzinę.'}
  dni.forEach(function(b){b.onclick=function(){dni.forEach(function(x){x.setAttribute('aria-pressed','false')});b.setAttribute('aria-pressed','true');g.forEach(function(x){x.setAttribute('aria-pressed','false')});opis()}});
  g.forEach(function(b){b.onclick=function(){g.forEach(function(x){x.setAttribute('aria-pressed','false')});b.setAttribute('aria-pressed','true');opis()}});
})();
