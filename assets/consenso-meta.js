/* Pixel di Meta solo dopo il consenso (25/12/2026). Prima della scelta non parte nessuna richiesta a Meta. */
(function(){
  var K='tp_consenso_meta';
  function leggi(){try{return localStorage.getItem(K)}catch(e){return null}}
  function scrivi(v){try{localStorage.setItem(K,v)}catch(e){}}
  function carica(){
    if(window.fbq)return;
    !function(f,b,e,v,n,t,s){n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    fbq('init','2148799795702547');fbq('track','PageView');
  }
  function togliCookie(){['_fbp','_fbc'].forEach(function(n){['',';domain='+location.hostname,';domain=.'+location.hostname].forEach(function(d){document.cookie=n+'=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/'+d})})}
  function barra(){
    if(document.getElementById('tp-consenso'))return;
    var d=document.createElement('div');d.id='tp-consenso';d.setAttribute('role','dialog');d.setAttribute('aria-label','Scelta sui cookie');
    d.style.cssText='position:fixed;left:16px;right:16px;bottom:16px;max-width:560px;margin:0 auto;z-index:60;background:#fff;color:#1a1f1c;border:1px solid rgba(45,74,58,.25);box-shadow:0 8px 30px rgba(0,0,0,.14);padding:18px 20px;font:15px/1.5 Inter,sans-serif';
    d.innerHTML='<p style="margin:0 0 14px">Con il vostro consenso usiamo un cookie di Meta per misurare le richieste che arrivano dalla pubblicit\u00e0. Se rifiutate, il sito funziona allo stesso modo.</p>';
    [['Rifiuta','no'],['Accetta','si']].forEach(function(x){
      var b=document.createElement('button');b.type='button';b.textContent=x[0];
      b.style.cssText='min-width:120px;min-height:44px;margin-right:10px;border:1px solid #2d4a3a;background:#2d4a3a;color:#fff;font:600 14px Inter,sans-serif;cursor:pointer';
      b.onclick=function(){scrivi(x[1]);d.remove();if(x[1]==='si')carica();else{var era=!!window.fbq;togliCookie();if(era)location.reload()}};d.appendChild(b)});
    document.body.appendChild(d);
  }
  function via(){
    var s=leggi();if(s==='si')carica();else if(s!=='no')barra();
    var p=document.querySelector('footer');
    if(p){var a=document.createElement('button');a.type='button';a.textContent='Preferenze cookie';a.style.cssText='display:block;margin:0 auto;padding:12px;background:none;border:0;color:inherit;font:13px Inter,sans-serif;text-decoration:underline;cursor:pointer';a.onclick=barra;p.appendChild(a)}
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',via);else via();
})();
