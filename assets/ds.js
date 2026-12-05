/* Future Tech — design system v1 : mobile navigation */
(function(){
  var head=document.querySelector('header.top');
  var btn=document.getElementById('mbtn');
  if(!head||!btn) return;

  function set(open){
    head.classList.toggle('open',open);
    btn.setAttribute('aria-expanded',open?'true':'false');
    document.body.classList.toggle('mnav-open',open);
  }

  btn.addEventListener('click',function(){
    set(!head.classList.contains('open'));
  });

  head.querySelectorAll('nav a').forEach(function(a){
    a.addEventListener('click',function(){ set(false); });
  });

  document.addEventListener('keydown',function(e){
    if(e.key==='Escape'||e.keyCode===27) set(false);
  });

  document.addEventListener('click',function(e){
    if(!head.classList.contains('open')) return;
    if(head.contains(e.target)) return;
    set(false);
  });

  window.addEventListener('resize',function(){
    if(window.innerWidth>1160) set(false);
  });

  /* language switch inside the panel (the header one is hidden on phones) */
  var lang=document.getElementById('lang');
  var nav=head.querySelector('nav');
  if(lang&&nav){
    var row=document.createElement('div');
    row.className='mnav-lang';
    var clone=document.createElement('button');
    clone.type='button';
    clone.className='lang';
    clone.addEventListener('click',function(){
      lang.click();
      setTimeout(sync,80);
    });
    function sync(){ clone.textContent=lang.textContent||''; }
    row.appendChild(clone);
    nav.appendChild(row);
    try{
      new MutationObserver(sync).observe(lang,{childList:true,subtree:true,characterData:true});
    }catch(e){}
    sync();
  }
})();
