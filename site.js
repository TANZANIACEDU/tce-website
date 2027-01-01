(function(){var r=document.documentElement,b=document.querySelectorAll('[data-set]');
function set(l){r.lang=l;b.forEach(function(x){x.setAttribute('aria-pressed',x.dataset.set===l)});try{localStorage.setItem('tce-lang',l)}catch(e){}}
b.forEach(function(x){x.addEventListener('click',function(){set(x.dataset.set)})});
var s;try{s=localStorage.getItem('tce-lang')}catch(e){}if(s==='sw')set('sw')})();
