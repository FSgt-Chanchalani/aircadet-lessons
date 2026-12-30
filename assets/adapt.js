/* adapt.js: changes a slideshow to match what the instructor has.
   The lesson page stores what is missing (localStorage "acl-miss-<EO>") and adds ?miss=a,b to the presentation link.
   For every part of the plan that needs something missing, the slides of that part show the adapted instruction
   on a note, or are left out when the part says skip. Elements can also opt in:
   data-needs="id1 id2"  removed when any is missing;  data-alt="id1 id2"  shown only when any is missing.
   Load it before deck.js so the deck sees the adapted slides. */
(function(){
  var d=document,miss=null,id=((d.title||'').match(/(?:EO|OCOM) (\S+)/)||[])[1]||'';
  try{
    if(window.ACL_MISS)miss=window.ACL_MISS;
    else{var q=new URLSearchParams(location.search).get('miss');
      if(q!==null){miss=q?q.split(','):[];try{localStorage.setItem('acl-miss-'+id,JSON.stringify(miss))}catch(e){}}
      else miss=JSON.parse(localStorage.getItem('acl-miss-'+id)||'[]')}
  }catch(e){miss=[]}
  miss=miss||[];window.ACL_MISSING=miss;
  var has=function(list){return String(list||'').split(/[\s,]+/).some(function(n){return n&&miss.indexOf(n)>=0})};
  var secs=[].slice.call(d.querySelectorAll('section.slide'));
  /* elements that opt in */
  [].slice.call(d.querySelectorAll('[data-needs]')).forEach(function(e){if(has(e.getAttribute('data-needs')))e.remove()});
  [].slice.call(d.querySelectorAll('[data-alt]')).forEach(function(e){if(!has(e.getAttribute('data-alt')))e.remove()});
  if(!miss.length)return;
  /* plan parts */
  var plan=window.ACL_PLAN;
  if(!plan){try{var x=new XMLHttpRequest();x.open('GET',d.documentElement.lang==='fr'?'plan.fr.json':'plan.json',false);x.send();if(x.responseText)plan=JSON.parse(x.responseText)}catch(e){}}
  if(!plan||!plan.parts)return;
  var st=d.createElement('style');st.textContent='.acl-note{position:absolute;left:50%;bottom:10vh;transform:translateX(-50%);z-index:40;max-width:min(80vw,760px);background:rgba(15,15,20,.86);color:#fff;font:600 clamp(14px,1.4vw,20px)/1.3 Barlow,system-ui,sans-serif;padding:10px 16px 10px 14px;border-left:6px solid #ffc94d;pointer-events:none}.acl-note b{color:#ffc94d;font-weight:700;margin-right:8px;text-transform:uppercase;letter-spacing:.08em;font-size:.8em}';
  d.head.appendChild(st);
  var drop=[];
  plan.parts.forEach(function(p){
    if(!p.needs||!p.slides||!p.needs.some(function(n){return miss.indexOf(n)>=0}))return;
    var r=String(p.slides).split(/[–-]/).map(function(n){return parseInt(n,10)}),a=r[0],b=r[1]||r[0];
    for(var i=a;i<=b;i++){var s=secs[i-1];if(!s)continue;
      if(p.skip){drop.push(s);continue}
      if(p.note&&!s.querySelector('.acl-note')&&!s.querySelector('[data-alt]')){var n=d.createElement('div');n.className='acl-note';n.innerHTML='<b>'+(d.documentElement.lang==='fr'?'Adaptée':'Adapted')+'</b>'+p.note.replace(/[<>&]/g,'');s.appendChild(n)}}
  });
  drop.forEach(function(s){s.remove()});
})();

/* Few, big words on the slides: what the instructor says is kept in <aside class="say"> for presenter view and the notes. */
(function(){var st=document.createElement('style');st.textContent=
'aside.say{display:none!important}'+
'section.slide h2{font-size:clamp(30px,min(4.4vw,7.2vh),72px)!important;line-height:1.02!important}'+
'section.slide p.big{font-size:clamp(20px,min(2.5vw,4.2vh),40px)!important;line-height:1.18!important;margin:.25em 0!important}'+
'section.slide p.big b,section.slide p.big strong{font-size:1em!important}'+
'section.slide p.big [data-s]{display:block}'+
'section.slide li.big{font-size:clamp(18px,min(2.15vw,3.7vh),34px)!important;line-height:1.18!important}'+
'section.slide li.big strong{font-size:1em!important}'+
'section.slide .qc .q{font-size:clamp(17px,min(1.9vw,3.3vh),30px)!important}'+
'section.slide .qc .ans{font-size:clamp(16px,min(1.75vw,3vh),27px)!important}';
document.head.appendChild(st)})();
