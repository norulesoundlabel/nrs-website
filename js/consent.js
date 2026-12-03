/* Gestione consenso (GDPR / Linee guida Garante cookie 2021)
   Categorie: tecnici (sempre), media di terze parti (Spotify, SoundCloud, Resident Advisor), misurazione (Meta Pixel).
   Nessun cookie non tecnico né richiesta a terzi prima del consenso. Scelta valida 6 mesi. */
(function(){
  "use strict";
  var PIXEL_ID = "1803448404227955", KEY = "nrs-consent-v2", MAX_AGE = 182 * 864e5;
  var lang = function(){ return document.documentElement.lang === "en" ? "en" : "it"; };
  var T = {
    it: {title: "La tua privacy", p: "Usiamo solo cookie tecnici di default. Con il tuo consenso carichiamo contenuti di terze parti (Spotify, SoundCloud, Resident Advisor) e il Meta Pixel per misurare le campagne. Puoi rifiutare tutto senza perdere l'accesso al sito e cambiare idea quando vuoi.", rej: "Rifiuta tutti", cus: "Personalizza", acc: "Accetta tutti", save: "Salva scelta", tech: "Tecnici (sempre attivi)", techD: "Memorizzano la tua scelta e la lingua.", media: "Contenuti di terze parti", mediaD: "Player Spotify e SoundCloud, widget eventi Resident Advisor.", meas: "Misurazione (Meta Pixel)", measD: "Visite e clic per le campagne su Facebook/Instagram.", more: "Informativa completa", close: "Chiudi e rifiuta", manage: "Gestisci cookie",
      gate: "Contenuto di {v}", gateP: "Caricandolo, {v} può ricevere dati tecnici (es. indirizzo IP) e impostare propri cookie.", once: "Carica solo questo", always: "Accetta contenuti di terze parti", open: "Apri su {v} ↗"},
    en: {title: "Your privacy", p: "By default we only use technical cookies. With your consent we load third-party content (Spotify, SoundCloud, Resident Advisor) and the Meta Pixel to measure campaigns. You can reject everything without losing access to the site and change your mind at any time.", rej: "Reject all", cus: "Customize", acc: "Accept all", save: "Save choice", tech: "Technical (always on)", techD: "Store your choice and language.", media: "Third-party content", mediaD: "Spotify and SoundCloud players, Resident Advisor events widget.", meas: "Measurement (Meta Pixel)", measD: "Visits and clicks for Facebook/Instagram campaigns.", more: "Full notice", close: "Close and reject", manage: "Manage cookies",
      gate: "{v} content", gateP: "By loading it, {v} may receive technical data (e.g. IP address) and set its own cookies.", once: "Load this only", always: "Accept third-party content", open: "Open on {v} ↗"}
  };
  var tx = function(k, v){ return T[lang()][k].replace(/\{v\}/g, v || ""); };

  function read(){
    try{ var c = JSON.parse(localStorage.getItem(KEY)); if(c && c.ts && Date.now() - c.ts < MAX_AGE) return c; }catch(e){}
    return null;
  }
  function write(media, meas){
    var prev = read();
    try{ localStorage.setItem(KEY, JSON.stringify({v: 2, ts: Date.now(), media: !!media, meas: !!meas})); }catch(e){}
    return prev;
  }
  function delFbCookies(){
    var host = location.hostname.split(".");
    for(var i = 0; i < host.length - 1; i++){
      var d = "." + host.slice(i).join(".");
      ["_fbp", "_fbc"].forEach(function(n){ document.cookie = n + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=" + d; });
    }
    ["_fbp", "_fbc"].forEach(function(n){ document.cookie = n + "=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/"; });
  }

  /* ---- Meta Pixel ---- */
  var pixelOn = false;
  function loadPixel(){
    if(pixelOn) return; pixelOn = true;
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version="2.0";n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,"script","https://connect.facebook.net/en_US/fbevents.js");
    window.fbq("init", PIXEL_ID); window.fbq("track", "PageView");
  }
  function track(name, params){ if(pixelOn && window.fbq) window.fbq("trackCustom", name, params || {}); }
  document.addEventListener("click", function(e){
    var a = e.target.closest && e.target.closest("a[href]"); if(!a || !pixelOn) return;
    var h = a.href || "", ev = null;
    if(/hypeddit\.com/.test(h)) ev = "PreSaveClick"; else if(/soundcloud\.com/.test(h)) ev = "SoundCloudClick";
    else if(/spotify\.com/.test(h)) ev = "SpotifyClick"; else if(/beatport\.com/.test(h)) ev = "BeatportClick";
    else if(/instagram\.com/.test(h)) ev = "InstagramClick"; else if(/ra\.co/.test(h)) ev = "RAClick";
    else if(/mailto:nrsbooking/.test(h)) ev = "BookingClick";
    if(ev) track(ev, {href: h.slice(0, 120)});
  }, true);
  document.addEventListener("submit", function(e){ if(e.target && e.target.id === "demoForm") track("DemoSubmit"); }, true);

  /* ---- Embed di terze parti ---- */
  function mk(tag, cls, text){ var n = document.createElement(tag); if(cls) n.className = cls; if(text) n.textContent = text; return n; }
  function doLoad(f){ f.src = f.dataset.consentSrc; f.removeAttribute("data-consent-src"); f.referrerPolicy = "strict-origin-when-cross-origin"; }
  /* Il widget RA prende il focus al caricamento e farebbe scorrere la pagina fino a lui: lo carichiamo solo
     quando è quasi in vista e annulliamo ogni scroll causato dal focus dell'iframe (non dall'utente). */
  var userMoved = false, lastY = 0;
  ["wheel", "touchstart", "keydown", "pointerdown", "mousedown"].forEach(function(ev){ window.addEventListener(ev, function(){ userMoved = true; }, {passive: true, once: true}); });
  window.addEventListener("scroll", function(){ var a = document.activeElement; if(!a || a.tagName !== "IFRAME") lastY = window.scrollY; }, {passive: true});
  window.addEventListener("blur", function(){ setTimeout(function(){
    var a = document.activeElement;
    if(a && a.tagName === "IFRAME" && !userMoved){ a.blur(); window.scrollTo(0, lastY); }
  }, 0); });
  function loadFrame(f){
    if(!f.dataset.consentSrc) return;
    if(f.dataset.vendor === "Resident Advisor" && "IntersectionObserver" in window){
      if(f.dataset.watching) return; f.dataset.watching = "1";
      var io = new IntersectionObserver(function(en){ if(en.some(function(e){ return e.isIntersecting; })){ io.disconnect(); if(f.dataset.consentSrc) doLoad(f); } }, {rootMargin: "250px 0px"});
      io.observe(f);
    } else doLoad(f);
  }
  function gate(f){
    if(f.dataset.gated) return; f.dataset.gated = "1";
    var v = f.dataset.vendor || "terze parti";
    var box = mk("div", "embed-gate"); box.setAttribute("role", "group");
    var h = f.getAttribute("height"); box.style.minHeight = (h && +h > 0 ? Math.min(+h, 380) : 200) + "px";
    box.appendChild(mk("p", "embed-gate__t mono", tx("gate", v)));
    box.appendChild(mk("p", "embed-gate__p", tx("gateP", v)));
    var row = mk("div", "embed-gate__row");
    var once = mk("button", "consent__btn consent__btn--ghost", tx("once")); once.type = "button";
    once.addEventListener("click", function(){ loadFrame(f); f.style.display = ""; box.remove(); });
    var all = mk("button", "consent__btn consent__btn--ghost", tx("always")); all.type = "button";
    all.addEventListener("click", function(){ var c = read() || {}; write(true, !!c.meas); location.reload(); });
    row.appendChild(once); row.appendChild(all); box.appendChild(row);
    if(f.dataset.direct && /^https:\/\//.test(f.dataset.direct)){
      var a = mk("a", "embed-gate__link", tx("open", v)); a.href = f.dataset.direct; a.target = "_blank"; a.rel = "noopener noreferrer"; box.appendChild(a);
    }
    f.style.display = "none"; f.parentNode.insertBefore(box, f);
  }
  function applyEmbeds(c){
    document.querySelectorAll("iframe[data-consent-src]").forEach(function(f){
      if(c && c.media) loadFrame(f); else gate(f);
    });
  }

  /* ---- Banner ---- */
  var bar;
  function close(){ if(bar){ bar.remove(); bar = null; } }
  function decide(media, meas){
    var prev = read(); write(media, meas); close();
    var wasMeas = prev ? prev.meas : false, wasMedia = prev ? prev.media : false;
    if((wasMeas && !meas) || (wasMedia && !media)){ if(wasMeas && !meas) delFbCookies(); location.reload(); return; }
    var c = read(); applyEmbeds(c); if(c.meas) loadPixel();
  }
  function open(){
    close();
    var cur = read() || {media: false, meas: false};
    bar = mk("div", "consent"); bar.setAttribute("role", "dialog"); bar.setAttribute("aria-modal", "false"); bar.setAttribute("aria-label", tx("title"));
    var x = mk("button", "consent__x", "×"); x.type = "button"; x.setAttribute("aria-label", tx("close"));
    x.addEventListener("click", function(){ decide(false, false); });
    var head = mk("p", "consent__title mono", tx("title"));
    var p = mk("p", "consent__text", tx("p") + " ");
    var pl = mk("a", "consent__link", tx("more")); pl.href = "privacy.html"; p.appendChild(pl);
    var panel = mk("div", "consent__panel"); panel.hidden = true;
    function opt(label, desc, checked, disabled){
      var l = mk("label", "consent__opt"); var i = document.createElement("input"); i.type = "checkbox"; i.checked = checked; i.disabled = !!disabled;
      var s = mk("span"); s.appendChild(mk("strong", "", label)); s.appendChild(document.createElement("br")); s.appendChild(mk("small", "", desc));
      l.appendChild(i); l.appendChild(s); panel.appendChild(l); return i;
    }
    opt(tx("tech"), tx("techD"), true, true);
    var im = opt(tx("media"), tx("mediaD"), cur.media), ie = opt(tx("meas"), tx("measD"), cur.meas);
    var row = mk("div", "consent__row");
    var rej = mk("button", "consent__btn", tx("rej")); rej.type = "button"; rej.addEventListener("click", function(){ decide(false, false); });
    var cus = mk("button", "consent__btn", tx("cus")); cus.type = "button";
    var acc = mk("button", "consent__btn", tx("acc")); acc.type = "button"; acc.addEventListener("click", function(){ decide(true, true); });
    cus.addEventListener("click", function(){
      if(panel.hidden){ panel.hidden = false; cus.textContent = tx("save"); }
      else decide(im.checked, ie.checked);
    });
    row.appendChild(rej); row.appendChild(cus); row.appendChild(acc);
    bar.appendChild(x); bar.appendChild(head); bar.appendChild(p); bar.appendChild(panel); bar.appendChild(row);
    document.body.appendChild(bar);
  }

  function init(){
    var c = read();
    applyEmbeds(c);
    if(c && c.meas) loadPixel();
    if(!c && !document.body.classList.contains("legal-page")) open();
    ["manageCookies", "manageCookies2"].forEach(function(id){
      var b = document.getElementById(id);
      if(b){ b.addEventListener("click", open); if(b.className.indexOf("legal__btn") < 0) b.textContent = tx("manage"); }
    });
    document.querySelectorAll("[data-lang]").forEach(function(b){
      b.addEventListener("click", function(){ setTimeout(function(){
        var m = document.getElementById("manageCookies"); if(m) m.textContent = tx("manage");
        if(bar) open();
      }, 0); });
    });
  }
  if(document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
