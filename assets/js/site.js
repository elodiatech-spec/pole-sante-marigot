/* Personnalisation client + menu courant. Sans JavaScript, la page reste lisible
   (textes « Pharmacie du Marigot » déjà présents dans le HTML). */
(function () {
  "use strict";
  var c = window.POLE_SANTE_CLIENT || {};
  var q = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var tel = function (p) { return "tel:" + String(p).replace(/[^\d+]/g, ""); };

  /* Textes simples : <span data-client="name"> */
  ["name", "city"].forEach(function (k) {
    if (c[k]) q('[data-client="' + k + '"]').forEach(function (n) { n.textContent = c[k]; });
  });

  /* Logo + photo du client */
  q('[data-client-logo]').forEach(function (n) {
    if (c.logo) { n.src = c.logo.replace(/^assets\//, n.getAttribute("data-prefix") || "assets/"); }
    if (c.logoAlt) n.alt = c.logoAlt;
  });
  q('[data-client-photo]').forEach(function (n) {
    if (c.photo) n.src = c.photo.replace(/^assets\//, n.getAttribute("data-prefix") || "assets/");
    if (c.photoAlt) n.alt = c.photoAlt;
  });
  if (c.name) {
    q("[data-client-title]").forEach(function () {
      document.title = document.title.replace(/Pharmacie du Marigot/g, c.name);
    });
  }

  /* Couleur des boutons */
  if (/^#[0-9a-f]{3,8}$/i.test(c.accent || "")) {
    document.documentElement.style.setProperty("--accent", c.accent);
    document.documentElement.style.setProperty("--accent-fonce", c.accent);
  }

  /* Coordonnées : on n'affiche que ce qui est renseigné */
  var any = false;
  var set = function (key, fn) {
    var v = c[key];
    var ok = Array.isArray(v) ? v.length > 0 : !!v;
    q('[data-if="' + key + '"]').forEach(function (n) { n.hidden = !ok; });
    if (ok) { any = true; fn(v); }
  };
  set("phone", function (v) {
    q('[data-fill="phone"]').forEach(function (n) {
      n.textContent = n.classList.contains("btn") ? "Appeler le " + v : v;
      n.href = tel(v);
    });
  });
  set("email", function (v) {
    q('[data-fill="email"]').forEach(function (n) { n.textContent = v; n.href = "mailto:" + v; });
  });
  set("pharmacist", function (v) {
    q('[data-fill="pharmacist"]').forEach(function (n) { n.textContent = v; });
  });
  set("address", function (v) {
    q('[data-fill="address"]').forEach(function (n) { n.textContent = v; });
  });
  set("hours", function (v) {
    q('[data-fill="hours"]').forEach(function (n) {
      n.innerHTML = "";
      v.forEach(function (l, i) { if (i) n.appendChild(document.createElement("br")); n.appendChild(document.createTextNode(l)); });
    });
  });
  set("contactUrl", function (v) {
    q('[data-fill="contactUrl"]').forEach(function (n) { n.href = v; });
  });
  set("rdvUrl", function (v) {
    q('[data-fill="rdvUrl"]').forEach(function (n) { n.href = v; });
  });
  q("[data-if-none]").forEach(function (n) { n.hidden = any; });
  q("[data-if-any]").forEach(function (n) { n.hidden = !any; });
  /* Bouton d'appel : visible seulement si un téléphone existe */
  q('[data-if="phone"]').forEach(function (n) { n.hidden = !c.phone; });

  q("[data-year]").forEach(function (n) { n.textContent = new Date().getFullYear(); });
})();
