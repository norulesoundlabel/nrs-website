/* ============================================================
   NO RULES SOUND — RENDER
   Legge NRS_DATA (da data.js) e popola la pagina.
   Non serve modificare questo file per aggiornare i contenuti:
   per quello c'è js/data.js
   ============================================================ */
(function(){
  const D = window.NRS_DATA;
  if(!D){ console.error("NRS_DATA non trovato: controlla che data.js sia caricato prima di main.js"); return; }
  const S = window.NRS_SECURITY;
  if(!S) return;
  // Reject unsafe schemes before any content is rendered.
  Object.keys(D.socials || {}).forEach(key => { D.socials[key] = S.httpsURL(D.socials[key]); });
  const prox = u => (u && /^https:\/\/(i[12]\.sndcdn\.com|hypeddit-gates-prod\.s3\.amazonaws\.com)\//.test(u)) ? "/api/img?u=" + encodeURIComponent(u) : u;
  (D.roster || []).forEach(artist => {
    ["soundcloud", "instagram", "beatport", "spotify"].forEach(key => { artist[key] = S.httpsURL(artist[key]); });
    artist.image = /^assets\/rebrand\/[a-z0-9-]+\.webp$/.test(artist.image || "") ? artist.image : prox(S.httpsURL(artist.image));
  });
  D.presaves = (Array.isArray(D.presaves) ? D.presaves : []).map(x => ({...x, url: S.httpsURL(x.url), cover: prox(S.httpsURL(x.cover))}));
  if(D.newsletter) D.newsletter.fallbackUrl = S.httpsURL(D.newsletter.fallbackUrl);
  if(D.contact){ D.contact.email = S.email(D.contact.email); D.contact.bookingEmail = S.email(D.contact.bookingEmail); }

  const $ = (sel, ctx) => (ctx || document).querySelector(sel);
  const el = (tag, cls, html) => {
    const e = document.createElement(tag);
    if(cls) e.className = cls;
    if(html !== undefined) e.textContent = html;
    return e;
  };
  const escapeHtml = (s) => String(s || ""); // Content is rendered with textContent.

  const COPY = {
    it: {
      menuOpen: "Apri menu", languageLabel: "Lingua",
      navReleases: "Uscite", navContacts: "Contatti",
      heroRoster: "Scopri il roster", heroReleases: "Ultime uscite",
      artistsTitle: "Gli artisti", catalogLabel: "Catalogo", releasesTitle: "Ultime uscite",
      listenLabel: "Ascolta", playlistText: "Tutte le tracce NRS in un unico posto. Seguila per non perdere nessuna uscita.",
      comingLabel: "In arrivo", presaveText: "Qui trovi le prossime uscite. Salvale ora e ascoltale appena escono.", stayConnected: "Resta connesso",
      newsletterText: "Nuove uscite, date live e drop in anteprima, dritti in inbox. Niente spam, promesso — no rules, ma questa la rispettiamo.",
      footerTag: "No Rules Sound — Italian Hard Bounce & Hard Techno collective.",
      followLabel: "Seguici", rights: "Tutti i diritti riservati.",
      rosterNumber: "ROSTER Nº", booking: "Booking", bookable: "Bookable", bookingArtists: "Artists", productionTeam: "Team Production", bookingSupport: "Per disponibilità e booking, scrivici direttamente.", bookingAll: "Richiedi booking", presaveNow: "Pre-save ora", navEvents: "Eventi", eventsLabel: "Dal vivo", eventsTitle: "Eventi", eventsText: "Le prossime date NRS, sempre aggiornate da Resident Advisor.",
      noPresave: "Nessuna uscita in pre-save al momento. Torna presto — o seguici sui social per essere avvisato.",
      subscribe: "Iscriviti alla newsletter",
      noSoundcloud: "Account SoundCloud non collegato: aggiungi il link in js/data.js → socials.soundcloud.",
      readMore: "Leggi tutto", readLess: "Chiudi",
      noSpotify: "Playlist non ancora collegata: aggiungi il link in js/data.js → socials.spotify (o spotifyPlaylistEmbedUrl per una playlist specifica)."
    },
    en: {
      menuOpen: "Open menu", languageLabel: "Language",
      navReleases: "Releases", navContacts: "Contact",
      heroRoster: "Discover the roster", heroReleases: "Latest releases",
      artistsTitle: "The artists", catalogLabel: "Catalogue", releasesTitle: "Latest releases",
      listenLabel: "Listen", playlistText: "All NRS tracks in one place. Follow the playlist and never miss a release.",
      comingLabel: "Coming soon", presaveText: "Find the next releases here. Save them now and listen as soon as they drop.", stayConnected: "Stay connected",
      newsletterText: "New releases, live dates and early drops, straight to your inbox. No spam, promise — no rules, but we respect this one.",
      footerTag: "No Rules Sound — Italian Hard Bounce & Hard Techno collective.",
      followLabel: "Follow us", rights: "All rights reserved.",
      rosterNumber: "ROSTER NO.", booking: "Booking", bookable: "Bookable", bookingArtists: "Artists", productionTeam: "Production Team", bookingSupport: "For availability and booking, contact us directly.", bookingAll: "Request booking", presaveNow: "Pre-save now", navEvents: "Events", eventsLabel: "Live", eventsTitle: "Events", eventsText: "The next NRS dates, always up to date from Resident Advisor.",
      noPresave: "There are no releases available for pre-save right now. Check back soon — or follow us on social media for updates.",
      subscribe: "Join the newsletter",
      noSoundcloud: "SoundCloud is not connected yet: add the link in js/data.js → socials.soundcloud.",
      readMore: "Read more", readLess: "Close",
      noSpotify: "The playlist is not connected yet: add the link in js/data.js → socials.spotify (or use spotifyPlaylistEmbedUrl for a specific playlist)."
    }
  };
  const requestedLang = new URLSearchParams(location.search).get("lang");
  Object.assign(COPY.it, {
    demoEyebrow: "Il prossimo suono è il tuo", demoCopy: "Hai una traccia che non vuole stare in silenzio? Faccela ascoltare.",
    demoHint: "Link SoundCloud pubblico o privato. Per le tracce private, copia il link segreto completo da «Condividi».",
    demoFormTitle: "01 / La tua demo", demoArtist: "Nome artista", demoTrack: "Titolo della traccia", demoLink: "Link SoundCloud",
    demoLinkHelp: "Il link privato deve includere il codice segreto. Non verrà pubblicato sul sito.",
    demoMessage: "Due parole sulla traccia (facoltativo)", demoSubmit: "Prepara la mail ↗",
    demoDelivery: "Si aprirà la tua app email con la demo pronta da inviare. Nessun invio automatico.",
    demoInvalid: "Inserisci un link HTTPS di SoundCloud valido.",
    demoReady: "Mail preparata. Completa l’invio nella tua app email. Se non si apre, scrivi all’indirizzo qui sopra con il link della demo."
  });
  Object.assign(COPY.en, {
    demoEyebrow: "Your sound comes next", demoCopy: "Got a track that refuses to stay quiet? Let us hear it.",
    demoHint: "Public or private SoundCloud link. For private tracks, copy the full secret link from ‘Share’.",
    demoFormTitle: "01 / Your demo", demoArtist: "Artist name", demoTrack: "Track title", demoLink: "SoundCloud link",
    demoLinkHelp: "Private links must include the secret code. Your link will not be published on the site.",
    demoMessage: "A few words about your track (optional)", demoSubmit: "Prepare email ↗",
    demoDelivery: "Your email app will open with the demo ready to send. Nothing is sent automatically.",
    demoInvalid: "Enter a valid HTTPS SoundCloud link.",
    demoReady: "Email prepared. Send it from your email app. If it does not open, email the address above with your demo link."
  });
  let currentLang = requestedLang === "en" ? "en" : "it";
  const t = key => COPY[currentLang][key] || COPY.it[key] || key;

  /* ---------- HERO / ABOUT ---------- */
  if ($("#heroEyebrow")) $("#heroEyebrow").textContent = D.label.tagline || "";
  if ($("#heroTitle")) $("#heroTitle").textContent = D.label.name || "NO RULES SOUND";
  if ($("#heroSub")) $("#heroSub").textContent = D.label.subtagline || "";
  if ($("#aboutText")) $("#aboutText").textContent = D.label.about || "";
  document.title = (D.label.name || "NO RULES SOUND") + " — Hard Bounce / Hard Techno Collective";

  /* ---------- SOCIAL PILLS (about + footer) ---------- */
  function buildSocialRow(container){
    if(!container) return;
    const map = [
      ["soundcloud", "SoundCloud"],
      ["instagram", "Instagram"],
      ["spotify", "Spotify"],
      ["beatport", "Beatport"],
      ["tiktok", "TikTok"],
      ["facebook", "Facebook"],
      ["youtube", "YouTube"],
      ["bandcamp", "Bandcamp"]
    ];
    map.forEach(([key, label]) => {
      const url = D.socials && D.socials[key];
      if(url){
        const a = el("a", "social-pill", label);
        a.href = url; a.target = "_blank"; a.rel = "noopener";
        container.appendChild(a);
      }
    });
  }
  buildSocialRow($("#socialRow"));
  buildSocialRow($("#footerSocialRow"));
  document.querySelectorAll("#socialRow, #footerSocialRow").forEach(r => r.style.setProperty("--n", r.children.length));

  /* ---------- ROSTER ---------- */
  const artistsGrid = $("#artistsGrid");
  const productionGrid = $("#productionGrid");
  if((artistsGrid || productionGrid) && Array.isArray(D.roster)){
    D.roster.forEach(artist => {
      const card = el("article", artist.bookable ? "artist-card" : "artist-card producer-card");

      const top = el("div", "artist-card__top");

      const monogram = el("div", "artist-card__mono", escapeHtml((artist.name || "?").trim().charAt(0)));
      if(artist.image){
        const frame = el("div", "artist-card__photo-frame");
        const img = document.createElement("img");
        img.src = artist.image;
        img.alt = artist.name || "";
        img.loading = "lazy";
        img.className = "artist-card__photo";
        // Se l'immagine non si carica (link cambiato/rimosso), torna al monogramma: mai un'icona rotta.
        img.onerror = function(){ frame.replaceWith(monogram); };
        frame.appendChild(img);
        top.appendChild(frame);
        img.decoding = "async";
        img.width = 500; img.height = 500;
        // Use the curated photo; do not issue one oEmbed request per artist/visit.
      } else {
        top.appendChild(monogram);
      }
      const idTag = el("span", "artist-card__id mono");
      idTag.dataset.catalogNo = artist.catalogNo || "—";
      top.appendChild(idTag);

      card.appendChild(top);
      if(artist.bookable){
        const status = el("span", "artist-card__status mono");
        status.dataset.copyKey = "bookable";
        card.appendChild(status);
      }
      /* Chopsic non ha Ø e Č: le disegniamo con la lettera base + segno in CSS, così restano nello stile del font. */
      const nameEl = el("h3", "artist-card__name");
      let arSpan = null;
      Array.from(artist.name).forEach(ch => {
        if(/[\u0600-\u06FF]/.test(ch)){
          if(!arSpan){ arSpan = el("span", "ar"); nameEl.appendChild(arSpan); }
          arSpan.appendChild(document.createTextNode(ch));
          return;
        }
        arSpan = null;
        if(ch === "Ø" || ch === "Č"){ nameEl.appendChild(el("span", "gx " + (ch === "Ø" ? "gx--slash" : "gx--caron"), ch === "Ø" ? "O" : "C")); }
        else nameEl.appendChild(document.createTextNode(ch));
      });
      if(/[\u0600-\u06FF]/.test(artist.name)) nameEl.classList.add("is-oneline");
      nameEl.setAttribute("aria-label", artist.name);
      if(/[ØČ]/.test(artist.name)) nameEl.classList.add("is-special");
      if(artist.name.replace(/[^A-Za-zØČ]/g, "").length <= 6) nameEl.classList.add("is-short");
      card.appendChild(nameEl);
      card.appendChild(el("p", "artist-card__genre mono", escapeHtml(artist.genre)));
      const bio = el("p", "artist-card__bio", escapeHtml(artist.bio));
      bio.dataset.it = artist.bio || "";
      bio.dataset.en = artist.bioEn || artist.bio || "";
      card.appendChild(bio);
      const more = el("button", "artist-card__more mono");
      more.type = "button";
      more.setAttribute("aria-expanded", "false");
      more.dataset.copyKey = "readMore";
      more.addEventListener("click", () => {
        const open = card.classList.toggle("is-open");
        more.setAttribute("aria-expanded", String(open));
        more.dataset.copyKey = open ? "readLess" : "readMore";
        more.textContent = t(more.dataset.copyKey);
      });
      card.appendChild(more);

      const links = el("div", "artist-card__links");
      if(artist.soundcloud){
        const a = el("a", "", "SoundCloud"); a.href = artist.soundcloud; a.target="_blank"; a.rel="noopener";
        links.appendChild(a);
      }
      if(artist.instagram){
        const a = el("a", "", "Instagram"); a.href = artist.instagram; a.target="_blank"; a.rel="noopener";
        links.appendChild(a);
      }
      if(artist.beatport){
        const a = el("a", "", "Beatport"); a.href = artist.beatport; a.target="_blank"; a.rel="noopener";
        links.appendChild(a);
      }
      if(artist.spotify){
        const a = el("a", "", "Spotify"); a.href=artist.spotify; a.target="_blank"; a.rel="noopener noreferrer";
        links.appendChild(a);
      }
      if(links.children.length) card.appendChild(links);

      if(artist.bookable && D.contact && D.contact.bookingEmail){
        const booking = el("a", "artist-card__booking", "BOOK NOW");
        booking.href = "mailto:" + D.contact.bookingEmail + "?subject=" + encodeURIComponent("Booking request — " + (artist.name || "NRS artist"));
        card.appendChild(booking);
      }

      const targetGrid = artist.bookable ? artistsGrid : productionGrid;
      if(targetGrid) targetGrid.appendChild(card);
    });
  }

  const rosterBookingCta = $("#rosterBookingCta");
  if(rosterBookingCta && D.contact && D.contact.bookingEmail){
    rosterBookingCta.href = "mailto:" + D.contact.bookingEmail + "?subject=" + encodeURIComponent("Booking request — No Rules Sound");
  }

  /* ---------- RELEASES (player live, sempre aggiornato da SoundCloud) ----------
     Non legge più js/data.js: mostra sempre i brani reali più recenti
     caricati sull'account SoundCloud della label (socials.soundcloud),
     tramite il player "stream" ufficiale di SoundCloud. Zero manutenzione:
     appena caricate un brano nuovo su SoundCloud, compare qui da solo. */
  const releasesWrap = $("#releasesList");
  if(releasesWrap){
    const labelSoundcloud = D.socials && D.socials.soundcloud;
    if(labelSoundcloud){
      const tracksUrl = labelSoundcloud.replace(/\/+$/, "") + "/tracks";
      const iframe = document.createElement("iframe");
      iframe.loading = "lazy";
      iframe.width = "100%";
      iframe.height = "450";
      iframe.style.border = "0";
      iframe.allow = "autoplay";
      iframe.dataset.consentSrc = "https://w.soundcloud.com/player/?url=" + encodeURIComponent(tracksUrl) +
        "&color=%23ff2a2a&auto_play=false&hide_related=true&show_comments=false&show_user=true&show_reposts=false&visual=false";
      iframe.dataset.vendor = "SoundCloud"; iframe.dataset.direct = labelSoundcloud; iframe.title = "SoundCloud — No Rules Sound";
      releasesWrap.appendChild(iframe);
    } else {
      const message = el("p", "split__text");
      message.dataset.copyKey = "noSoundcloud";
      releasesWrap.appendChild(message);
    }
  }

  /* ---------- SPOTIFY EMBED (playlist, o pagina artista NRS come fallback) ---------- */
  // Trasforma un normale link open.spotify.com/... nell'equivalente embed.
  function toSpotifyEmbedSrc(url){
    if(!url) return null;
    try{
      const u = new URL(url);
      return S.spotify(u.href);
    } catch(e){ return null; }
  }

  const spotifyWrap = $("#spotifyEmbedWrap");
  if(spotifyWrap){
    const embedSrc = toSpotifyEmbedSrc(D.spotifyPlaylistEmbedUrl || (D.socials && D.socials.spotify));
    if(embedSrc){
      const iframe = document.createElement("iframe");
      iframe.dataset.consentSrc = embedSrc;
      iframe.dataset.vendor = "Spotify"; iframe.dataset.direct = (D.socials && D.socials.spotify) || "https://open.spotify.com"; iframe.title = "Spotify — No Rules Sound";
      iframe.width = "100%";
      iframe.height = "380";
      iframe.style.border = "0";
      iframe.loading = "lazy";
      iframe.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
      spotifyWrap.appendChild(iframe);
    } else {
      const message = el("p", "split__text");
      message.dataset.copyKey = "noSpotify";
      spotifyWrap.appendChild(message);
    }
  }

  /* ---------- PRE-SAVE ----------
     Link fisso Hypeddit (D.presaveUrl): lo aggiornate su Hypeddit e il sito legge da solo
     titolo e copertina tramite /api/presave. Se la lettura fallisce, resta il bottone al link. */
  const presaveBox = $("#presaveBox");
  if(presaveBox){
    const live = S.httpsURL(D.presaveUrl);
    const ts = x => { const d = x.releaseDate ? new Date(x.releaseDate + "T23:59:59") : null; return d && !isNaN(d) ? d.getTime() : Infinity; };
    const manual = D.presaves.filter(x => x.url && ts(x) >= Date.now()).sort((a, b) => ts(a) - ts(b))[0];
    const draw = (item, link) => {
      presaveBox.textContent = "";
      const meta = el("div", "presave-box__meta");
      if(item.cover){
        const cover = document.createElement("img");
        cover.className = "presave-box__cover";
        cover.src = item.cover; cover.alt = item.title || ""; cover.width = 400; cover.height = 400;
        cover.decoding = "async"; cover.referrerPolicy = "no-referrer";
        cover.addEventListener("error", () => cover.remove());
        meta.appendChild(cover);
      }
      meta.appendChild(el("p", "presave-box__track mono", item.title || "PRE-SAVE"));
      if(item.artist) meta.appendChild(el("p", "presave-box__artist mono", item.artist));
      presaveBox.appendChild(meta);
      const a = el("a", "btn btn--primary btn--full");
      a.dataset.copyKey = "presaveNow";
      a.href = link; a.target = "_blank"; a.rel = "noopener";
      presaveBox.appendChild(a);
      a.textContent = t("presaveNow");
    };
    if(live){
      draw({}, live);
      presaveBox.classList.add("is-loading");
      fetch("/api/presave", {headers: {Accept: "application/json"}})
        .then(r => r.ok ? r.json() : Promise.reject())
        .then(d => { if(d && d.ok) draw({title: String(d.track || d.title || ""), artist: String(d.artist || ""), cover: prox(S.httpsURL(d.cover))}, live); })
        .catch(() => {})
        .finally(() => presaveBox.classList.remove("is-loading"));
    } else if(manual){
      draw({title: manual.trackTitle, cover: manual.cover}, manual.url);
    } else {
      const meta = el("div", "presave-box__meta");
      meta.appendChild(el("p", "presave-box__track mono", "???"));
      presaveBox.appendChild(meta);
      const ph = el("span", "btn btn--primary btn--full is-disabled", "???");
      ph.setAttribute("aria-disabled", "true");
      presaveBox.appendChild(ph);
    }
  }

  /* ---------- SEO: roster come dati strutturati (si aggiorna da data.js) ---------- */
  try{
    const people = (D.roster || []).map(a => {
      const same = [a.soundcloud, a.instagram, a.beatport, a.spotify].map(x => S.httpsURL(x)).filter(Boolean);
      return {"@type": "MusicGroup", name: a.name, genre: a.genre, description: a.bio, sameAs: same,
        memberOf: {"@id": "https://norulesound.com/#organization"}};
    });
    if(people.length){
      const tag = document.createElement("script");
      tag.type = "application/ld+json";
      tag.textContent = JSON.stringify({"@context": "https://schema.org", "@type": "ItemList", name: "Roster No Rules Sound", itemListElement: people.map((p, i) => ({"@type": "ListItem", position: i + 1, item: p}))});
      document.head.appendChild(tag);
    }
  }catch(e){}

  /* ---------- NEWSLETTER (beehiiv) ---------- */
  const nlWrap = $("#newsletterFormWrap");
  if(nlWrap){
    const nl = D.newsletter || {};
    if(nl.beehiivPublicationId){
      const iframe = document.createElement("iframe");
      iframe.src = "https://embeds.beehiiv.com/" + encodeURIComponent(nl.beehiivPublicationId) + "?slim=true";
      iframe.setAttribute("data-test-id", "beehiiv-embed");
      iframe.height = "52";
      iframe.frameBorder = "0";
      iframe.scrolling = "no";
      iframe.style.margin = "0";
      iframe.style.borderRadius = "0px";
      iframe.style.backgroundColor = "transparent";
      iframe.style.width = "100%";
      iframe.style.maxWidth = "440px";
      iframe.style.marginTop = "1.6rem";
      nlWrap.appendChild(iframe);
    } else if(nl.fallbackUrl){
      const a = el("a", "btn btn--primary");
      a.dataset.copyKey = "subscribe";
      a.href = nl.fallbackUrl; a.target = "_blank"; a.rel = "noopener";
      a.style.marginTop = "1.6rem";
      a.style.display = "inline-block";
      nlWrap.appendChild(a);
    } else {
      const p = el("p", "nl-fallback");
      const email = (D.contact && D.contact.email) || "";
      p.textContent = "Newsletter: ";
      if(email){
        const link = document.createElement("a");
        link.textContent = email;
        link.href = "mailto:" + email + "?subject=Newsletter";
        p.appendChild(link);
      }
      nlWrap.appendChild(p);
    }
  }

  /* ---------- CONTATTI / FOOTER ---------- */
  function contactLink(selector, address, subject){
    const container = $(selector);
    if(!container) return;
    if(!address){ container.textContent = "—"; return; }
    const link = document.createElement("a");
    link.textContent = address;
    link.href = "mailto:" + address + "?subject=" + encodeURIComponent(subject);
    container.replaceChildren(link);
  }
  contactLink("#footerEmail", D.contact && D.contact.email, "No Rules Sound — Info");
  contactLink("#footerBooking", D.contact && D.contact.bookingEmail, "Booking request — No Rules Sound");
  if($("#year")) $("#year").textContent = new Date().getFullYear();

  /* ---------- LINGUA IT / EN ---------- */
  function applyLanguage(lang, updateUrl){
    currentLang = lang === "en" ? "en" : "it";
    document.documentElement.lang = currentLang;

    document.querySelectorAll("[data-i18n]").forEach(node => {
      node.textContent = t(node.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(node => {
      node.setAttribute("aria-label", t(node.dataset.i18nAria));
    });
    document.querySelectorAll("[data-copy-key]").forEach(node => {
      node.textContent = t(node.dataset.copyKey);
    });
    document.querySelectorAll("[data-lang]").forEach(button => {
      button.setAttribute("aria-pressed", button.dataset.lang === currentLang ? "true" : "false");
    });
    document.querySelectorAll(".artist-card__id[data-catalog-no]").forEach(node => {
      node.textContent = t("rosterNumber") + node.dataset.catalogNo;
    });
    document.querySelectorAll(".artist-card__bio").forEach(node => {
      node.textContent = node.dataset[currentLang] || node.dataset.it || "";
    });

    if($("#heroEyebrow")) $("#heroEyebrow").textContent = currentLang === "en" ? (D.label.taglineEn || D.label.tagline) : D.label.tagline;
    if($("#heroSub")) $("#heroSub").textContent = currentLang === "en" ? (D.label.subtaglineEn || D.label.subtagline) : D.label.subtagline;
    if($("#aboutText")) $("#aboutText").textContent = currentLang === "en" ? (D.label.aboutEn || D.label.about) : D.label.about;

    const description = currentLang === "en"
      ? "No Rules Sound (NRS): Italian Hard Bounce and Hard Techno collective and label, born from car parks turned into dance floors. Roster, releases, events and demo drop."
      : "No Rules Sound (NRS): collettivo ed etichetta italiana di Hard Bounce e Hard Techno, nata dai parcheggi trasformati in dancefloor. Roster, uscite, eventi e demo.";
    const metaDescription = document.querySelector('meta[name="description"]');
    const ogDescription = document.querySelector('meta[property="og:description"]');
    if(metaDescription) metaDescription.content = description;
    if(ogDescription) ogDescription.content = description;

    if(updateUrl){
      const url = new URL(location.href);
      if(currentLang === "en") url.searchParams.set("lang", "en");
      else url.searchParams.delete("lang");
      history.replaceState({}, "", url);
    }
  }

  document.querySelectorAll("[data-lang]").forEach(button => {
    button.addEventListener("click", () => applyLanguage(button.dataset.lang, true));
  });
  applyLanguage(currentLang, false);
  document.querySelectorAll('a[target="_blank"]').forEach(link => { link.rel = "noopener noreferrer"; });
  document.querySelectorAll("iframe").forEach(frame => {
    if(!frame.title) frame.title = "Newsletter";
    frame.referrerPolicy = "strict-origin-when-cross-origin";
  });

  /* ---------- NAV MOBILE TOGGLE ---------- */
  const demoForm = $("#demoForm");
  if(demoForm){
    const linkInput = demoForm.elements.link;
    linkInput.addEventListener("input", () => linkInput.setCustomValidity(""));
    demoForm.addEventListener("submit", event => {
      event.preventDefault();
      let link;
      try { link = new URL(linkInput.value.trim()); } catch { /* validated below */ }
      if(!link || !S.httpsURL(link.href, ["soundcloud.com", "www.soundcloud.com", "on.soundcloud.com"]) || link.pathname === "/"){
        linkInput.setCustomValidity(t("demoInvalid"));
        linkInput.reportValidity();
        return;
      }
      if(!demoForm.reportValidity() || !D.contact.bookingEmail) return;
      const fields = new FormData(demoForm);
      const body = ["NRS — DEMO DROP", "", "Artist: " + fields.get("artist"), "Email: " + fields.get("email"), "Track: " + fields.get("track"), "SoundCloud: " + link.href, "", fields.get("message")].join("\n");
      $("#demoStatus").dataset.i18n = "demoReady";
      $("#demoStatus").textContent = t("demoReady");
      location.href = "mailto:" + D.contact.bookingEmail + "?subject=" + encodeURIComponent("DEMO — " + fields.get("artist") + " — " + fields.get("track")) + "&body=" + encodeURIComponent(body);
    });
  }

  /* ---------- NAV MOBILE TOGGLE ---------- */
  const navToggle = $("#navToggle");
  const navLinks = $("#navLinks");
  if(navToggle && navLinks){
    navToggle.setAttribute("aria-controls", "navLinks");
    document.addEventListener("keydown", event => {
      if(event.key === "Escape" && navLinks.classList.contains("is-open")){
        navLinks.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
        navToggle.focus();
      }
    });
    navToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
      navLinks.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    }));
  }

  /* ---------- NAV: SEZIONE ATTIVA ---------- */
  const navSectionLinks = [...document.querySelectorAll('.nav__links a[href^="#"]')];
  if("IntersectionObserver" in window && navSectionLinks.length){
    const sectionLinkMap = new Map(navSectionLinks.map(link => [link.getAttribute("href"), link]));
    const navObserver = new IntersectionObserver(entries => {
      const current = entries.filter(entry => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if(!current) return;
      navSectionLinks.forEach(link => link.classList.toggle("is-active", link === sectionLinkMap.get("#" + current.target.id)));
    }, { rootMargin: "-35% 0px -55%", threshold: [0.01, 0.25, 0.6] });
    document.querySelectorAll("#top, #chi-siamo, #roster, #uscite, #playlist, #eventi, #demo-drop, #newsletter, #contatti").forEach(section => navObserver.observe(section));
  }

  /* ---------- MICRO-ANIMAZIONI ---------- */
  if("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches){
    document.documentElement.classList.add("is-animated");
    requestAnimationFrame(() => document.documentElement.classList.add("is-loaded"));
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if(entry.isIntersecting){
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0 });
    document.querySelectorAll(".section, .artist-card, .about").forEach(node => {
      node.classList.add("reveal");
      revealObserver.observe(node);
    });
    document.querySelectorAll(".section__title").forEach(node => {
      node.classList.add("reveal");
      revealObserver.observe(node);
    });
  }

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pointerFine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;


  /* ---------- MOTION: glow cursore, tilt card, bottoni magnetici, parallax ---------- */
  if(!reduceMotion){
    document.querySelectorAll("#rosterGrid .artist-card, #productionGrid .artist-card, .artist-card").forEach((c, i) => c.style.setProperty("--i", String(i % 4)));
    let sy = 0, ticking = false;
    const onScroll = () => {
      if(ticking) return; ticking = true;
      requestAnimationFrame(() => {
        sy = window.scrollY;
        document.documentElement.style.setProperty("--sy", String(Math.min(sy, 1400)));
        const dd = document.querySelector(".demo-drop");
        if(dd){ const r = dd.getBoundingClientRect(); document.documentElement.style.setProperty("--dy", String(Math.round((r.top / window.innerHeight) * -18))); }
        ticking = false;
      });
    };
    window.addEventListener("scroll", onScroll, {passive: true}); onScroll();

    if(pointerFine){
      const glow = document.createElement("div");
      glow.className = "fx-glow"; glow.setAttribute("aria-hidden", "true");
      document.body.appendChild(glow);
      let gx = 0, gy = 0, gr = false;
      window.addEventListener("pointermove", e => {
        gx = e.clientX; gy = e.clientY; glow.classList.add("is-on");
        if(gr) return; gr = true;
        requestAnimationFrame(() => { glow.style.setProperty("--gx", gx + "px"); glow.style.setProperty("--gy", gy + "px"); gr = false; });
      }, {passive: true});
      document.addEventListener("pointerleave", () => glow.classList.remove("is-on"));

      document.querySelectorAll(".artist-card, .presave-box, .events__frame").forEach(card => {
        card.classList.add("tilt");
        card.addEventListener("pointermove", e => {
          const r = card.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
          card.style.setProperty("--ry", ((px - .5) * 5).toFixed(2) + "deg");
          card.style.setProperty("--rx", ((.5 - py) * 5).toFixed(2) + "deg");
          card.style.setProperty("--mx", (px * 100).toFixed(1) + "%");
          card.style.setProperty("--my", (py * 100).toFixed(1) + "%");
        });
        card.addEventListener("pointerleave", () => { card.style.setProperty("--rx", "0deg"); card.style.setProperty("--ry", "0deg"); });
      });

      document.querySelectorAll(".btn--primary, .hero__cta .btn, .roster__cta .btn").forEach(b => {
        b.addEventListener("pointermove", e => {
          const r = b.getBoundingClientRect();
          b.style.transform = "translate(" + ((e.clientX - r.left - r.width / 2) * .12).toFixed(1) + "px," + ((e.clientY - r.top - r.height / 2) * .2).toFixed(1) + "px)";
        });
        b.addEventListener("pointerleave", () => { b.style.transform = ""; });
      });
    }
  }

  /* ---------- HERO: GRIGLIA 3D ANIMATA (canvas, no dipendenze) ---------- */
  const heroCanvas = $("#heroCanvas");
  if(heroCanvas && heroCanvas.getContext){
    const ctx = heroCanvas.getContext("2d");
    const heroSection = $(".hero");
    let w = 0, h = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = null, t0 = 0;
    let parX = 0, parY = 0; // parallax offset target
    let parXc = 0, parYc = 0; // parallax offset current (eased)

    const resize = () => {
      const rect = heroSection.getBoundingClientRect();
      w = rect.width; h = rect.height;
      heroCanvas.width = Math.round(w * dpr);
      heroCanvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const drawGrid = (time) => {
      ctx.clearRect(0, 0, w, h);
      const horizonY = h * 0.42 + parYc * 14;
      const vanishX = w / 2 + parXc * 22;
      const rows = 16;
      const speed = reduceMotion ? 0 : time * 0.00006;
      ctx.strokeStyle = "rgba(255,70,70,0.9)";
      ctx.shadowColor = "rgba(255,42,42,0.8)";
      ctx.shadowBlur = 6;
      ctx.lineWidth = 1.1;
      // linee orizzontali (profondità)
      for(let i = 0; i < rows; i++){
        const p = ((i / rows) + speed) % 1;
        const y = horizonY + Math.pow(p, 2.2) * (h - horizonY);
        const spread = p * w * 0.9;
        ctx.globalAlpha = 0.1 + p * 0.55;
        ctx.beginPath();
        ctx.moveTo(vanishX - spread, y);
        ctx.lineTo(vanishX + spread, y);
        ctx.stroke();
      }
      // linee radiali (convergenza verso il punto di fuga)
      const cols = 11;
      ctx.globalAlpha = 0.3;
      for(let i = 0; i <= cols; i++){
        const fx = (i / cols - 0.5) * w * 1.6;
        ctx.beginPath();
        ctx.moveTo(vanishX, horizonY);
        ctx.lineTo(vanishX + fx, h);
        ctx.stroke();
      }
      ctx.shadowBlur = 0;
      ctx.globalAlpha = 1;
    };

    const loop = (time) => {
      parXc += (parX - parXc) * 0.06;
      parYc += (parY - parYc) * 0.06;
      drawGrid(time - t0);
      rafId = requestAnimationFrame(loop);
    };

    resize();
    window.addEventListener("resize", resize);
    if(document.fonts && document.fonts.ready) document.fonts.ready.then(resize);

    if(reduceMotion){
      drawGrid(0); // frame statico, nessun loop
    } else {
      let inView = true;
      const syncAnimation = () => {
        if(document.hidden || !inView){
          if(rafId) cancelAnimationFrame(rafId);
          rafId = null;
        } else if(!rafId){
          rafId = requestAnimationFrame((time) => { t0 = time; loop(time); });
        }
      };
      document.addEventListener("visibilitychange", syncAnimation);
      if("IntersectionObserver" in window){
        new IntersectionObserver(entries => {
          inView = entries[0].isIntersecting;
          syncAnimation();
        }).observe(heroSection);
      }
      syncAnimation();
    }

    if(pointerFine){
      heroSection.addEventListener("mousemove", (e) => {
        const rect = heroSection.getBoundingClientRect();
        parX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        parY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      });
      heroSection.addEventListener("mouseleave", () => { parX = 0; parY = 0; });
    }
  }

  /* ---------- HERO: TILT 3D DEL TITOLO ---------- */
  if(pointerFine && !reduceMotion){
    const heroSection = $(".hero");
    const heroInner = $(".hero__inner");
    if(heroSection && heroInner){
      heroSection.addEventListener("mousemove", (e) => {
        const rect = heroSection.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        heroInner.style.setProperty("--tilt-x", (px * 12).toFixed(2) + "deg");
        heroInner.style.setProperty("--tilt-y", (-py * 9).toFixed(2) + "deg");
      });
      heroSection.addEventListener("mouseleave", () => {
        heroInner.style.setProperty("--tilt-x", "0deg");
        heroInner.style.setProperty("--tilt-y", "0deg");
      });
    }
  }

  /* ---------- ROSTER: TILT 3D SULLE CARD ---------- */
  if(pointerFine && !reduceMotion){
    document.addEventListener("pointermove", (e) => {
      const card = e.target.closest && e.target.closest(".artist-card");
      document.querySelectorAll(".artist-card.is-tilting").forEach(c => {
        if(c !== card){ c.classList.remove("is-tilting"); }
      });
      if(!card) return;
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width;
      const py = (e.clientY - rect.top) / rect.height;
      const rx = (px - 0.5) * 18;
      const ry = -(py - 0.5) * 18;
      card.style.setProperty("--rx", rx.toFixed(2) + "deg");
      card.style.setProperty("--ry", ry.toFixed(2) + "deg");
      card.style.setProperty("--px", (px * 100).toFixed(1) + "%");
      card.style.setProperty("--py", (py * 100).toFixed(1) + "%");
      card.classList.add("is-tilting");
    });
    document.addEventListener("pointerleave", (e) => {
      const card = e.target.closest && e.target.closest(".artist-card");
      if(card) card.classList.remove("is-tilting");
    }, true);
  }

  /* ---------- HERO: parallax leggero sul puntatore ---------- */
  const heroEl = $(".hero");
  if(heroEl && pointerFine && !reduceMotion){
    heroEl.addEventListener("pointermove", (e) => {
      const r = heroEl.getBoundingClientRect();
      heroEl.style.setProperty("--mx", (((e.clientX - r.left) / r.width) - .5).toFixed(3));
      heroEl.style.setProperty("--my", (((e.clientY - r.top) / r.height) - .5).toFixed(3));
    }, {passive:true});
  }

  /* ---------- Mobile: mostra "Leggi tutto" solo se la bio è davvero troncata ---------- */
  function fitMore(){
    document.querySelectorAll(".artist-card").forEach(card => {
      if(card.classList.contains("is-open")) return;
      const bio = card.querySelector(".artist-card__bio");
      if(bio) card.classList.toggle("no-more", bio.scrollHeight <= bio.clientHeight + 2);
    });
  }
  fitMore();
  window.addEventListener("resize", fitMore, {passive:true});
  window.addEventListener("load", fitMore);
  if(document.fonts && document.fonts.ready) document.fonts.ready.then(fitMore);
  document.querySelectorAll("[data-lang]").forEach(b => b.addEventListener("click", () => setTimeout(fitMore, 0)));

  /* ---------- Barra di avanzamento scroll ---------- */
  const navBar = $("#nav");
  if(navBar){
    let ticking = false;
    const setProgress = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      navBar.style.setProperty("--p", max > 0 ? Math.min(1, window.scrollY / max).toFixed(4) : 0);
      ticking = false;
    };
    window.addEventListener("scroll", () => { if(!ticking){ ticking = true; requestAnimationFrame(setProgress); } }, {passive:true});
    setProgress();
  }

  /* ---------- Nomi artista: riduce il corpo finché ogni parola entra nella scheda (mai spezzati a metà) ---------- */
  function fitNames(){
    const names = Array.from(document.querySelectorAll(".artist-card__name"));
    names.forEach(n => { n.style.fontSize = ""; n.dataset.fit = ""; });
    names.forEach(name => {
      let size = parseFloat(getComputedStyle(name).fontSize);
      let guard = 60;
      while(name.scrollWidth > name.clientWidth + 1 && size > 12 && guard-- > 0){
        size -= 0.5;
        name.style.fontSize = size + "px";
      }
      name.dataset.fit = String(size);
    });
    /* Uniforma: stesso corpo per tutte le schede (su mobile globale; su desktop per griglia) */
    const mobile = window.matchMedia("(max-width: 700px)").matches;
    const groups = new Map();
    names.forEach(n => {
      const key = mobile ? "all" : n.closest(".roster-grid");
      if(!groups.has(key)) groups.set(key, []);
      groups.get(key).push(n);
    });
    groups.forEach(list => {
      const min = Math.min(...list.map(n => parseFloat(n.dataset.fit)));
      list.forEach(n => { n.style.fontSize = min + "px"; });
    });
  }
  fitNames();
  window.addEventListener("resize", fitNames, {passive:true});
  window.addEventListener("load", fitNames);
  if(document.fonts && document.fonts.ready) document.fonts.ready.then(fitNames);

  /* ---------- Titoli di sezione: mai spezzati a metà parola (NEWSLETTER sempre su una riga) ---------- */
  function fitTitles(){
    document.querySelectorAll(".section__title").forEach(title => {
      title.style.removeProperty("font-size");
      let size = parseFloat(getComputedStyle(title).fontSize);
      let guard = 120;
      while(title.scrollWidth > title.clientWidth + 1 && size > 18 && guard-- > 0){
        size -= 0.5;
        title.style.setProperty("font-size", size + "px", "important");
      }
    });
  }
  fitTitles();
  window.addEventListener("resize", fitTitles, {passive:true});
  window.addEventListener("load", fitTitles);
  if(document.fonts && document.fonts.ready) document.fonts.ready.then(fitTitles);

})();
