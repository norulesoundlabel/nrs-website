/* Consenso cookie + Meta Pixel. Il Pixel parte SOLO dopo "Accetta". */
(function(){
  "use strict";
  var PIXEL_ID = "1803448404227955";
  var KEY = "nrs-consent";
  var lang = function(){ return document.documentElement.lang === "en" ? "en" : "it"; };
  var TXT = {
    it: {t: "Cookie", p: "Usiamo il Meta Pixel (Facebook/Instagram) per misurare le visite e le campagne. Parte solo se accetti; puoi cambiare idea in qualsiasi momento.", y: "Accetta", n: "Rifiuta", m: "Gestisci cookie"},
    en: {t: "Cookies", p: "We use the Meta Pixel (Facebook/Instagram) to measure visits and campaigns. It only runs if you accept; you can change your mind at any time.", y: "Accept", n: "Reject", m: "Manage cookies"}
  };
  function get(){ try{ return localStorage.getItem(KEY); }catch(e){ return null; } }
  function set(v){ try{ localStorage.setItem(KEY, v); }catch(e){} }

  var loaded = false;
  function loadPixel(){
    if(loaded) return; loaded = true;
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version="2.0";n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,"script","https://connect.facebook.net/en_US/fbevents.js");
    window.fbq("init", PIXEL_ID);
    window.fbq("track", "PageView");
  }
  function track(name, params){ if(loaded && window.fbq) window.fbq("trackCustom", name, params || {}); }

  /* Eventi: clic sui link chiave */
  document.addEventListener("click", function(e){
    var a = e.target.closest && e.target.closest("a[href]");
    if(!a || !loaded) return;
    var h = a.href || "", ev = null;
    if(/hypeddit\.com/.test(h)) ev = "PreSaveClick";
    else if(/soundcloud\.com/.test(h)) ev = "SoundCloudClick";
    else if(/spotify\.com/.test(h)) ev = "SpotifyClick";
    else if(/beatport\.com/.test(h)) ev = "BeatportClick";
    else if(/instagram\.com/.test(h)) ev = "InstagramClick";
    else if(/ra\.co/.test(h)) ev = "RAClick";
    else if(/mailto:nrsbooking/.test(h)) ev = "BookingClick";
    if(ev) track(ev, {href: h.slice(0, 120)});
  }, true);
  document.addEventListener("submit", function(e){
    if(e.target && e.target.id === "demoForm") track("DemoSubmit");
  }, true);

  var bar;
  function close(){ if(bar){ bar.remove(); bar = null; } }
  function open(){
    close();
    var c = TXT[lang()];
    bar = document.createElement("div");
    bar.className = "consent"; bar.setAttribute("role", "dialog"); bar.setAttribute("aria-label", c.t);
    var p = document.createElement("p"); p.className = "consent__text"; p.textContent = c.p;
    var row = document.createElement("div"); row.className = "consent__row";
    var no = document.createElement("button"); no.type = "button"; no.className = "consent__btn consent__btn--ghost"; no.textContent = c.n;
    var yes = document.createElement("button"); yes.type = "button"; yes.className = "consent__btn consent__btn--yes"; yes.textContent = c.y;
    no.addEventListener("click", function(){ set("no"); close(); });
    yes.addEventListener("click", function(){ set("yes"); close(); loadPixel(); });
    row.appendChild(no); row.appendChild(yes);
    bar.appendChild(p); bar.appendChild(row);
    document.body.appendChild(bar);
  }

  function init(){
    var v = get();
    if(v === "yes") loadPixel(); else if(v !== "no") open();
    var m = document.getElementById("manageCookies");
    if(m) m.addEventListener("click", function(){ open(); });
    var sw = document.querySelectorAll("[data-lang]");
    sw.forEach(function(b){ b.addEventListener("click", function(){ if(bar) setTimeout(open, 0); }); });
    if(m) m.textContent = TXT[lang()].m;
    sw.forEach(function(b){ b.addEventListener("click", function(){ setTimeout(function(){ if(m) m.textContent = TXT[lang()].m; }, 0); }); });
  }
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
