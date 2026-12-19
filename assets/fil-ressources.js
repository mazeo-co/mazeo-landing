/* La barre « mazeo / Ressources / <la ressource> » en haut de chaque ressource (23/10/2026).
   Chaque page l'appelle par une ligne posée juste après <body> :
     <script src="/assets/fil-ressources.js"></script>
   Elle se pose avant le reste de la page (aucun saut à l'affichage), suit la langue de la page
   (y compris quand la page change de langue sans recharger) et s'aligne sur l'en-tête de la page.
   Elle pose aussi --fil-h sur <html> : une page calée sur la hauteur de l'écran peut la retrancher.
   Depuis le 06/12/2026, elle porte aussi le bouton de langue, le même que dans le menu de l'accueil :
   drapeau américain + « EN » vers la page anglaise, drapeau français + « FR » au retour. La page sœur est lue
   dans <link rel="alternate" hreflang>. L'ancien bouton rond de l'en-tête de chaque ressource (.lang) est masqué. */
(function () {
  var moi = document.currentScript;
  if (!moi || !moi.parentNode || document.querySelector('.fil-mz')) return;

  var chemin = location.pathname.replace(/\.html$/, '').replace(/\/+$/, '') || '/';
  var ACADEMY = ['La growth academy', 'The growth academy'];
  var RESSOURCES = [
    { re: /^\/(en\/)?academy$/, fam: ['prospecter', 'prospecting'], nom: ACADEMY },
    { re: /^\/positionnement$|^\/en\/positioning$/, fam: ['prospecter', 'prospecting'], nom: ACADEMY,
      accueil: ['/academy', '/en/academy'], sous: ['Fiche 1 : votre positionnement', 'Guide 1: your positioning'] },
    { re: /^\/votre-cible$|^\/en\/target$/, fam: ['prospecter', 'prospecting'], nom: ACADEMY,
      accueil: ['/academy', '/en/academy'], sous: ['Fiche 2 : votre cible', 'Guide 2: your target'] },
    { re: /^\/votre-premier-message$|^\/en\/first-message$/, fam: ['prospecter', 'prospecting'], nom: ACADEMY,
      accueil: ['/academy', '/en/academy'], sous: ['Fiche 3 : votre premier message', 'Guide 3: your first message'] },
    { re: /^\/votre-profil-linkedin$|^\/en\/linkedin-profile$/, fam: ['prospecter', 'prospecting'], nom: ACADEMY,
      accueil: ['/academy', '/en/academy'], sous: ['Fiche 4 : votre profil LinkedIn', 'Guide 4: your LinkedIn profile'] },
    { re: /^\/prise-de-rendez-vous$|^\/en\/booking-link$/, fam: ['prospecter', 'prospecting'], nom: ACADEMY,
      accueil: ['/academy', '/en/academy'], sous: ['Fiche 5 : votre lien de rendez-vous', 'Guide 5: your booking link'] },
    { re: /^\/votre-rythme$|^\/en\/weekly-rhythm$/, fam: ['prospecter', 'prospecting'], nom: ACADEMY,
      accueil: ['/academy', '/en/academy'], sous: ['Fiche 6 : votre rythme', 'Guide 6: your weekly rhythm'] },
    { re: /^\/village-des-etudes$|^\/en\/market-research-in-figures$/, fam: ['secteur', 'industry'],
      nom: ['Le Village des études', 'Le Village des études'] },
    { re: /^\/pitch-des-etudes$|^\/en\/market-research-positioning$/, fam: ['secteur', 'industry'],
      nom: ['Le Pitch des études', 'Le Pitch des études'] },
    { re: /^\/100-ans-etudes-de-marche$|^\/en\/100-years-of-market-research$/, fam: ['secteur', 'industry'],
      nom: ["100 ans d'études de marché", '100 years of market research'] },
    { re: /^\/quiz$|^\/en\/quiz$/, fam: ['secteur', 'industry'],
      nom: ['Le Grand Quiz des Études', 'The Great Market Research Quiz'] },
    { re: /^\/salons$|^\/en\/market-research-conferences$/, fam: ['opportunites', 'opportunities'],
      nom: ['Les rencontres du market research', 'Market research events'] },
    { re: /^\/salons\/.+|^\/en\/market-research-conferences\/.+/, fam: ['opportunites', 'opportunities'],
      nom: ['Les rencontres du market research', 'Market research events'],
      accueil: ['/salons', '/en/market-research-conferences'] },
    { re: /^\/appels-offres$|^\/en\/public-tenders$/, fam: ['opportunites', 'opportunities'],
      nom: ['Dernier appel', 'Dernier appel'] },
    { re: /^\/bourse-emploi$|^\/en\/insight-jobs$/, fam: ['opportunites', 'opportunities'],
      nom: ["La Bourse de l'emploi insight", 'The insight job board'] },
    // Insight Junkie, le podcast (19/12/2026) : le même nom et la même adresse dans les deux langues
    { re: /^\/(en\/)?insight-junkie$/, fam: ['secteur', 'industry'], nom: ['Insight Junkie', 'Insight Junkie'] },
    // NatRep (d'abord « Quotas à la carte », renommé le 11/12/2026) : le même nom dans les deux langues
    { re: /^\/quotas-representatifs$|^\/en\/representative-quotas$/, fam: ['vivre', 'life'], nom: ['NatRep', 'NatRep'] },
    // la boutique : pas de famille, elle n'est pas dans le sommaire des ressources
    { re: /^\/(en\/)?insight-shop$/, fam: ['vivre', 'life'], nom: ['insight shop', 'insight shop'] }
  ];
  var r = null;
  for (var i = 0; i < RESSOURCES.length; i++) if (RESSOURCES[i].re.test(chemin)) { r = RESSOURCES[i]; break; }
  if (!r) return;

  var T = {
    ressources: ['Ressources', 'Resources'], toutes: ['Toutes les ressources', 'All resources'],
    page: ['/ressources', '/en/resources'], accueil: ['/', '/?lang=en'], aria: ["Fil d'Ariane", 'Breadcrumb'],
    // le bouton montre la langue d'arrivée : depuis le français, l'anglais (drapeau américain), et inversement
    autre: ['en', 'fr'], code: ['EN', 'FR'], nomAutre: ['English', 'Français'],
    drapeau: ['<svg viewBox="0 0 20 14" preserveAspectRatio="none" aria-hidden="true"><rect width="20" height="14" fill="#fff"/><rect y="0.00" width="20" height="1.08" fill="#B22234"/><rect y="2.15" width="20" height="1.08" fill="#B22234"/><rect y="4.31" width="20" height="1.08" fill="#B22234"/><rect y="6.46" width="20" height="1.08" fill="#B22234"/><rect y="8.62" width="20" height="1.08" fill="#B22234"/><rect y="10.77" width="20" height="1.08" fill="#B22234"/><rect y="12.92" width="20" height="1.08" fill="#B22234"/><rect width="9" height="7.54" fill="#3C3B6E"/><g fill="#fff"><circle cx="1.00" cy="1.00" r=".42"/><circle cx="1.00" cy="2.60" r=".42"/><circle cx="1.00" cy="4.20" r=".42"/><circle cx="1.00" cy="5.80" r=".42"/><circle cx="2.75" cy="1.00" r=".42"/><circle cx="2.75" cy="2.60" r=".42"/><circle cx="2.75" cy="4.20" r=".42"/><circle cx="2.75" cy="5.80" r=".42"/><circle cx="4.50" cy="1.00" r=".42"/><circle cx="4.50" cy="2.60" r=".42"/><circle cx="4.50" cy="4.20" r=".42"/><circle cx="4.50" cy="5.80" r=".42"/><circle cx="6.25" cy="1.00" r=".42"/><circle cx="6.25" cy="2.60" r=".42"/><circle cx="6.25" cy="4.20" r=".42"/><circle cx="6.25" cy="5.80" r=".42"/><circle cx="8.00" cy="1.00" r=".42"/><circle cx="8.00" cy="2.60" r=".42"/><circle cx="8.00" cy="4.20" r=".42"/><circle cx="8.00" cy="5.80" r=".42"/></g></svg>',
      '<svg viewBox="0 0 3 2" preserveAspectRatio="none" aria-hidden="true"><rect width="1" height="2" fill="#002654"/><rect x="1" width="1" height="2" fill="#fff"/><rect x="2" width="1" height="2" fill="#CE1126"/></svg>']
  };

  var css = document.createElement('style');
  css.textContent =
    '.fil-mz{position:relative;z-index:40;background:#F8F9FA;border-bottom:1px solid #E5E7EB;' +
      "font:500 14px/1 'Hanken Grotesk',-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;-webkit-font-smoothing:antialiased}" +
    '.fil-mz .fil-in{box-sizing:border-box;height:40px;display:flex;align-items:center;gap:10px;padding:0 32px;color:#6B7280;white-space:nowrap;min-width:0}' +
    '.fil-mz a{color:#3A4250;text-decoration:none;font-weight:600}' +
    '.fil-mz a:hover{color:#0A0A0A;text-decoration:underline;text-underline-offset:3px}' +
    ".fil-mz .fil-logo{font:800 17px/1 Inter,'Hanken Grotesk',-apple-system,sans-serif;letter-spacing:-.4px;color:#0A0A0A}" +
    '.fil-mz .fil-logo:hover{text-decoration:none}' +
    '.fil-mz .fil-logo span{color:#00EF8B}' +
    '.fil-mz i{font-style:normal;color:#C3C8D0}' +
    '.fil-mz .fil-ici,.fil-mz .fil-res{line-height:1.5}' +
    '.fil-mz .fil-ici{overflow:hidden;text-overflow:ellipsis;min-width:0}' +
    '.fil-mz .fil-tout{margin-left:auto;padding-left:16px;color:#0062CC}' +
    '.fil-mz .fil-tout:hover{color:#0062CC}' +
    '.fil-mz .fil-lang{flex:none;display:inline-flex;align-items:center;gap:7px;margin-left:14px;padding:5px 9px;border-radius:9px;font-weight:700;letter-spacing:.03em;color:#3A4250}' +
    '.fil-mz .fil-lang:hover{background:#EEF0F3;color:#0A0A0A;text-decoration:none}' +
    '.fil-mz .fil-fl{position:relative;width:20px;height:14px;border-radius:3px;overflow:hidden;flex:none}' +
    '.fil-mz .fil-fl svg{display:block;width:100%;height:100%}' +
    '.fil-mz .fil-fl::after{content:"";position:absolute;inset:0;border-radius:3px;box-shadow:inset 0 0 0 1px rgba(0,0,0,.12)}' +
    'a.lang,button.lang{display:none!important}' +
    '.fil-mz.nuit{background:#0B0D10;border-bottom-color:#1F2635}' +
    '.fil-mz.nuit .fil-in{color:#8A94A6}.fil-mz.nuit a{color:#C9D1DD}.fil-mz.nuit a:hover{color:#fff}' +
    '.fil-mz.nuit .fil-logo{color:#fff}.fil-mz.nuit i{color:#3A4250}.fil-mz.nuit .fil-tout{color:#7DBBFF}' +
    '.fil-mz.nuit .fil-lang:hover{background:#1F2635;color:#fff}' +
    '@media (max-width:640px){.fil-mz .fil-tout,.fil-mz .fil-mob{display:none}.fil-mz .fil-in{padding:0 20px}.fil-mz .fil-lang{margin-left:auto;padding:5px 6px}' +
      '.fil-mz .fil-res{overflow:hidden;text-overflow:ellipsis;min-width:0;flex:0 1 auto}}' +
    '@media print{.fil-mz{display:none}}';
  (document.head || document.documentElement).appendChild(css);

  var nav = document.createElement('nav');
  nav.className = 'fil-mz';
  moi.parentNode.insertBefore(nav, moi);
  document.documentElement.style.setProperty('--fil-h', '41px');

  function langue() {
    var l = (document.documentElement.getAttribute('lang') || '').toLowerCase();
    if (l.indexOf('en') === 0) return 1;
    if (l.indexOf('fr') === 0) return 0;
    return /^\/en\//.test(chemin) ? 1 : 0;
  }
  function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }

  // La page sœur dans l'autre langue. Les salons changent d'adresse quand une fiche s'ouvre
  // (/salons/<salon>) sans changer leur <link rel="alternate"> : on suit alors l'adresse affichée.
  function pageSoeur(k) {
    var m = location.pathname.replace(/\.html$/, '').match(/^\/(?:salons|en\/market-research-conferences)\/([^\/]+)$/);
    if (m) return (k ? '/salons/' : '/en/market-research-conferences/') + m[1];
    var soeur = document.querySelector('link[rel="alternate"][hreflang="' + T.autre[k] + '"]');
    return soeur ? (soeur.getAttribute('href').replace(/^https?:\/\/[^\/]+/, '') || '/') : null;
  }

  function dessiner() {
    var k = langue(), h = '';
    h += '<a class="fil-logo" href="' + T.accueil[k] + '">mazeo<span>.</span></a><i aria-hidden="true">/</i>';
    // Sur téléphone, une fiche à trois niveaux perd le maillon « Ressources » (classe fil-mob),
    // sinon le bouton de langue sort de l'écran.
    var mob = (r.accueil && r.sous) ? ' class="fil-mob"' : '';
    h += '<a' + mob + ' href="' + T.page[k] + '">' + T.ressources[k] + '</a><i' + mob + ' aria-hidden="true">/</i>';
    if (r.accueil && r.sous) {
      h += '<a class="fil-res" href="' + r.accueil[k] + '">' + esc(r.nom[k]) + '</a><i aria-hidden="true">/</i>';
      h += '<span class="fil-ici" aria-current="page">' + esc(r.sous[k]) + '</span>';
    } else if (r.accueil) {
      h += '<a class="fil-ici" href="' + r.accueil[k] + '">' + esc(r.nom[k]) + '</a>';
    } else {
      h += '<span class="fil-ici" aria-current="page">' + esc(r.nom[k]) + '</span>';
    }
    h += '<a class="fil-tout" href="' + T.page[k] + (r.fam ? '#' + r.fam[k] : '') + '">← ' + T.toutes[k] + '</a>';
    var cible = pageSoeur(k);
    if (cible) {
      h += '<a class="fil-lang" href="' + esc(cible) + '" hreflang="' + T.autre[k] + '" lang="' + T.autre[k] + '" aria-label="' + T.nomAutre[k] + '">' +
        '<span class="fil-fl">' + T.drapeau[k] + '</span>' + T.code[k] + '</a>';
    }
    nav.setAttribute('aria-label', T.aria[k]);
    nav.innerHTML = '<div class="fil-in">' + h + '</div>';
    var bl = nav.querySelector('.fil-lang');
    if (bl) bl.addEventListener('click', function () {
      var c = pageSoeur(langue()); if (c) bl.setAttribute('href', c);
      try { localStorage.setItem('mazeo_lang', bl.getAttribute('hreflang')); } catch (e) {}
    });
    aligner();
  }

  // Le fil commence au bord gauche du logo de la page et finit au bord droit de son dernier bouton :
  // on prend les éléments visibles les plus fins de l'en-tête (textes, images, boutons), jamais ses enveloppes.
  function texte(e) {
    for (var n = e.firstChild; n; n = n.nextSibling) if (n.nodeType === 3 && n.nodeValue.trim()) return true;
    return false;
  }
  function aligner() {
    var marque = document.querySelector('.brand');
    var tete = document.querySelector('header') || (marque && marque.parentElement);
    var bloc = nav.firstChild;
    if (!tete || !bloc) return;
    var els = tete.querySelectorAll('*'), g = Infinity, d = -Infinity, large = document.documentElement.clientWidth;
    for (var j = 0; j < els.length; j++) {
      var e = els[j], t = e.tagName;
      if (e.childElementCount && t !== 'svg' && t !== 'A' && t !== 'BUTTON' && !texte(e)) continue;
      if (e.closest('svg') && t !== 'svg') continue;
      var b = e.getBoundingClientRect();
      if (!b.width || !b.height || b.width > large * 0.6 || getComputedStyle(e).visibility === 'hidden') continue;
      if (b.left < g) g = b.left;
      if (b.right > d) d = b.right;
    }
    if (g === Infinity) return;
    if (large <= 640) { bloc.style.paddingLeft = bloc.style.paddingRight = ''; return; }
    bloc.style.paddingLeft = Math.max(16, Math.round(g)) + 'px';
    bloc.style.paddingRight = Math.max(16, Math.round(large - d)) + 'px';
  }

  // Une page sombre (le quiz) reçoit la barre de nuit.
  function sombre() {
    var c = getComputedStyle(document.body).backgroundColor;
    if (!c || /rgba?\(0, 0, 0, 0\)|transparent/.test(c)) c = getComputedStyle(document.documentElement).backgroundColor;
    var m = c && c.match(/\d+(\.\d+)?/g);
    if (!m) return;
    var lum = (0.299 * m[0] + 0.587 * m[1] + 0.114 * m[2]) / 255;
    nav.classList.toggle('nuit', lum < 0.35);
  }

  dessiner();
  document.addEventListener('DOMContentLoaded', function () { sombre(); aligner(); });
  window.addEventListener('load', aligner);
  window.addEventListener('resize', aligner);
  if (window.MutationObserver) new MutationObserver(dessiner).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
