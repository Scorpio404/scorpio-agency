(function(){
  var q=document.getElementById('q'), list=document.getElementById('list'),
      chips=[].slice.call(document.querySelectorAll('#filters .chip')),
      items=[].slice.call(list.querySelectorAll('.item')), empty=document.getElementById('empty');
  var topic='all', term='';
  function apply(){
    var shown=0;
    items.forEach(function(it){
      var okT = topic==='all' || it.dataset.topic===topic;
      var okQ = !term || it.dataset.q.indexOf(term)>-1;
      var show = okT && okQ;
      it.style.display = show ? '' : 'none';
      if(show) shown++;
    });
    empty.hidden = shown>0;
  }
  chips.forEach(function(c){ c.addEventListener('click', function(){
    chips.forEach(function(x){x.setAttribute('aria-pressed','false')});
    c.setAttribute('aria-pressed','true'); topic=c.dataset.t; apply();
  });});
  if(q){ var p=new URLSearchParams(location.search).get('q');
    if(p){ q.value=p; term=p; apply(); }
    q.addEventListener('input', function(){ term=q.value.trim(); apply(); });
  }

  var h=(location.hash||'').replace('#','');
  if(h){
    var ch=chips.filter(function(c){return c.dataset.t===h;})[0];
    if(ch){ topic=h; chips.forEach(function(c){c.setAttribute('aria-pressed', c===ch?'true':'false');}); apply(); }
  }
})();