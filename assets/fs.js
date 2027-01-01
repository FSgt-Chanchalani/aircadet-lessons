/* Full screen for the site pages, kept across pages.
   Browsers leave full screen whenever a new page loads. So when you choose Full screen, this page
   becomes a full-screen frame and every page you open (lessons, presentations, games) loads inside it:
   full screen stays on until you exit. On exit, the browser goes to the page you were last on. */
(function(){
  var d=document,w=window;
  var framed=false;try{framed=w.top!==w&&!!w.top.__aclShell}catch(e){}
  var canFs=!!(d.fullscreenEnabled||d.webkitFullscreenEnabled);
  if(!framed&&!canFs)return;
  /* the button is a square icon (January 2027): expand, or collapse while in full screen */
  var ICON_IN='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/></svg>';
  var ICON_OUT='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4v5H4M15 4v5h5M20 15h-5v5M4 15h5v5"/></svg>';
  function T(en,fr){return window.ACL_FR?fr:en}
  function fsEl(doc){return doc.fullscreenElement||doc.webkitFullscreenElement}
  function exitFs(doc){(doc.exitFullscreen||doc.webkitExitFullscreen).call(doc)}
  /* the shell lives on the top page */
  var shell=null,frame=null;
  w.__aclShell=true;
  function open(){
    shell=d.createElement('div');shell.id='acl-shell';
    shell.style.cssText='position:fixed;inset:0;z-index:2147483646;background:#fff';
    frame=d.createElement('iframe');frame.src=location.href;frame.title='Air Cadet Lessons';
    frame.setAttribute('allow','fullscreen');frame.setAttribute('allowfullscreen','');
    frame.style.cssText='border:0;width:100%;height:100%;display:block';
    var back=d.createElement('button');back.type='button';var F_=window.ACL_FR;back.textContent=F_?'\u2190 Retour':'\u2190 Back';back.setAttribute('aria-label',F_?'Retour à la page précédente':'Back to the previous page');
    back.style.cssText='position:absolute;left:10px;top:10px;z-index:2;display:none;font:400 13px "Helvetica Neue",Helvetica,Arial,sans-serif;padding:6px 12px;border:0;background:rgba(17,17,17,.72);color:#fff;cursor:pointer';
    back.onclick=function(){try{frame.contentWindow.history.back()}catch(e){}};
    frame.onload=function(){try{d.title=frame.contentDocument.title;var p=frame.contentWindow.location.pathname;back.style.display=/\/lessons\/.+\.(html|pdf)$/.test(p)?'block':'none'}catch(e){back.style.display='block'}};
    shell.appendChild(frame);shell.appendChild(back);d.body.appendChild(shell);
    var go=shell.requestFullscreen||shell.webkitRequestFullscreen;
    var p=go&&go.call(shell);if(p&&p.catch)p.catch(close);
  }
  function close(){
    if(!shell)return;var url=null;
    try{url=frame.contentWindow.location.href}catch(e){}
    shell.remove();shell=null;frame=null;
    if(url&&url!==location.href)location.href=url;
  }
  function onChange(){if(shell&&!fsEl(d))close()}
  d.addEventListener('fullscreenchange',onChange);d.addEventListener('webkitfullscreenchange',onChange);

  function add(){
    var top=d.querySelector('header.top');if(!top||top.querySelector('.fsb'))return;
    var b=d.createElement('button');b.type='button';b.className='fsb';
    function on(){return framed||!!fsEl(d)}
    function label(){var o=on();var t=o?T('Exit full screen','Quitter le plein écran'):T('Full screen','Plein écran');b.innerHTML=o?ICON_OUT:ICON_IN;b.setAttribute('aria-label',t);b.title=t;b.setAttribute('aria-pressed',o?'true':'false')}
    b.onclick=function(){
      if(framed){try{exitFs(w.top.document)}catch(e){}return}
      if(fsEl(d))exitFs(d);else open();
    };
    d.addEventListener('fullscreenchange',label);d.addEventListener('webkitfullscreenchange',label);label();
    var nav=top.querySelector('nav');if(nav&&nav.id!=='tabs'){nav.appendChild(b)}else{top.appendChild(b)}
  }
  if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',add);else add();
})();
