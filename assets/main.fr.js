// Buchungslinks stehen direkt in den Seiten (keyone, je Sprache) – hier nur neuer Tab
// Google-Analytics-ID hier eintragen (z. B. "G-ABC123"). Leer = Analytics bleibt aus.
const GA_ID = "";
document.querySelectorAll(".js-book").forEach(a => { a.target = "_blank"; a.rel = "noopener"; });
// Galerie mit Großansicht
const data = document.getElementById("gallery-data");
if (data) {
  const pics = JSON.parse(data.textContent);
  let i = 0, lb, img, cap, last;
  const show = n => { i = (n + pics.length) % pics.length; img.src = pics[i].src; img.alt = pics[i].alt; cap.textContent = (i+1) + " / " + pics.length + " · " + pics[i].alt; };
  const close = () => { lb.hidden = true; document.body.style.overflow = ""; last && last.focus(); };
  lb = document.createElement("div"); lb.className = "lb"; lb.hidden = true; lb.setAttribute("role","dialog"); lb.setAttribute("aria-modal","true"); lb.setAttribute("aria-label","Photos");
  lb.innerHTML = '<img alt=""><div class="lb-bar"><button type="button" data-a="prev">‹ Retour</button><span></span><button type="button" data-a="next">Suivant ›</button><button type="button" data-a="close">Fermer ✕</button></div>';
  document.body.appendChild(lb); img = lb.querySelector("img"); cap = lb.querySelector("span");
  lb.addEventListener("click", e => { const a = e.target.dataset.a; if (a==="prev") show(i-1); else if (a==="next") show(i+1); else if (a==="close" || e.target===lb) close(); });
  document.addEventListener("keydown", e => { if (lb.hidden) return; if (e.key==="Escape") close(); if (e.key==="ArrowLeft") show(i-1); if (e.key==="ArrowRight") show(i+1); });
  let x0 = null; lb.addEventListener("touchstart", e => x0 = e.touches[0].clientX, {passive:true});
  lb.addEventListener("touchend", e => { if (x0===null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) show(i + (dx < 0 ? 1 : -1)); x0 = null; });
  document.querySelectorAll("#gallery button").forEach(b => b.addEventListener("click", () => { last = b; show(+b.dataset.i); lb.hidden = false; document.body.style.overflow = "hidden"; lb.querySelector('[data-a="close"]').focus(); }));
}

// ---- Cookie-Einwilligung (Opt-in) ----
// Google Analytics lädt NUR nach aktiver Zustimmung. Ablehnen ist gleich einfach wie Zustimmen.
(function(){
  const KEY = "as-consent-v1";
  const get = () => { try { return localStorage.getItem(KEY); } catch(e) { return null; } };
  const set = v => { try { localStorage.setItem(KEY, v); } catch(e) {} };
  const root = document.currentScript ? document.currentScript.src.replace(/assets\/main\.fr\.js.*$/, "") : "";
  function loadGA(){
    if (!GA_ID || window.__gaLoaded) return; window.__gaLoaded = true;
    const s = document.createElement("script"); s.async = true; s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID; document.head.appendChild(s);
    window.dataLayer = window.dataLayer || []; window.gtag = function(){ dataLayer.push(arguments); };
    gtag("js", new Date()); gtag("config", GA_ID, { anonymize_ip: true });
  }
  function banner(){
    if (document.querySelector(".cc")) return;
    const d = document.createElement("div"); d.className = "cc"; d.setAttribute("role","dialog"); d.setAttribute("aria-label","Paramètres des cookies");
    d.innerHTML = '<h2>Pouvons-nous compter votre visite ?</h2><p>Avec votre accord, nous utilisons Google Analytics pour savoir combien de personnes visitent notre site. Sans accord, aucun cookie statistique n’est déposé. Plus d’infos dans notre <a href="' + root + 'fr/datenschutz/">politique de confidentialité</a>.</p><div class="row"><button type="button" class="btn btn-dark" data-c="deny">Nécessaires uniquement</button><button type="button" class="btn btn-dark" data-c="allow">Autoriser les statistiques</button></div>';
    d.addEventListener("click", e => { const c = e.target.dataset.c; if (!c) return; set(c); d.remove(); if (c === "allow") loadGA(); else if (window.__gaLoaded) location.reload(); });
    document.body.appendChild(d);
  }
  document.querySelectorAll(".js-cookie-settings").forEach(b => b.addEventListener("click", banner));
  if (!GA_ID) return;              // solange keine ID eingetragen ist: kein Banner, kein Tracking
  const c = get();
  if (c === "allow") loadGA(); else if (c !== "deny") banner();
})();

