/* Pagine legali: italiano di default, inglese con ?lang=en o dal selettore. Senza JS restano entrambe. */
(function(){
  "use strict";
  var q = new URLSearchParams(location.search).get("lang");
  var lang = q === "en" ? "en" : "it";
  function set(l, push){
    lang = l; document.documentElement.lang = l;
    document.querySelectorAll(".legal__doc").forEach(function(a){ a.hidden = a.lang !== l; });
    var sep = document.querySelector(".legal__sep"); if(sep) sep.hidden = true;
    document.querySelectorAll("[data-legal-lang]").forEach(function(b){ b.classList.toggle("is-active", b.dataset.legalLang === l); b.setAttribute("aria-pressed", String(b.dataset.legalLang === l)); });
    if(push){ var u = new URL(location.href); u.searchParams.set("lang", l); u.hash = ""; history.replaceState({}, "", u); window.scrollTo(0, 0); }
  }
  document.querySelectorAll("[data-legal-lang]").forEach(function(b){ b.addEventListener("click", function(){ set(b.dataset.legalLang, true); }); });
  set(lang, false);
  if(location.hash){ var t = document.getElementById(location.hash.slice(1)); if(t) t.scrollIntoView(); }
})();
