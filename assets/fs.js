/* Fullscreen button for the site pages: sits at the end of the page header. */
(function(){
  var d=document,el=d.documentElement;
  if(!(d.fullscreenEnabled||d.webkitFullscreenEnabled))return;
  function add(){
    var top=d.querySelector('header.top');if(!top||top.querySelector('.fsb'))return;
    var b=d.createElement('button');b.type='button';b.className='fsb';
    function label(){var on=d.fullscreenElement||d.webkitFullscreenElement;b.textContent=on?'Exit full screen':'Full screen';b.setAttribute('aria-pressed',on?'true':'false')}
    b.onclick=function(){if(d.fullscreenElement||d.webkitFullscreenElement){(d.exitFullscreen||d.webkitExitFullscreen).call(d)}else{(el.requestFullscreen||el.webkitRequestFullscreen).call(el)}};
    d.addEventListener('fullscreenchange',label);d.addEventListener('webkitfullscreenchange',label);label();
    var nav=top.querySelector('nav');if(nav&&nav.id!=='tabs'){nav.appendChild(b)}else{top.appendChild(b)}
  }
  if(d.readyState==='loading')d.addEventListener('DOMContentLoaded',add);else add();
})();