// Burgermenü
(function () {
  var top = document.querySelector("header.top"), btn = top && top.querySelector(".menu-btn");
  if (!btn) return;
  function set(open) { top.classList.toggle("open", open); btn.setAttribute("aria-expanded", open ? "true" : "false"); }
  btn.addEventListener("click", function () { set(!top.classList.contains("open")); });
  top.querySelectorAll(".nav a").forEach(function (a) { a.addEventListener("click", function () { set(false); }); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") set(false); });
})();

// ---- BOOK_GATE: Bis 30.4.2027: 4 Apartments online über keyone, alle auf Anfrage direkt (Tel/Mail); Grundlsee + Attersee nur auf Anfrage. Ab 1.5.2027 gehen die Knöpfe automatisch direkt zu Smoobu ----
(function(){
  const T = {"h_apt": "Réserver l’appartement {a}", "h_all": "Réserver un appartement", "h_req": "Demande pour l’appartement {a}", "apt": "Jusqu’au 30 avril 2027, l’appartement {a} est réservable en ligne via notre partenaire keyone. Vous pouvez aussi nous contacter directement – appelez-nous ou écrivez-nous, nous vous répondons rapidement.", "all": "Jusqu’au 30 avril 2027, les appartements Gosausee, Hallstättersee, Traunsee et Wolfgangsee sont réservables en ligne via notre partenaire keyone. Vous pouvez nous contacter directement pour tous les appartements – y compris Grundlsee et Attersee. Appelez-nous ou écrivez-nous, nous vous répondons rapidement.", "req": "L’appartement {a} se réserve directement auprès de nous. Appelez-nous ou écrivez-nous – nous vous répondons rapidement.", "go": "Réserver en ligne via keyone", "ask": "Nous contacter directement :", "call": "Appeler", "mail": "Écrire un e-mail", "subj": "Demande appartement {a}", "subj_all": "Demande Apartments Salzkammergut", "close": "Fermer"};
  const UNTIL = new Date("2027-05-01T00:00:00+02:00");
  if (Date.now() >= UNTIL.getTime()) return;
  const TEL = "+436641144926", TEL_TXT = "+43 664 11 44 926", MAIL = "info@apartments-salzkammergut.at";
  const KEYONE = "https://direct.bookingandmore.com/accommodation/707d7d43-e161-4283-8286-aa543c04a651?lang=en";
  let box;
  function open(a){
    const apt = a.dataset.apt, g = a.dataset.gate;
    const h = g === "all" ? T.h_all : (g === "req" ? T.h_req : T.h_apt).replace("{a}", apt);
    const txt = (g === "all" ? T.all : g === "req" ? T.req : T.apt).replace("{a}", apt);
    const subj = encodeURIComponent(g === "all" ? T.subj_all : T.subj.replace("{a}", apt));
    if (!box){ box = document.createElement("div"); box.className = "gate"; box.hidden = true; box.setAttribute("role","dialog"); box.setAttribute("aria-modal","true"); document.body.appendChild(box);
      box.addEventListener("click", e => { if (e.target === box || e.target.dataset.x) close(); });
      document.addEventListener("keydown", e => { if (!box.hidden && e.key === "Escape") close(); }); }
    const contact = '<div class="gate-row"><a class="btn ' + (g === "req" ? 'btn-book' : 'btn-dark') + '" href="tel:' + TEL + '">' + T.call + ': ' + TEL_TXT + '</a><a class="btn btn-dark" href="mailto:' + MAIL + '?subject=' + subj + '">' + T.mail + '</a></div>';
    box.innerHTML = '<div class="gate-card"><button type="button" class="gate-x" data-x="1" aria-label="' + T.close + '">✕</button><h2>' + h + '</h2><p>' + txt + '</p>'
      + (g === "req" ? contact : '<div class="gate-row"><a class="btn btn-book" href="' + KEYONE + '" target="_blank" rel="noopener">' + T.go + ' →</a></div><p class="gate-go">' + T.ask + '</p>' + contact)
      + '</div>';
    box.setAttribute("aria-label", h); box.hidden = false; document.body.style.overflow = "hidden"; box.querySelector(".gate-x").focus();
  }
  function close(){ box.hidden = true; document.body.style.overflow = ""; }
  document.querySelectorAll('a[data-gate]').forEach(a => a.addEventListener("click", e => { e.preventDefault(); open(a); }));
})();
